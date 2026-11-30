# Design do site

Cópia versionada do canvas [Gabriel Sancho — site](https://claude.ai/artifact/22HubgzHUdZsAfyKev37R7)
(versão `1796067928-c353`, 30/11/2026).

- `project/`: fontes originais das pranchetas (`.dc.html`) e o índice do canvas (`canvas.json`), byte a byte.
- `blobs/`: imagens. `/_blob/<id>` nas pranchetas corresponde a `blobs/<id>.png`.

As pranchetas dependem do runtime do editor (`support.js`), que não é versionado aqui:
elas são a referência do design e não abrem sozinhas no navegador.

A pasta começa com `_` para o Jekyll do GitHub Pages não publicá-la. Não adicione um
`.nojekyll` à raiz sem antes mover ou excluir esta pasta.
