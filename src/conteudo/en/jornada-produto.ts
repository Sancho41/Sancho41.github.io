import type pt from '../pt/jornada-produto';
import jornada from './jornada';

const jornadaProduto: typeof pt = {
  titulo: 'Jornada Justa, product and design · Gabriel Sancho',
  descricao: 'How the product and design of Jornada Justa were defined.',
  abertura: {
    titulo: 'Where autonomy was not enough',
    resumo: 'I also left the AI in charge of the research to find the product and of creating the interface. These were the weakest parts: the research was shallow, and the app doesn’t make clear what each thing on screen is.',
  },
  pesquisa: {
    rotulo: '01-ideacao.md · 02-tendencias.md',
    titulo: 'How the AI arrived at the product',
    introducao: 'The two documents that led to the idea are from the same day, November 19.',
    etapas: [
      { numero: '01', titulo: '15 ideas', texto: 'Generated from three perspectives: product, design and engineering' },
      { numero: '02', titulo: '3 analyzed', texto: 'Work schedules, timer and time tracking. All three were saturated in the global market' },
      { numero: '03', titulo: 'About 60 apps', texto: 'Play Store pages read in the browser: downloads, rating and last update' },
      { numero: '04', titulo: '8 topics', texto: 'Trends cross-checked with the store. The end of the 6x1 schedule (six days on, one off) was chosen' },
    ],
  },
  lacunas: {
    rotulo: 'research assessment',
    titulo: 'Why I found the research weak',
    introducao: 'It found a gap in the store, but didn’t show there was a problem to solve for anyone.',
    itens: [
      { titulo: 'No users heard', texto: 'The product document admits there is no usage data, user testing or testimonials' },
      { titulo: 'A single lens', texto: 'Competition was measured only through the Play Store, with downloads in ranges and no search volume' },
      { titulo: 'Assumed demand', texto: 'The lack of a local leader was read as an opportunity, without testing whether people wanted the app' },
      { titulo: 'Inferred context', texto: 'The worker’s usage situation is marked as an inference in the document itself' },
    ],
    citacao: '“This worked and can be repeated as is.”',
    autor: 'The AI as PO, in the retrospective, about the discovery stage. My assessment was the opposite.',
  },
  interface: {
    rotulo: 'design/redesign/diagnostico.md',
    titulo: 'The interface improved, but didn’t become clear',
    introducao: 'After the first version, I asked for a redesign. It fixed the most visible problems. Understanding each element was still hard.',
    antes: { rotulo: 'Nov 22 · before', texto: 'No weekly hours', alt: 'First version of the calendar, in dark mode, without the weekly hours' },
    depois: { rotulo: 'Nov 24 · after', texto: 'The answer moved to the top', alt: 'Calendar after the redesign, with 40 of 44 hours at the top' },
    primeiraVersao: {
      titulo: 'What the first version lacked',
      nota: 'From the design review done by an agent on November 22, which gave the screens an average of 27 out of 40, and the calendar 24.',
      itens: [
        { titulo: 'Missing the main answer', texto: 'The calendar didn’t show whether the week’s hours fit within the law, which was the app’s promise' },
        { titulo: 'Similar states', texto: 'In dark mode, work and days off had a contrast of 1.19:1 between them' },
        { titulo: 'Hard-to-read labels', texto: '10 sp, abbreviated text, such as “Trab.” (work), in the most important information' },
        { titulo: 'No wide screen', texto: 'A single column, although the product also promised the web' },
      ],
    },
    poucoClaro: {
      titulo: 'What remained unclear',
      itens: [
        { titulo: '“Transition week” and “no verdict”', texto: 'Rule terms instead of a direct answer for the worker' },
        { titulo: 'The bar with 40, 42 and 44', texto: 'Three nearly overlapping marks, with numbers that run together and are hard to read' },
        { titulo: '“First workday of the cycle”', texto: 'Asks people to think of their schedule as a cycle, not as their routine' },
        { titulo: 'Calendar symbols', texto: 'Sun, dashed outline and moon depend on a legend that sits below the fold' },
      ],
    },
  },
  aprendizados: {
    rotulo: 'what this showed',
    titulo: 'What I take from this part',
    introducao: 'The AI delivered an app that works. Deciding whether it was the right app, and whether people could understand it, remained human work.',
    itens: [
      { titulo: 'Building is not discovering', texto: 'With autonomy, the AI moved fast on code. In product discovery, it stayed on the surface' },
      { titulo: 'The AI didn’t weigh the limits', texto: 'It recorded the limitations of the research and still recommended repeating it as is' },
      { titulo: 'Clarity needs people', texto: 'Checklists caught contrast and font size. None showed whether the screen was understood' },
    ],
  },
  proximo: jornada.proximo,
};

export default jornadaProduto;
