// Jornada Justa, página do app.
import jornada from './jornada';

export default {
  titulo: 'Jornada Justa, o app · Gabriel Sancho',
  descricao: 'As telas, a arquitetura e as funções do app Jornada Justa, para Android e web.',
  abertura: {
    titulo: 'Jornada Justa',
    resumo: 'App Android e web para acompanhar a escala de trabalho na transição da jornada 6x1 para a 5x2.',
  },
  telas: {
    rotulo: 'feature/ · capturas reais do app',
    titulo: 'As telas',
    introducao: 'O trabalhador monta a escala, vê os dias no calendário e confere se as horas da semana cabem no limite da lei naquela data.',
    escolher: { rotulo: '01 · Escolher', texto: 'Seis escalas prontas ou um ciclo próprio', alt: 'Tela Qual é a sua escala, com 6x1, 5x2, 6x2, 4x2, 12x36, 24x48 e Personalizada' },
    ajustar: { rotulo: '02 · Ajustar', texto: 'Horário e intervalo recalculam tudo', alt: 'Tela Minha escala, com 5x2, entrada 08:00, saída 17:00 e 40 horas por semana' },
    trocar: { rotulo: '03 · Trocar dia', texto: 'Um toque troca trabalho por folga', alt: 'Calendário no modo de troca de dias, com a semana em 40 de 44 horas' },
    conferir: { rotulo: '04 · Conferir', texto: 'Na transição, mostra os dois limites', alt: 'Tela Horas da semana na transição de 14 a 20 de dezembro, com limites de 44 e 42 horas' },
    entender: { rotulo: '05 · Entender', texto: 'A mudança da lei, com contagem', alt: 'Tela O que muda, com contagem de 22 e 387 dias para os novos limites' },
    web: { rotulo: 'Web · Wasm', texto: 'Em tela larga, dois painéis lado a lado', alt: 'Versão web em tela larga, com o calendário e Minha escala lado a lado' },
    widgets: { rotulo: 'Widgets · Glance', texto: 'Hoje e a semana na tela inicial', alt: 'Widgets na tela inicial: um com o dia de hoje, outro com cinco dias e o total de 40 horas' },
  },
  funcoes: {
    titulo: 'O que o app faz',
    itens: [
      { titulo: 'Calendário da escala', texto: 'Dias de trabalho, folga e turno noturno, mês a mês' },
      { titulo: 'Horas contra a lei', texto: 'Compara a semana com 44, 42 ou 40 horas, conforme a data' },
      { titulo: 'Troca de dias', texto: 'Troca trabalho por folga e recalcula a semana, com desfazer' },
      { titulo: 'Escalas prontas e próprias', texto: '6x1, 5x2, 6x2, 4x2, 12x36, 24x48 ou um ciclo de 1 a 28 dias' },
      { titulo: 'Simulador 6x1 → 5x2', texto: 'Mostra a diferença de horas e folgas entre a escala atual e a 5x2' },
      { titulo: 'O que muda', texto: 'Resumo da emenda com contagem regressiva para cada limite' },
      { titulo: 'Widgets', texto: 'Dois tamanhos: hoje, ou cinco dias com o total da semana' },
      { titulo: 'Offline e sem cadastro', texto: 'Tudo funciona no aparelho; a conta Google é opcional' },
      { titulo: 'Cópia na nuvem', texto: 'No Android. Se a conta já tem escala, o usuário escolhe qual fica' },
      { titulo: 'Anúncios e compra', texto: 'AdMob com anúncios de teste e compra simulada; a cobrança real não foi feita' },
    ],
  },
  arquitetura: {
    rotulo: 'settings.gradle.kts · 5 módulos',
    titulo: 'Como ficou a arquitetura',
    introducao: 'Regras e estado ficam em Kotlin puro, compartilhados entre Android e web. As telas dependem das regras, nunca o contrário, e 29 testes de arquitetura barram no CI o código que quebra essas fronteiras.',
  },
  proximo: jornada.proximo,
};
