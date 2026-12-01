// Confere em dist/ se todo link interno e toda âncora existem. Uso: npm run links (depois do build).
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const paginas = fs.readdirSync(dist, { recursive: true }).filter((arquivo) => arquivo.endsWith('.html'));
const ler = (arquivo) => fs.readFileSync(path.join(dist, arquivo), 'utf8');
const endereco = (arquivo) => '/' + arquivo.replaceAll('\\', '/').replace(/index\.html$/, '');
const problemas = [];
let total = 0;

for (const pagina of paginas) {
  for (const [, link] of ler(pagina).matchAll(/(?:\b(?:href|src)="|url=)([/#][^"\s]*)/g)) {
    if (link.startsWith('//')) continue;
    total++;
    const destino = new URL(link, `http://site${endereco(pagina)}`);
    let arquivo = decodeURIComponent(destino.pathname).slice(1);
    if (!arquivo || arquivo.endsWith('/')) arquivo += 'index.html';
    if (!fs.existsSync(path.join(dist, arquivo))) problemas.push(`${pagina}: ${link} não existe`);
    else if (destino.hash && !ler(arquivo).includes(`id="${destino.hash.slice(1)}"`)) problemas.push(`${pagina}: âncora ${link} não existe`);
  }
}

console.log(`${total} links conferidos em ${paginas.length} páginas`);
if (problemas.length) {
  console.error(problemas.join('\n'));
  process.exit(1);
}
