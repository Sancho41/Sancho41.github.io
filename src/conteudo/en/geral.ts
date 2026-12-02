import type pt from '../pt/geral';

const geral: typeof pt = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  pular: 'Skip to content',
  outroIdioma: { sigla: 'PT', nome: 'Português', lang: 'pt-BR' },
  principal: 'Main',
  menu: 'Menu',
  contato: 'Contact',
  secoes: [
    ['historia', 'Background'],
    ['entregas', 'Work'],
    ['ia', 'Everyday AI'],
  ],
  projetos: 'Research projects',
  projetosMenu: 'research projects',
  abas: {
    jornada: ['Experiment', 'The app', 'Product and design'],
    htmas: ['Experiment', 'The app', 'Architecture'],
  },
  aviso: {
    rotulo: 'Privacy notice',
    texto: 'May I use cookies and record your navigation, never what you type, to improve this site? If you decline, I only measure anonymously.',
    saibaMais: 'How I handle data',
    recusar: 'Decline',
    aceitar: 'Accept',
    estados: { aceito: 'accepted', recusado: 'declined', semResposta: 'not answered yet' },
  },
};

export default geral;
