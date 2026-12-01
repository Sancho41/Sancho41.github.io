// Textos da 404. O GitHub Pages serve uma só para os dois idiomas: a frase em inglês está em en/.
export default {
  titulo: 'Página não encontrada · Gabriel Sancho',
  descricao: 'Página não encontrada.',
  codigo: '404',
  cabecalho: 'Página não encontrada',
  texto: 'O endereço pode ter mudado ou nunca existiu. Estas são as rotas que o site conhece.',
  voltar: 'Voltar ao início',
  projetos: 'Projetos de pesquisa',
  editor: {
    rotulo: 'Editor com o arquivo Rotas.kt, que lista as páginas do site',
    arquivo: 'Rotas.kt',
    codigo: [
      'when (rota) {',
      '  "/" -> Inicio()',
      '  "/about" -> About()',
      '  "/jornada-justa" -> JornadaJusta()',
      '  "/htmas" -> Htmas()',
      '  // você está aqui',
      '  else -> NaoEncontrada()',
      '}',
    ],
  },
};
