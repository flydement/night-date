#!/usr/bin/env node
// 把 src/ 拼回单文件 index.html：样式、脚本内联，图片转成 data URI。
// 用法：node build.js          生成 index.html
//       node build.js --check  只检查 index.html 是否与 src/ 一致（不一致时退出码为 1）
'use strict';
const fs = require('fs');
const path = require('path');

const root = __dirname;
const src = path.join(root, 'src');
const read = f => fs.readFileSync(path.join(src, f), 'utf8');
const trimEnd = s => s.replace(/\n$/, '');

const jsDir = path.join(src, 'js');
const js = fs.readdirSync(jsDir).filter(f => f.endsWith('.js')).sort()
  .map(f => trimEnd(fs.readFileSync(path.join(jsDir, f), 'utf8'))).join('\n');

const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const inlineAssets = text => text.replace(/@@asset:([\w\/.-]+)@@/g, (_, rel) => {
  const file = path.join(src, 'assets', rel);
  const mime = MIME[path.extname(file).toLowerCase()];
  if (!mime) throw new Error('不支持的图片格式：' + rel);
  return 'data:' + mime + ';base64,' + fs.readFileSync(file).toString('base64');
});

const once = (text, mark, value) => {
  if (text.split(mark).length !== 2) throw new Error('模板里应恰好有一处 ' + mark);
  return text.replace(mark, () => value);
};

let html = read('index.html');
html = once(html, '@@css@@', trimEnd(read('style.css')));
html = once(html, '@@js@@', js);
html = inlineAssets(html);

const out = path.join(root, 'index.html');
if (process.argv.includes('--check')) {
  const same = fs.existsSync(out) && fs.readFileSync(out, 'utf8') === html;
  console.log(same ? 'index.html 与 src/ 一致' : 'index.html 已过期，请运行 node build.js');
  process.exit(same ? 0 : 1);
}
fs.writeFileSync(out, html);
console.log('已生成 index.html（' + (Buffer.byteLength(html) / 1048576).toFixed(2) + ' MB）');
