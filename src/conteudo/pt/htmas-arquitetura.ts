// Textos de /htmas/arquitetura/. Os do diagrama ficam em diagrama-htmas.ts.
export default {
  titulo: 'HTMAS, arquitetura · Gabriel Sancho',
  descricao: 'Como os 14 repositórios e os módulos do HTMAS se ligam.',
  abertura: {
    rotulo: '14 repositórios · 59,6 mil linhas de Kotlin',
    titulo: 'Arquitetura',
    resumo: 'Cada feature tem repositório, contrato e app próprios. O shell monta tudo sem que uma feature conheça a implementação da outra.',
  },
  modulos: {
    rotulo: 'build.gradle.kts',
    titulo: 'Como os módulos se ligam',
    introducao: 'Desenhado a partir do código da main, em 29/11.',
  },
  provas: {
    rotulo: 'README.md · o que a demo precisa provar',
    titulo: 'As sete provas',
    introducao: 'Três estão no código, duas em parte e duas não foram feitas.',
    itens: [
      { provada: true, estado: 'em código', titulo: 'Um design system único', texto: 'Vale para Android e web, com um teste que compara os tokens ao código' },
      { provada: true, estado: 'em código', titulo: 'Um app sandbox por feature', texto: 'As nove features têm sandbox no Android e na web' },
      { provada: true, estado: 'em código', titulo: 'Navegação só pelo contrato', texto: 'A Home abre seis features pelas :api. O exemplo original, do extrato ao comprovante do Pix, ainda era pendência' },
      { provada: false, estado: 'em parte', titulo: 'O shell descobre as features pelos contratos', texto: 'A descoberta existe e é testada, mas o módulo composition lista as implementações à mão' },
      { provada: false, estado: 'em parte', titulo: 'Versão própria por módulo', texto: 'Cada repositório publica a sua. O shell ainda compila os vizinhos direto do código' },
      { provada: false, estado: 'não feito', titulo: 'Ligar e desligar por flag', texto: 'Planejado para uma fatia futura' },
      { provada: false, estado: 'não feito', titulo: 'Mini app de parceiro', texto: 'Era opcional' },
    ],
  },
  regras: {
    rotulo: '.github/workflows',
    titulo: 'O que protege a arquitetura',
    introducao: 'As regras rodam no CI, não dependem de alguém lembrar.',
    itens: [
      { titulo: 'Features isoladas', texto: 'Nenhuma implementação depende de outra. O CI procura citações proibidas no código' },
      { titulo: 'Código comum puro', texto: 'O CI recusa imports de Java e Android no código compartilhado' },
      { titulo: 'Avisos são erros', texto: 'ktlint, detekt e compilação sem avisos' },
      { titulo: 'Telas comparadas a imagens', texto: 'O CI compara cada preview com a sua referência' },
    ],
  },
};
