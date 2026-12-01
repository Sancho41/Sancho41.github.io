import type pt from '../pt/htmas-arquitetura';

const htmasArquitetura: typeof pt = {
  titulo: 'HTMAS, architecture · Gabriel Sancho',
  descricao: 'How the 14 repositories and the modules of HTMAS connect.',
  abertura: {
    rotulo: '14 repositories · 59.6k lines of Kotlin',
    titulo: 'Architecture',
    resumo: 'Each feature has its own repository, contract and app. The shell assembles everything without any feature knowing another’s implementation.',
  },
  modulos: {
    rotulo: 'build.gradle.kts',
    titulo: 'How the modules connect',
    introducao: 'Drawn from the code on main, on Nov 29.',
  },
  provas: {
    rotulo: 'README.md · what the demo has to prove',
    titulo: 'The seven proofs',
    introducao: 'Three are in the code, two are partial and two were not done.',
    itens: [
      { provada: true, estado: 'in code', titulo: 'A single design system', texto: 'Covers Android and web, with a test that compares the tokens to the code' },
      { provada: true, estado: 'in code', titulo: 'A sandbox app per feature', texto: 'All nine features have a sandbox on Android and web' },
      { provada: true, estado: 'in code', titulo: 'Navigation only through the contract', texto: 'Home opens six features through their :api. The original example, from the statement to the Pix receipt, was still pending' },
      { provada: false, estado: 'partial', titulo: 'The shell discovers features through contracts', texto: 'Discovery exists and is tested, but the composition module lists the implementations by hand' },
      { provada: false, estado: 'partial', titulo: 'Independent versioning per module', texto: 'Each repository publishes its own version. The shell still compiles its neighbors straight from source' },
      { provada: false, estado: 'not done', titulo: 'Turning features on and off by flag', texto: 'Planned for a future slice' },
      { provada: false, estado: 'not done', titulo: 'Partner mini app', texto: 'It was optional' },
    ],
  },
  regras: {
    rotulo: '.github/workflows',
    titulo: 'What protects the architecture',
    introducao: 'The rules run in CI and don’t depend on anyone remembering them.',
    itens: [
      { titulo: 'Isolated features', texto: 'No implementation depends on another. CI looks for forbidden references in the code' },
      { titulo: 'Pure common code', texto: 'CI rejects Java and Android imports in shared code' },
      { titulo: 'Warnings are errors', texto: 'ktlint, detekt and a build with no warnings' },
      { titulo: 'Screens compared to images', texto: 'CI compares each preview with its reference' },
    ],
  },
};

export default htmasArquitetura;
