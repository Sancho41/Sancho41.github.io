# Design do site

Cópia versionada do canvas [Gabriel Sancho — site](https://claude.ai/artifact/22HubgzHUdZsAfyKev37R7)
(versão `1796093896-376a`, 30/11/2026).

- `project/`: fontes originais das pranchetas (`.dc.html`) e o índice do canvas (`canvas.json`), byte a byte.
- `blobs/`: imagens. `/_blob/<id>` nas pranchetas corresponde a `blobs/<id>.png`.

As pranchetas dependem do runtime do editor (`support.js`), que não é versionado aqui:
elas são a referência do design e não abrem sozinhas no navegador.

A pasta começa com `_` para o Jekyll do GitHub Pages não publicá-la. Não adicione um
`.nojekyll` à raiz sem antes mover ou excluir esta pasta.

## Logo e identidade

Paleta "Noite verde e menta". As pranchetas de `project/` seguem a identidade, com base neutra: fundo `#111312`, painéis `#1a1d1c` e menta só em pontos (pixel, aba ativa, commit atual e barras). As imagens de compartilhamento mantêm a noite.

A logo se chama **Apuro** (aperto e, ao mesmo tempo, capricho). Antes ela era tratada por "S-resolução".

- `logo/apuro/`: o símbolo, o favicon e os ícones.
- `identidade/`: assinaturas, relevo, animação, tokens, imagens para redes e cartão. Abra
  `identidade/manual.html` no navegador para ver as regras de uso.
- `identidade/gerar.mjs` recria, com Node e Chrome, tudo em `identidade/` (menos `nome.json`) e os
  ícones, o favicon e a prancha de `logo/apuro/`.
