#!/usr/bin/env node
// node build.js 生成网页版；--check 校验产物；--standalone 另存离线单文件。
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const src = path.join(__dirname, 'src');
const read = f => fs.readFileSync(path.join(src, f), 'utf8').trimEnd();
const hash = data => crypto.createHash('sha256').update(data).digest('hex').slice(0, 16);
const js = fs.readdirSync(path.join(src, 'js')).filter(f => f.endsWith('.js')).sort()
  .map(f => read('js/' + f)).join('\n');
const stories = { ...JSON.parse(read('stories.json')), letters: JSON.parse(read('letters.json')) };
const catalog = {};
for (const [id, items] of Object.entries(stories.STORIES)) {
  const endings = Object.fromEntries(Object.entries(stories.ENDINGS[id]).map(([k, entry]) => [k, entry[0]]));
  catalog[id] = { titles: items.map(item => item.title), endings, letter: stories.letters[id][0] };
}
const pack = 'window.nightStories = ' + JSON.stringify(stories).replace(/</g, '\\u003c') + ';\n';
const storyFile = 'story-pack.js?v=' + hash(pack);
const bundle = '    (function () {\n' + js
  .replace("'@@catalog@@'", () => JSON.stringify(catalog))
  .replace('@@storyFile@@', storyFile) + '\n    })();';
const template = read('index.html').replace('@@css@@', () => read('style.css')) + '\n';
const assetTag = /@@asset:([\w/.-]+)@@/g;
const mime = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

function standalone() {
  return template.replace('@@head@@', '').replace('@@game@@', () => '<script>\n' + pack + bundle + '\n  </script>')
    .replace(assetTag, (_, rel) => {
      const type = mime[path.extname(rel).toLowerCase()];
      if (!type) throw new Error('不支持的图片格式：' + rel);
      return 'data:' + type + ';base64,' + fs.readFileSync(path.join(src, 'assets', rel)).toString('base64');
    });
}

function web() {
  const images = new Map();
  const script = bundle.replace(assetTag, (_, rel) => {
    const file = 'src/assets/' + rel;
    const url = file + '?v=' + hash(fs.readFileSync(path.join(__dirname, file)));
    images.set(rel, url);
    return url;
  }) + '\n';
  if (process.argv.includes('--check')) new Function(script);
  const game = 'game.js?v=' + hash(script);
  const head = '<script defer src="' + game + '"></script>\n  <link rel="preload" as="image" href="' + images.get('scenes/living.webp') + '" />';
  const html = template.replace('@@head@@', head).replace('@@game@@', '');
  const worker = read('sw.js').replace('@@version@@', hash(html))
    .replace('@@files@@', JSON.stringify([game, storyFile, ...images.values()], null, 2)) + '\n';
  return { 'index.html': html, 'game.js': script, 'story-pack.js': pack, 'sw.js': worker };
}

module.exports = { standalone };
if (require.main === module) {
  const outputs = process.argv.includes('--standalone') ? { 'offline.html': standalone() } : web();
  for (const [name, contents] of Object.entries(outputs)) {
    if (/@@[a-z]+(?:[:][^@]+)?@@/.test(contents)) throw new Error(name + ' 存在未替换的模板标记');
    const file = path.join(__dirname, name);
    if (process.argv.includes('--check')) {
      if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== contents) {
        console.error(name + ' 已过期，请重新构建');
        process.exitCode = 1;
      }
    } else fs.writeFileSync(file, contents);
    console.log(name, Buffer.byteLength(contents), 'bytes');
  }
}
