// Gera toda a identidade Apuro, os ícones e o favicon a partir dos SVGs de logo/apuro: `node _design/identidade/gerar.mjs`
// Precisa só de Node e do Chrome (defina CHROME se ele estiver em outro lugar).
// As imagens e o PDF usam IBM Plex Sans e JetBrains Mono do Google Fonts (requer internet).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const logo = path.join(aqui, '..', 'logo', 'apuro');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'apuro-'));
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const C = { noite: '#0b1a15', nevoa: '#e6f2ec', menta: '#5fe3a8', esmeralda: '#0f8a5a', mata: '#0a5c3d', cinza: '#9fb8ad', cinzaEscuro: '#3d5249', superficie: '#15302a', codigo: '#07110e' };
const nome = JSON.parse(fs.readFileSync(path.join(aqui, 'nome.json'), 'utf8'));
const paths = f => [...fs.readFileSync(path.join(logo, f), 'utf8').matchAll(/ d="([^"]+)"/g)].map(m => m[1]);
const [corpo, pixel] = paths('simbolo-menta-fundo-escuro.svg');
const [fcorpo, fpixel] = paths('simbolo-reduzido.svg');
const destino = f => { const p = path.join(aqui, f); fs.mkdirSync(path.dirname(p), { recursive: true }); return p; };
const salva = (f, s) => fs.writeFileSync(destino(f), s);
const n2 = n => +n.toFixed(2);
const svg = (vb, dentro, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${extra}>${dentro}</svg>\n`;

// ---- símbolo e assinaturas ----
const temas = { 'fundo-escuro': [C.nevoa, C.menta], 'fundo-claro': [C.noite, C.esmeralda], clara: [C.nevoa, C.nevoa], preta: [C.noite, C.noite] };
const simb = (cor, px) => `<path fill="${cor}" d="${corpo}"/><path fill="${px}" d="${pixel}"/>`;
const mini = (cor, px) => `<path fill="${cor}" d="${fcorpo}"/><path fill="${px}" d="${fpixel}"/>`;
const txt = (l, cor, x, y, em) => `<path fill="${cor}" transform="translate(${n2(x - l.x0 * em / 100)} ${y}) scale(${em / 100})" d="${l.d}"/>`;
const larg = (l, em) => (l.x1 - l.x0) * em / 100;
const assinatura = {
  horizontal: (c, p) => [`13.75 8 ${n2(126.25 + larg(nome.completo, 66))} 113.41`, simb(c, p) + txt(nome.completo, c, 140, 87.7, 66)],
  empilhada: (c, p) => [`13.75 8 ${n2(126.25 + Math.max(larg(nome.gabriel, 68), larg(nome.sancho, 68)))} 113.41`, simb(c, p) + txt(nome.gabriel, c, 140, 55.6, 68) + txt(nome.sancho, c, 140, 120.6, 68)],
  reduzida: (c, p) => [`1 1 ${n2(18 + larg(nome.completo, 10))} 14.4`, mini(c, p) + txt(nome.completo, c, 19, 11.7, 10)],
};
const ass = (tipo, tema, estilo) => {
  const [vb, g] = assinatura[tipo](...temas[tema]);
  return svg(vb, g, ` style="display:block;${estilo}" role="img" aria-label="Gabriel Sancho"`);
};
for (const tipo in assinatura) for (const tema in temas) {
  const [vb, g] = assinatura[tipo](...temas[tema]);
  salva(`assinaturas/${tipo}-${tema}.svg`, svg(vb, `<title>Gabriel Sancho</title>${g}`));
}
const CAIXA = '13.75 8 94.25 113.41';
const simbolo = (tema, estilo) => svg(CAIXA, simb(...temas[tema]), ` style="display:block;${estilo}" aria-hidden="true"`);

// ---- relevo: a forma de apoio. A malha cai pela metade até virar curva. ----
// onda() devolve a altura do topo, de 0 (alto) a 1 (baixo). O pixel solto toca a 1ª coluna pela quina.
const onda = t => 0.84 - 0.70 * Math.sin(Math.PI / 2 * t / 0.86);
function desenhaRelevo(w, h, base, cor, px) {
  const topo = x => onda(x / w) * h;
  const fatias = [0.26, 0.48, 0.65, 0.77]; // onde termina cada malha; o resto é curva
  const y0 = Math.ceil(topo(base * 1.5) / base) * base;
  let x = base, d = `M${base} ${h}V${y0}`;
  fatias.forEach((q, i) => {
    const c = base / 2 ** i;
    const fim = Math.round((base + (w - base) * q) / base) * base;
    for (; x < fim; x += c) d += `V${n2(Math.ceil(topo(x + c / 2) / c) * c)}H${n2(x + c)}`;
  });
  const passo = (w - x) / 60;
  for (let i = 0; i <= 60; i++) d += `L${n2(x + passo * i)} ${n2(topo(x + passo * i))}`;
  return `<path fill="${cor}" d="${d}V${h + 8}H${base}Z"/><rect fill="${px}" x="0" y="${y0 - base}" width="${base}" height="${base}"/>`;
}
const relevo = (w, h, b, cor, px, estilo) => svg(`0 0 ${w} ${h}`, desenhaRelevo(w, h, b, cor, px), ` style="display:block;overflow:visible;${estilo}" aria-hidden="true"`);
for (const [t, c, p] of [['fundo-escuro', C.superficie, C.menta], ['fundo-claro', C.noite, C.esmeralda], ['menta', C.noite, C.noite]])
  salva(`relevo/relevo-${t}.svg`, svg('0 0 1600 480', desenhaRelevo(1600, 480, 64, c, p)));

// ---- símbolo animado: segue a ordem do traço, uma vez ----
const etapas = [['e1', 8, 40], ['e2', 40, 52], ['e3', 52, 64], ['e4', 64, 86]];
salva('movimento/simbolo-animado.svg', svg('-1.83 2 125.41 125.41', `<title>Símbolo Apuro</title><style>
.p{animation:a .01s .1s both}.e1{animation:a .01s .35s both}.e2{animation:a .01s .52s both}.e3{animation:a .01s .65s both}.e4{animation:a .01s .75s both}
.f{animation:a .01s 1.42s both}.c{transform-origin:110px 0;animation:t .6s .82s cubic-bezier(.22,1,.36,1) both}
@keyframes a{from{opacity:0}to{opacity:1}}
@keyframes t{from{transform:scaleX(0)}to{transform:none}}
@media (prefers-reduced-motion:reduce){.p,.e1,.e2,.e3,.e4,.c,.f{animation:none}}
</style><defs>${etapas.map(([id, a, b]) => `<clipPath id="${id}"><rect x="${a < 64 ? 20 : 84}" y="${a}" width="90" height="${b - a}"/></clipPath>`).join('')}<clipPath id="tail"><rect class="c" x="10" y="72" width="100" height="52"/></clipPath><clipPath id="cauda"><path d="M10 80H84V86H110V124H10Z"/></clipPath><clipPath id="e4b"><rect x="20" y="64" width="64" height="16"/></clipPath></defs>
<g fill="${C.nevoa}">${etapas.map(([id]) => `<g class="${id}"><path clip-path="url(#${id})" d="${corpo}"/></g>`).join('')}<g class="e4"><path clip-path="url(#e4b)" d="${corpo}"/></g><g clip-path="url(#cauda)"><path clip-path="url(#tail)" d="${corpo}"/></g><path class="f" d="${corpo}"/></g><path class="p" fill="${C.menta}" d="${pixel}"/>`));

// ---- tokens ----
salva('tokens.css', `/* Identidade Apuro. Gerado por gerar.mjs. */
:root {
  --apuro-noite: ${C.noite};
  --apuro-nevoa: ${C.nevoa};
  --apuro-menta: ${C.menta};         /* destaque sobre noite */
  --apuro-esmeralda: ${C.esmeralda};     /* só formas, sobre névoa */
  --apuro-mata: ${C.mata};          /* texto de destaque sobre névoa */
  --apuro-cinza: ${C.cinza};         /* texto de apoio sobre noite */
  --apuro-cinza-escuro: ${C.cinzaEscuro};  /* texto de apoio sobre névoa */
  --apuro-superficie: ${C.superficie};
  --apuro-fundo-codigo: ${C.codigo};
  --apuro-fonte: 'IBM Plex Sans', system-ui, sans-serif;
  --apuro-fonte-mono: 'JetBrains Mono', monospace;
  --apuro-malha-1: 16px;
  --apuro-malha-2: 8px;
  --apuro-malha-3: 4px;
  --apuro-malha-4: 2px;
  --apuro-curva: cubic-bezier(0.22, 1, 0.36, 1);
}
`);

// ---- renderização ----
const fontes = '<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500&amp;family=JetBrains+Mono:wght@400;500&amp;display=block" rel="stylesheet">';
const css = `*{box-sizing:border-box}body{margin:0;font-family:'IBM Plex Sans',system-ui,sans-serif;color:${C.nevoa};background:${C.noite};-webkit-print-color-adjust:exact}.q{position:relative;overflow:hidden}.q>*{position:absolute}.m{font-family:'JetBrains Mono',monospace}`;
const roda = a => execFileSync(chrome, ['--headless=new', '--hide-scrollbars', `--user-data-dir=${path.join(tmp, 'perfil')}`, '--virtual-time-budget=8000', ...a], { stdio: 'ignore' });
const pagina = (id, corpoHtml, extra = '') => {
  const p = path.join(tmp, id + '.html');
  fs.writeFileSync(p, `<!doctype html>${fontes}<style>${css}${extra}</style>${corpoHtml}`);
  return pathToFileURL(p).href;
};
const png = (f, w, h, dentro) => roda([`--window-size=${w},${h}`, `--screenshot=${destino(f)}`,
  pagina(path.basename(f), `<div class="q" style="width:${w}px;height:${h}px">${dentro}</div>`)]);
const fundo = (w, h, b) => relevo(w, h, b, C.superficie, C.menta, `width:${w}px;height:${h}px;right:0;bottom:0`);
const site = (px, r, b) => `<span class="m" style="right:${r}px;bottom:${b}px;font-size:${px}px">gabrielsancho.dev</span>`;

png('redes/compartilhamento-1200x630.png', 1200, 630, fundo(1152, 320, 64) + ass('horizontal', 'fundo-escuro', 'left:64px;top:64px;height:112px')
  + `<p style="left:64px;top:208px;margin:0;font-size:34px;line-height:1.3;color:${C.cinza};width:620px">Arquitetura e desenvolvimento mobile em Kotlin e Flutter</p>` + site(24, 48, 40));
png('redes/github-1280x640.png', 1280, 640, fundo(1216, 320, 64) + ass('horizontal', 'fundo-escuro', 'left:64px;top:80px;height:136px'));
png('redes/linkedin-1584x396.png', 1584, 396, fundo(1088, 320, 32) + ass('horizontal', 'fundo-escuro', 'left:64px;top:56px;height:96px') + site(22, 48, 36));

// cartão de 85 x 55 mm com 3 mm de sangria
const cartao = [
  `<div class="q pg" style="background:${C.noite}">${simbolo('fundo-escuro', 'left:33.9mm;top:16.5mm;height:28mm')}</div>`,
  `<div class="q pg" style="background:${C.nevoa};color:${C.noite}">${ass('horizontal', 'fundo-claro', 'left:9mm;top:9mm;height:12mm')}
<p style="left:9mm;top:24mm;margin:0;font-size:8.5pt">Desenvolvedor mobile</p>${relevo(1456, 448, 64, C.noite, C.esmeralda, 'right:0;bottom:0;width:82mm;height:25.23mm')}
<span class="m" style="right:9mm;bottom:8mm;font-size:7pt;color:${C.nevoa}">gabrielsancho.dev</span></div>`,
];
const cssCartao = '.pg{width:91mm;height:61mm;flex:none}.pg p{color:inherit;line-height:1.2;max-width:none}';
roda(['--no-pdf-header-footer', `--print-to-pdf=${destino('papelaria/cartao-91x61mm.pdf')}`,
  pagina('cartao', cartao.join(''), `@page{size:91mm 61mm;margin:0}${cssCartao}.pg+.pg{break-before:page}`)]);

// ---- ícones da logo ----
const naLogo = f => path.join('..', 'logo', 'apuro', f);
const icone = (f, t, fator) => png(naLogo(f), t, t, simbolo('fundo-escuro', `height:${n2(t * fator)}px;left:50%;top:50%;transform:translate(-50%,-50%)`));
icone('apple-touch-icon.png', 180, 124 / 180);
icone('icone-192.png', 192, 372 / 512);
icone('icone-512.png', 512, 372 / 512);
icone('icone-512-maskable.png', 512, 278 / 512);
icone('avatar-1024.png', 1024, 668 / 1024);

// favicon: círculo em blocos na metade de cima e liso na de baixo, com o símbolo completo
const raio = 8, alturaS = 11;
const meia = Array.from({ length: raio }, (_, y) => { // meia largura de cada linha de blocos
  let x = 0;
  while ((x + 0.5) ** 2 + (y + 0.5 - raio) ** 2 <= raio ** 2) x++;
  return x;
});
let contorno = `M${raio - meia[0]} 0H${raio + meia[0]}`;
for (let y = 1; y < raio; y++) contorno += `V${y}H${raio + meia[y]}`;
contorno += `V${raio}A${raio} ${raio} 0 0 1 0 ${raio}`;
for (let y = raio - 1; y >= 0; y--) contorno += `H${raio - meia[y]}V${y}`;
const escala = alturaS / 113.41;
const faviconSvg = svg('0 0 16 16', `<path fill="${C.noite}" d="${contorno}Z"/><g transform="translate(${n2(raio - 60.875 * escala)} ${n2(raio - 64.705 * escala)}) scale(${escala.toFixed(5)})">${simb(C.nevoa, C.menta)}</g>`);
fs.writeFileSync(path.join(logo, 'favicon.svg'), faviconSvg);

// favicon.ico: um PNG transparente por tamanho, no contêiner ICO
const pngs = [16, 32, 48].map(t => {
  const f = path.join(tmp, `fav-${t}.png`);
  roda([`--window-size=${t},${t}`, '--default-background-color=00000000', `--screenshot=${f}`, pagina('fav-' + t, faviconSvg.replace('<svg', `<svg style="display:block;width:${t}px;height:${t}px"`), 'html,body{background:transparent!important}')]);
  return [t, fs.readFileSync(f)];
});
const cab = Buffer.alloc(6 + 16 * pngs.length);
cab.writeUInt16LE(1, 2); cab.writeUInt16LE(pngs.length, 4);
let desloc = cab.length;
pngs.forEach(([t, b], i) => {
  const o = 6 + 16 * i;
  cab[o] = t; cab[o + 1] = t; cab.writeUInt16LE(1, o + 4); cab.writeUInt16LE(32, o + 6);
  cab.writeUInt32LE(b.length, o + 8); cab.writeUInt32LE(desloc, o + 12); desloc += b.length;
});
fs.writeFileSync(path.join(logo, 'favicon.ico'), Buffer.concat([cab, ...pngs.map(p => p[1])]));

// prancha: o símbolo nos quatro fundos e em tamanhos decrescentes
const quad = (x, y, w, h, bg, tema, alt) => `<div style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg};display:flex;align-items:center;justify-content:center">${simbolo(tema, `height:${alt}px`)}</div>`;
png(naLogo('prancha.png'), 1200, 1000, quad(0, 0, 600, 500, C.noite, 'fundo-escuro', 398) + quad(600, 0, 600, 500, C.nevoa, 'preta', 398)
  + quad(0, 500, 600, 300, C.menta, 'preta', 236) + quad(600, 500, 600, 300, C.nevoa, 'fundo-claro', 236)
  + `<div style="left:56px;top:800px;height:200px;display:flex;align-items:center;gap:56px">${[116, 86, 64, 48].map(a => simbolo('fundo-escuro', `height:${a}px`)).join('')}${[160, 48, 32, 16].map(a => svg('0 0 16 16', mini(C.nevoa, C.menta), ` width="${a}" height="${a}"`)).join('')}</div>`);

