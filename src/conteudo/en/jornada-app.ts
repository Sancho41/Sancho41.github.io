import type pt from '../pt/jornada-app';
import jornada from './jornada';

const jornadaApp: typeof pt = {
  titulo: 'Jornada Justa, the app · Gabriel Sancho',
  descricao: 'The screens, architecture and features of the Jornada Justa app, for Android and web.',
  abertura: {
    titulo: 'Jornada Justa',
    resumo: 'Android and web app for tracking your work schedule as Brazil moves from 6x1 (six days on, one off) to 5x2 (five on, two off).',
  },
  telas: {
    rotulo: 'feature/ · real app screenshots, in Portuguese',
    titulo: 'The screens',
    introducao: 'Workers set up their schedule, see the days on the calendar and check whether the week’s hours fit within the legal limit on that date.',
    escolher: { rotulo: '01 · Choose', texto: 'Six preset schedules or a custom cycle', alt: 'Schedule selection screen (Qual é a sua escala), with 6x1, 5x2, 6x2, 4x2, 12x36, 24x48 and Custom' },
    ajustar: { rotulo: '02 · Adjust', texto: 'Work hours and break recalculate everything', alt: 'My schedule screen (Minha escala), with 5x2, start 08:00, end 17:00 and 40 hours per week' },
    trocar: { rotulo: '03 · Swap a day', texto: 'One tap swaps work for a day off', alt: 'Calendar in day swap mode, with the week at 40 of 44 hours' },
    conferir: { rotulo: '04 · Check', texto: 'Shows both limits during the transition', alt: 'Weekly hours screen (Horas da semana) in the transition of December 14 to 20, with limits of 44 and 42 hours' },
    entender: { rotulo: '05 · Understand', texto: 'The law change, with a countdown', alt: 'What changes screen (O que muda), counting down 22 and 387 days to the new limits' },
    web: { rotulo: 'Web · Wasm', texto: 'On wide screens, two panes side by side', alt: 'Web version on a wide screen, with the calendar and My schedule (Minha escala) side by side' },
    widgets: { rotulo: 'Widgets · Glance', texto: 'Today and the week on the home screen', alt: 'Home screen widgets: one with today, another with five days and the 40-hour total' },
  },
  funcoes: {
    titulo: 'What the app does',
    itens: [
      { titulo: 'Schedule calendar', texto: 'Workdays, days off and night shifts, month by month' },
      { titulo: 'Hours against the law', texto: 'Compares the week with 44, 42 or 40 hours, depending on the date' },
      { titulo: 'Day swap', texto: 'Swaps work for a day off and recalculates the week, with undo' },
      { titulo: 'Preset and custom schedules', texto: '6x1, 5x2, 6x2 and 4x2 (days on x off), 12x36 and 24x48 (hours), or a cycle of 1 to 28 days' },
      { titulo: '6x1 → 5x2 simulator', texto: 'Shows the difference in hours and days off between the current schedule and 5x2' },
      { titulo: 'What changes', texto: 'Summary of the constitutional amendment with a countdown to each limit' },
      { titulo: 'Widgets', texto: 'Two sizes: today, or five days with the week’s total' },
      { titulo: 'Offline, no sign-up', texto: 'Everything works on the device; the Google account is optional' },
      { titulo: 'Cloud copy', texto: 'On Android. If the account already has a schedule, the user chooses which one to keep' },
      { titulo: 'Ads and purchase', texto: 'AdMob with test ads and a simulated purchase; real billing was not built' },
    ],
  },
  arquitetura: {
    rotulo: 'settings.gradle.kts · 5 modules',
    titulo: 'How the architecture turned out',
    introducao: 'Rules and state live in pure Kotlin, shared between Android and web. Screens depend on the rules, never the other way around, and 29 architecture tests in CI block code that breaks these boundaries.',
  },
  proximo: jornada.proximo,
};

export default jornadaApp;
