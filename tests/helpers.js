'use strict';
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');
const { chromium, devices } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.join(__dirname, '..');
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'night-date-test-'));
const source = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const marker = '    })();\n  </script>';
if (!source.includes(marker)) throw new Error('无法在 index.html 中注入测试接口');
const testFile = path.join(tmpDir, 'index.html');
// 测试接口自动生成：把 src/js 里所有顶层函数和常量挂到 window.__test 上，加功能时不用再手动登记。
// 注入点在函数体末尾，此时所有声明都已执行；state 会被整体替换，所以用 st() 取当前值。
const jsDir = path.join(root, 'src', 'js');
const names = new Set();
for (const f of fs.readdirSync(jsDir).filter(f => f.endsWith('.js')).sort()) {
  for (const line of fs.readFileSync(path.join(jsDir, f), 'utf8').split('\n')) {
    const m = line.match(/^ {6}(?:async\s+)?(?:function\s*\*?\s*|const\s+|let\s+)([A-Za-z_$][\w$]*)/);
    if (m && m[1] !== 'state') names.add(m[1]);
  }
}
fs.writeFileSync(testFile, source.replace(marker, '      window.__test = { st: () => state, ' + [...names].join(', ') + ' };\n' + marker));

const launchOptions = { args: ['--disable-crash-reporter', '--disable-crashpad'] };
if (process.env.CHROMIUM_PATH) launchOptions.executablePath = process.env.CHROMIUM_PATH;

async function launch() {
  return chromium.launch(launchOptions);
}

// 用本机网址打开测试页。file:// 页面刷新后，浏览器偶尔给它一块空的本地存储，读档类测试要走网址。
let served = null;
function serve() {
  if (served) return served;
  served = new Promise(resolve => {
    const server = http.createServer((req, res) => {
      const name = path.basename(decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname)) || 'index.html';
      fs.readFile(path.join(tmpDir, name), (err, data) => {
        if (err) { res.writeHead(404); res.end(); return; }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(data);
      });
    });
    server.unref();
    server.listen(0, '127.0.0.1', () => resolve('http://127.0.0.1:' + server.address().port + '/index.html'));
  });
  return served;
}

async function newPage(browser, options = {}) {
  const { url, ...contextOptions } = options;
  const context = await browser.newContext({ ...devices['iPhone 13'], ...contextOptions });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => localStorage.setItem('night_date_mvp_age_ok_v1', '1'));
  await page.goto(url || 'file://' + testFile);
  await page.waitForTimeout(500);
  return { context, page, errors };
}

async function skipOpening(page) {
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('#momentChoices button')].find(x => x.textContent.includes('跳过'));
    if (b) b.click();
  });
  await page.waitForTimeout(150);
}

function cleanup() {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

module.exports = { launch, newPage, skipOpening, cleanup, serve, testFile };