// ---- manual ----
const lum = h => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ct = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(1).replace('.', ',') + ':1'; };
const cor = (n, h, uso, fg, l) => `<div style="background:${h};color:${fg};flex:${l} 1 200px"><b>${n}</b><span class="m">${h}</span><span>${uso}</span></div>`;
const fig = (conteudo, legenda, estilo = '') => `<figure><div style="${estilo}">${conteudo}</div><figcaption>${legenda}</figcaption></figure>`;
const img = (f, alt, legenda) => `<figure><img src="${f}" alt="${alt}"><figcaption>${legenda}</figcaption></figure>`;
const errado = (legenda, c, p, estilo = '') => fig(svg(CAIXA, simb(c, p), ` style="display:block;height:120px;${estilo}" aria-hidden="true"`), legenda, 'background:#fff');
const respiro = svg('-34.25 -40 190.25 209.41', `<rect x="-18.25" y="-24" width="158.25" height="177.41" fill="none" stroke="#6f8a7e" stroke-dasharray="4 4"/><rect x="-18.25" y="-24" width="16" height="16" fill="${C.menta}" opacity=".45"/><rect x="-2.25" y="-8" width="16" height="16" fill="${C.menta}" opacity=".45"/>${simb(C.nevoa, C.menta)}`, ' style="display:block;height:360px;max-width:100%" role="img" aria-label="Símbolo com margem de dois pixels soltos em toda a volta"');

