#!/usr/bin/env bash
# 重新编译 index.html 用到的 Tailwind 样式并内联到 <style id="tailwind">。
# 改动任何 Tailwind 类名后都要运行一次。需要 Node.js 与 Python 3。
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
cd "$tmp"
npm init -y >/dev/null
npm i --silent --no-fund --no-audit tailwindcss@3.4.17
echo '@tailwind base;@tailwind components;@tailwind utilities;' > in.css
# 扫描前去掉旧样式与 base64 图片，避免残留或误匹配类名
python3 - "$root/index.html" src.html <<'PY'
import re, sys
t = open(sys.argv[1], encoding='utf8').read()
t = re.sub(r'<style id="tailwind">.*?</style>', '', t, flags=re.S)
t = re.sub(r'data:image/[a-z]+;base64,[A-Za-z0-9+/=]+', '', t)
open(sys.argv[2], 'w', encoding='utf8').write(t)
PY
npx tailwindcss -i in.css -o out.css --content src.html --minify
python3 - "$root/index.html" out.css <<'PY'
import re, sys
t = open(sys.argv[1], encoding='utf8').read()
css = open(sys.argv[2], encoding='utf8').read().strip()
t, n = re.subn(r'<style id="tailwind">.*?</style>', lambda m: '<style id="tailwind">' + css + '</style>', t, flags=re.S)
assert n == 1, '未找到 <style id="tailwind">'
open(sys.argv[1], 'w', encoding='utf8').write(t)
PY
