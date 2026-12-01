// Conteúdo da página. Os textos das listas são editados aqui.
export default {
  claims: [
    { c: 'var(--texto)', s: 'em código', a: 'Um design system único', b: 'Vale para Android e web, com um teste que compara os tokens ao código' },
    { c: 'var(--texto)', s: 'em código', a: 'Um app sandbox por feature', b: 'As nove features têm sandbox no Android e na web' },
    { c: 'var(--texto)', s: 'em código', a: 'Navegação só pelo contrato', b: 'A Home abre seis features pelas :api. O exemplo original, do extrato ao comprovante do Pix, ainda era pendência' },
    { c: 'var(--apoio)', s: 'em parte', a: 'O shell descobre as features pelos contratos', b: 'A descoberta existe e é testada, mas o módulo composition lista as implementações à mão' },
    { c: 'var(--apoio)', s: 'em parte', a: 'Versão própria por módulo', b: 'Cada repositório publica a sua. O shell ainda compila os vizinhos direto do código' },
    { c: 'var(--apoio)', s: 'não feito', a: 'Ligar e desligar por flag', b: 'Planejado para uma fatia futura' },
    { c: 'var(--apoio)', s: 'não feito', a: 'Mini app de parceiro', b: 'Era opcional' }
  ],
  rules: [
    { a: 'Features isoladas', b: 'Nenhuma implementação depende de outra. O CI procura citações proibidas no código' },
    { a: 'Código comum puro', b: 'O CI recusa imports de Java e Android no código compartilhado' },
    { a: 'Avisos são erros', b: 'ktlint, detekt e compilação sem avisos' },
    { a: 'Telas comparadas a imagens', b: 'O CI compara cada preview com a sua referência' }
  ]
};
