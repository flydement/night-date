#!/usr/bin/env node
// 检查 game.js 和 index.html 中的启动脚本，用 ESLint 查未定义变量等明显错误。
// 所有 src/js 文件共享同一个作用域，单文件看不出拼写错误，只有拼接后才能检查。
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
scripts.unshift(fs.readFileSync(path.join(root, 'game.js'), 'utf8'));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'night-date-lint-'));
fs.writeFileSync(path.join(dir, 'game.js'), scripts.join('\n').replace(/data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+/g, 'IMG'));
fs.writeFileSync(path.join(dir, 'eslint.config.js'), `module.exports = [{ files: ['game.js'], languageOptions: { ecmaVersion: 2023, sourceType: 'script', globals: {
  window:'readonly',document:'readonly',sessionStorage:'readonly',Blob:'readonly',localStorage:'readonly',navigator:'readonly',location:'readonly',history:'readonly',setTimeout:'readonly',clearTimeout:'readonly',setInterval:'readonly',clearInterval:'readonly',
  requestAnimationFrame:'readonly',cancelAnimationFrame:'readonly',AudioContext:'readonly',webkitAudioContext:'readonly',MutationObserver:'readonly',KeyboardEvent:'readonly',DOMException:'readonly',
  console:'readonly',URL:'readonly',Event:'readonly',Image:'readonly',escape:'readonly',unescape:'readonly',btoa:'readonly',atob:'readonly' } },
  rules: { 'no-undef':'error','no-unreachable':'error','no-dupe-keys':'error','no-redeclare':'error','no-const-assign':'error','no-dupe-else-if':'error','no-self-assign':'error','no-unsafe-negation':'error','no-func-assign':'error' } }];\n`);
const bin = process.env.ESLINT || 'eslint';
const r = spawnSync(bin, ['-c', path.join(dir, 'eslint.config.js'), path.join(dir, 'game.js')], { stdio: 'inherit', cwd: dir });
fs.rmSync(dir, { recursive: true, force: true });
process.exit(r.status === null ? 1 : r.status);
