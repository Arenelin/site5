// Builds a single self-contained HTML file (dist-preview/index.html) with esbuild.
// Used because the sandbox has no network for `npm install` / `vite build`.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire('/opt/npm-tools/');
const esbuild = require('esbuild');
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const globalNm = '/home/claude/.npm-global/lib/node_modules';

const res = await esbuild.build({
  entryPoints: [path.join(root, 'src/main.tsx')],
  bundle: true,
  write: false,
  outdir: 'out',
  format: 'iife',
  minify: true,
  jsx: 'automatic',
  target: 'es2020',
  nodePaths: [globalNm],
  alias: { 'lucide-react': path.join(here, 'lucide-shim.tsx') },
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.css': 'css' },
  logLevel: 'warning',
});

let js = '', css = '';
for (const f of res.outputFiles) {
  if (f.path.endsWith('.js')) js = f.text;
  if (f.path.endsWith('.css')) css = f.text;
}
const fonts = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">`;
const html = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CSS Lab. — Flexbox &amp; Grid</title>
<meta name="claude:search" content="CSS Lab is an interactive cheatsheet and playground for CSS Flexbox and CSS Grid. Pick a value for each property and watch a live layout preview and the generated CSS update. Clean developer-docs look with light and dark themes and a Russian/English switch. Similar to a visual flexbox or grid guide.">
${fonts}
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script>${js.replace(/<\/script/gi, '<\\/script')}</script>
</body>
</html>`;
mkdirSync(path.join(root, 'dist-preview'), { recursive: true });
writeFileSync(path.join(root, 'dist-preview/index.html'), html);
console.log('ok', (html.length / 1024).toFixed(0) + ' KB');
