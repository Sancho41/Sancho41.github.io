// Gera public/curriculo.pdf a partir da página /curriculo/ já construída em dist/.
// Uso: npm run pdf (faz o build antes). O Chrome pode ser indicado na variável CHROME.
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const dist = path.resolve('dist');
const tipos = { '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff', '.svg': 'image/svg+xml' };

const servidor = http.createServer((req, res) => {
  let arquivo = path.join(dist, new URL(req.url, 'http://x').pathname);
  if (arquivo.endsWith(path.sep)) arquivo = path.join(arquivo, 'index.html');
  if (!arquivo.startsWith(dist) || !fs.existsSync(arquivo)) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': tipos[path.extname(arquivo)] || 'application/octet-stream' });
  res.end(fs.readFileSync(arquivo));
});
await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));

const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'curriculo-'));
await promisify(execFile)(chrome, [
  '--headless=new',
  `--user-data-dir=${perfil}`,
  '--no-pdf-header-footer',
  '--virtual-time-budget=8000',
  `--print-to-pdf=${path.resolve('public/curriculo.pdf')}`,
  `http://127.0.0.1:${servidor.address().port}/curriculo/`,
]);
servidor.close();
console.log('public/curriculo.pdf gerado');
