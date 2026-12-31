#!/usr/bin/env node
// 加载顺序检查（取代只看读档路径的 check-load-order.js）。
//
// src/js 下的文件按文件名拼成同一个函数体，共享一个作用域。顶层的 const / let 在执行到那一行之前处于
// 「暂时性死区」，提前读取会直接抛错。页面加载时会执行的代码（顶层语句、它们调用的函数、传给 forEach 等
// 立即执行的回调）只要读到了排在后面的常量，就会在玩家那里出错——上一次就因此把正常存档当成了坏档。
//
// 做法：用 espree 解析拼接后的脚本，用 eslint-scope 把每个名字对应到它的定义；从每条顶层语句出发，
// 沿着「此刻就会执行」的代码走一遍，报告读到的、在该语句之后才声明的顶层 const / let / class。
// 传给其他函数的回调，只有 forEach / map / filter 这类会当场调用的才算执行；事件监听、setTimeout、
// 以及 bindHoldButton 这种先存起来以后再调的，都在脚本跑完之后才执行，不算。
'use strict';
const fs = require('fs');
const path = require('path');

function load(mod) {
  const tries = [process.env.ESLINT_DIR, path.join(__dirname, '..', 'node_modules', 'eslint')];
  try { tries.push(path.dirname(path.dirname(fs.realpathSync(require('child_process').execSync('command -v eslint', { encoding: 'utf8' }).trim())))); } catch (e) {}
  for (const dir of tries.filter(Boolean)) {
    try { return require(require.resolve(mod, { paths: [dir] })); } catch (e) {}
  }
  return require(mod);
}
const espree = load('espree');
const eslintScope = load('eslint-scope');

const root = path.join(__dirname, '..');
const jsDir = path.join(root, 'src', 'js');
const files = fs.readdirSync(jsDir).filter(f => f.endsWith('.js')).sort();
// 与 build.js 相同的拼接方式；记下每个文件在拼接结果里的起点，用于报出文件名和行号
const head = '(function () {\n';
let offset = head.length;
const spans = [];
const body = files.map(f => {
  const text = fs.readFileSync(path.join(jsDir, f), 'utf8').replace(/\n$/, '');
  spans.push({ file: f, start: offset, text });
  offset += text.length + 1;
  return text;
}).join('\n');
const source = head + body + '\n})();\n';
const where = pos => {
  const s = [...spans].reverse().find(x => x.start <= pos);
  return s.file + ':' + (s.text.slice(0, pos - s.start).split('\n').length);
};

const ast = espree.parse(source, { ecmaVersion: 'latest', sourceType: 'script', range: true, loc: true });
const scopes = eslintScope.analyze(ast, { ecmaVersion: 2022, sourceType: 'script' });
const iife = ast.body[0].expression.callee;
const top = scopes.acquire(iife);
const stmts = iife.body.body;

// 顶层绑定：名字 → { 语句序号, 种类, 节点 }
const index = new Map(); // variable → statement index
const funcs = new Map(); // variable → FunctionDeclaration
stmts.forEach((st, i) => {
  for (const v of top.variables) {
    for (const d of v.defs) {
      if (d.node === st || (st.type === 'VariableDeclaration' && st.declarations.includes(d.node))) {
        if (d.type === 'FunctionName') funcs.set(v, d.node);
        else index.set(v, i);
      }
    }
  }
});
// 先声明、后赋值的绑定：`let state = null;` 在 99-boot.js 里才 `state = loadState()`。在那之前执行的代码读到的是 null
const lateInit = new Map(); // variable → 赋值语句序号
stmts.forEach((st, i) => {
  const e = st.type === 'ExpressionStatement' && st.expression;
  if (e && e.type === 'AssignmentExpression' && e.left.type === 'Identifier' && e.right.type === 'CallExpression' && e.right.callee.name === 'loadState') {
    const v = top.variables.find(x => x.name === e.left.name);
    if (v) lateInit.set(v, i);
  }
});
if (!lateInit.size) { console.error('找不到 `state = loadState()`：启动应当放在 99-boot.js'); process.exit(1); }
// 标识符节点 → 它指向的顶层变量
const resolved = new Map();
for (const s of scopes.scopes) for (const r of s.references) if (r.resolved && r.resolved.scope === top) resolved.set(r.identifier, r.resolved);

const IMMEDIATE = new Set(['forEach', 'map', 'filter', 'find', 'findIndex', 'findLast', 'findLastIndex', 'some', 'every', 'reduce', 'reduceRight', 'sort', 'flatMap', 'replace', 'replaceAll', 'from']);
const isFn = n => n && (n.type === 'ArrowFunctionExpression' || n.type === 'FunctionExpression');
function calleeName(call) {
  const c = call.callee;
  if (c.type === 'Identifier') return c.name;
  if (c.type === 'MemberExpression' && !c.computed) return c.property.name;
  return '';
}