salva('manual.html', `<!doctype html>
<html lang="pt-BR"><head>${fontes}<title>Apuro, a identidade de Gabriel Sancho</title><meta name="viewport" content="width=device-width,initial-scale=1">
<style>${css}
section,header{padding:96px max(24px,calc((100% - 1112px)/2))}
h1,h2{font-weight:500;letter-spacing:-.03em;margin:0;line-height:1.08}h1{font-size:clamp(56px,11vw,136px)}h2{font-size:40px;margin-bottom:24px}
p{font-size:18px;line-height:1.55;max-width:62ch;margin:0 0 16px;color:${C.cinza}}
.papel{background:${C.nevoa};color:${C.noite}}.papel p,.papel figcaption{color:${C.cinzaEscuro}}.fundo{background:${C.codigo}}.am{background:${C.menta};color:${C.noite}}.am p{color:${C.noite}}
header{position:relative;min-height:840px;overflow:hidden;padding-top:56px}header .r{line-height:0;position:absolute;right:0;bottom:0;width:88%}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:32px;align-items:center}.g.dois{grid-template-columns:repeat(auto-fit,minmax(min(400px,100%),1fr))}section>p+.g,.g+.g,h2+.g.t{margin-top:40px}.topo{align-items:start}
.cores{display:flex;flex-wrap:wrap}p+.cores{margin-top:40px}.cores>div{min-height:220px;padding:24px;display:flex;flex-direction:column;justify-content:flex-end;gap:4px;font-size:15px}.cores b{font-weight:500;font-size:20px}
figure{margin:0;min-width:0}figcaption{margin-top:12px;font-size:15px;color:${C.cinza};line-height:1.45}figure>div{display:flex;justify-content:center;align-items:center;height:240px;overflow:hidden}figure>div>svg{max-width:80%}
img{display:block;width:100%;height:auto}${cssCartao}.pg{zoom:.9}
@media(max-width:700px){section,header{padding-top:64px;padding-bottom:64px}.pg{zoom:.8}}
</style></head><body>
<header>${ass('reduzida', 'fundo-escuro', 'height:32px')}<h1 style="margin-top:80px">Apuro</h1><p style="font-size:22px;margin-top:24px;max-width:34em">Em português, apuro é o aperto e também o capricho. A marca começa no improviso, em blocos, e vai sendo refinada até virar traço.</p><div class="r">${relevo(1152, 320, 64, C.superficie, C.menta, 'width:100%')}</div></header>
<main>
<section class="papel"><div class="g dois">${simbolo('fundo-claro', 'height:400px;max-width:100%')}<div><h2>O símbolo</h2><p>É um S escrito de uma vez só. A malha cai pela metade a cada trecho, de 16 para 8, 4 e 2, e a cauda sai lisa.</p><p>O pixel em menta é a primeira peça, posta antes de se saber no que ia dar.</p><p>Apuro é o nome da logo e do sistema. Quem assina continua sendo Gabriel Sancho.</p></div></div></section>
<section class="fundo"><h2>Assinaturas</h2><p>O símbolo sozinho é a forma principal. Use a assinatura quando o nome precisa aparecer.</p><div class="g dois">
${fig(ass('horizontal', 'fundo-escuro', 'width:380px'), 'Horizontal, a partir de 48 px de altura', `background:${C.noite}`)}
${fig(ass('empilhada', 'fundo-claro', 'width:300px'), 'Empilhada, para espaços mais estreitos', `background:${C.nevoa}`)}
${fig(ass('reduzida', 'fundo-escuro', 'height:28px'), 'Reduzida, de 16 a 47 px: usa o símbolo reduzido', `background:${C.noite}`)}
${fig(ass('horizontal', 'preta', 'width:380px'), 'Uma cor, sobre menta ou quando não há cor', `background:${C.menta}`)}</div></section>
<section><div class="g dois">${respiro}<div><h2>Respiro e tamanho</h2><p>Deixe livre, em toda a volta, o espaço de dois pixels soltos.</p><p>O símbolo completo vai até 48 px de altura. Abaixo disso entra o desenho de 16 px, que tem menos níveis e encaixa na malha da tela.</p><div style="display:flex;gap:32px;align-items:center;margin-top:24px">${simbolo('fundo-escuro', 'height:96px')}${simbolo('fundo-escuro', 'height:48px')}${svg('0 0 16 16', mini(C.nevoa, C.menta), ' width="32" height="32" aria-hidden="true"')}${svg('0 0 16 16', mini(C.nevoa, C.menta), ' width="16" height="16" aria-hidden="true"')}</div></div></div></section>
<section class="papel"><h2>Cor</h2><p>Noite e névoa fazem quase tudo. A menta marca um ponto só, como o pixel marca a letra.</p>
<div class="cores">${cor('Noite', C.noite, `Contraste com névoa: ${ct(C.noite, C.nevoa)}`, C.nevoa, 4)}${cor('Névoa', C.nevoa, 'Texto e símbolo sobre noite, fundo claro', C.noite, 2).replace('style="', 'style="box-shadow:inset 0 0 0 1px #c3d6cc;')}${cor('Menta', C.menta, `Contraste na noite: ${ct(C.menta, C.noite)}`, C.noite, 1)}</div>
<div class="cores">${cor('Superfície', C.superficie, 'Relevo e painéis sobre noite', C.nevoa, 1)}${cor('Esmeralda', C.esmeralda, `Só formas na névoa: ${ct(C.esmeralda, C.nevoa)}`, '#ffffff', 1)}${cor('Mata', C.mata, `Texto na névoa: ${ct(C.mata, C.nevoa)}`, C.nevoa, 1)}${cor('Cinza', C.cinza, `Apoio na noite: ${ct(C.cinza, C.noite)}`, C.noite, 1)}</div></section>
<section><h2>Tipografia</h2><div class="g dois topo t"><div><div style="font-size:64px;font-weight:500;letter-spacing:-.03em;line-height:80px;margin-bottom:24px">IBM Plex Sans</div><p>Medium em títulos e no nome, com espacejamento de −0,03 em. Regular no texto, com entrelinha de 1,55.</p></div><div><div class="m" style="font-size:44px;line-height:80px;margin-bottom:24px">JetBrains Mono</div><p>Para o que é código ou dado: trechos, endereços, versões e datas.</p></div></div></section>
<section class="am"><h2>O relevo</h2><p>É a forma de apoio: um perfil que ganha resolução da esquerda para a direita, com um pixel solto tocando a primeira coluna pela quina. Não espelhe, não corte o pixel e use um por peça.</p><div style="margin-top:56px">${relevo(1152, 320, 64, C.noite, C.noite, 'width:100%')}</div></section>
<section class="fundo"><div class="g dois"><img src="movimento/simbolo-animado.svg" alt="Símbolo animado" style="width:300px"><div><h2>Movimento</h2><p>O pixel aparece, os blocos entram na ordem da escrita e a cauda desliza até o fim. Toca uma vez, em 1,4 s, e fica parado para quem prefere menos movimento.</p></div></div></section>
<section class="papel"><h2>O que evitar</h2><div class="g t" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">${errado('Cor de destaque no corpo da letra', C.esmeralda, C.esmeralda)}${errado('Tirar o pixel solto', C.noite, 'none')}${errado('Distorcer', C.noite, C.esmeralda, 'transform:scaleX(1.5)')}${errado('Inclinar', C.noite, C.esmeralda, 'transform:rotate(-18deg)')}</div></section>
<section><h2>Aplicações</h2><div class="g dois t">${img('redes/compartilhamento-1200x630.png', 'Imagem de compartilhamento', 'Compartilhamento de links')}${img('redes/github-1280x640.png', 'Capa de repositório', 'Capa de repositório no GitHub')}</div><div class="g">${img('redes/linkedin-1584x396.png', 'Capa do LinkedIn', 'Capa do LinkedIn. Embaixo, à esquerda, fica livre para a foto.')}</div><div class="g dois">${fig(cartao[0], 'Cartão, frente', `height:300px;background:${C.codigo}`)}${fig(cartao[1], 'Cartão, verso. São 85 × 55 mm, mais 3 mm de sangria.', `height:300px;background:${C.codigo}`)}</div></section>
</main></body></html>
`);

fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 10, retryDelay: 400 });
console.log('Identidade gerada em', aqui);
