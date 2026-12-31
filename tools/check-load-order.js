#!/usr/bin/env node
// 检查读档路径：游戏在 02-events-and-state.js 里调用 loadState()，此时排在后面的文件还没执行，
// 里面的 const / let 处于暂时性死区，读档时一碰就抛错，存档会被当成坏档另存、进度被重置。
// 这个脚本从 loadState 出发，沿函数调用找出所有可达函数，报告它们用到的、在调用点之后才声明的顶层常量。
'use strict';
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'src', 'js');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort();
const src = files.map(f => fs.readFileSync(path.join(dir, f), 'utf8'));
const all = src.join('\n');

// 顶层声明（缩进 6 格，与 IIFE 函数体一致）的位置：[文件序号, 行号]
const decl = new Map();
src.forEach((text, fi) => text.split('\n').forEach((line, li) => {
  const m = line.match(/^ {6}(?:const|let) ([A-Za-z_$][\w$]*)\b/);
  if (m && !decl.has(m[1])) decl.set(m[1], [fi, li + 1]);
}));

// 调用点：顶层的 `let state = loadState();`
let call = null;
src.forEach((text, fi) => text.split('\n').forEach((line, li) => {
  if (!call && /^ {6}let state = loadState\(\);/.test(line)) call = [fi, li + 1];
}));
if (!call) { console.error('找不到 loadState() 的调用点'); process.exit(1); }
const after = ([f, l]) => f > call[0] || (f === call[0] && l > call[1]);

function body(name) {
  const re = new RegExp('function ' + name.replace(/\$/g, '\\$') + '\\s*\\(');
  const m = re.exec(all);
  if (!m) return null;
  let i = all.indexOf('{', m.index), depth = 0, quote = null;
  for (let k = i; k < all.length; k++) {
    const ch = all[k];
    if (quote) { if (ch === '\\') k++; else if (ch === quote) quote = null; continue; }
    if (ch === '"' || ch === "'" || ch === '`') quote = ch;
    else if (ch === '{') depth++;
    else if (ch === '}' && --depth === 0) return all.slice(i, k + 1);
  }
  return null;
}

const seen = new Set(), todo = ['loadState'], problems = [];
while (todo.length) {
  const fn = todo.pop();
  if (seen.has(fn)) continue;
  seen.add(fn);
  const b = body(fn);
  if (!b) continue;
  // 去掉字符串与注释，避免把文字里的词当成标识符
  const code = b.replace(/\/\/.*$/gm, '').replace(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/g, "''");
  for (const name of new Set(code.match(/[A-Za-z_$][\w$]*/g) || [])) {
    const d = decl.get(name);
    if (d && after(d)) problems.push(name + '（' + files[d[0]] + ':' + d[1] + '）被 ' + fn + '() 在读档时使用');
    if (!seen.has(name) && new RegExp('function ' + name.replace(/\$/g, '\\$') + '\\s*\\(').test(all)) todo.push(name);
  }
}
if (problems.length) {
  console.error('读档路径用到了尚未声明的常量，旧存档会被误判为坏档：\n  ' + [...new Set(problems)].join('\n  '));
  process.exit(1);
}
console.log('读档路径检查通过（' + seen.size + ' 个函数）');