// 走一段「此刻会执行」的代码，收集读到的顶层变量（含经由函数调用间接读到的）
const memo = new Map();
function refsOfFunction(fnNode, stack) {
  if (memo.has(fnNode)) return memo.get(fnNode);
  if (stack.has(fnNode)) return [];
  stack.add(fnNode);
  const out = [];
  walk(fnNode.body, out, stack, fnNode.id ? fnNode.id.name + '()' : '回调');
  stack.delete(fnNode);
  memo.set(fnNode, out);
  return out;
}
function walk(node, out, stack, via) {
  if (!node || typeof node.type !== 'string') return;
  if (isFn(node) || node.type === 'FunctionDeclaration' || node.type === 'ClassBody') return; // 定义不等于执行
  if (node.type === 'Identifier') {
    const v = resolved.get(node);
    if (v) {
      if (index.has(v) || lateInit.has(v)) out.push({ v, node, via });
    }
    return;
  }
  if (node.type === 'CallExpression' || node.type === 'NewExpression') {
    const name = calleeName(node), deferred = !IMMEDIATE.has(name);
    // 被调用的顶层函数：进去看
    if (node.callee.type === 'Identifier') {
      const v = resolved.get(node.callee);
      if (v && funcs.has(v)) for (const r of refsOfFunction(funcs.get(v), stack)) out.push({ ...r, via: via + ' → ' + r.via });
    }
    if (isFn(node.callee)) for (const r of refsOfFunction(node.callee, stack)) out.push(r);
    walk(node.callee, out, stack, via);
    for (const a of node.arguments) {
      if (!deferred && isFn(a)) { for (const r of refsOfFunction(a, stack)) out.push({ ...r, via: via + ' → 立即执行的回调' }); continue; }
      if (!deferred && a.type === 'Identifier') {
        const v = resolved.get(a);
        if (v && funcs.has(v)) for (const r of refsOfFunction(funcs.get(v), stack)) out.push({ ...r, via: via + ' → ' + r.via });
      }
      if (!(deferred && (isFn(a) || a.type === 'Identifier'))) walk(a, out, stack, via);
    }
    return;
  }
  if (node.type === 'MemberExpression') { walk(node.object, out, stack, via); if (node.computed) walk(node.property, out, stack, via); return; }
  if (node.type === 'Property' && !node.computed) { walk(node.value, out, stack, via); return; }
  if (node.type === 'MethodDefinition' || node.type === 'PropertyDefinition') return;
  for (const key of Object.keys(node)) {
    if (key === 'loc' || key === 'range' || key === 'parent') continue;
    const val = node[key];
    if (Array.isArray(val)) val.forEach(x => walk(x, out, stack, via));
    else if (val && typeof val.type === 'string') walk(val, out, stack, via);
  }
}

const problems = [];
stmts.forEach((st, i) => {
  if (st.type === 'FunctionDeclaration') return;
  const out = [];
  if (st.type === 'VariableDeclaration') st.declarations.forEach(d => walk(d.init, out, new Set(), '顶层'));
  else walk(st, out, new Set(), '顶层');
  for (const r of out) {
    if (lateInit.has(r.v)) {
      if (i < lateInit.get(r.v) && !(st.type === 'VariableDeclaration' && index.get(r.v) === i)) problems.push(where(st.range[0]) + ' 执行时读到 ' + r.v.name + '，但它在 ' + where(stmts[lateInit.get(r.v)].range[0]) + ' 才读档赋值，此时还是 null，路径：' + r.via);
      continue;
    }
    const declAt = index.get(r.v);
    if (declAt >= i && !(declAt === i && st.type === 'VariableDeclaration' && r.node.range[0] > st.range[1])) {
      if (declAt === i && st.type !== 'VariableDeclaration') continue;
      if (declAt === i) continue; // 同一条声明里读自己，属于正常的自引用模式之外的罕见写法，这里不报
      problems.push(where(st.range[0]) + ' 执行时读到 ' + r.v.name + '（' + where(stmts[declAt].range[0]) + ' 才声明），路径：' + r.via);
    }
  }
});

const byKey = new Map();
for (const p of problems) { const key = p.replace(/，路径：.*$/, ''); if (!byKey.has(key) || p.length < byKey.get(key).length) byKey.set(key, p); }
const unique = [...byKey.values()];
if (unique.length) {
  console.error('加载时会读到尚未声明的常量（' + unique.length + ' 处）：\n  ' + unique.join('\n  '));
  process.exit(1);
}
console.log('加载顺序检查通过：' + stmts.length + ' 条顶层语句，' + index.size + ' 个顶层常量，' + funcs.size + ' 个函数');
