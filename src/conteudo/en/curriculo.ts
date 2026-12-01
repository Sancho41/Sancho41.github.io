import type pt from '../pt/curriculo';

const curriculo: typeof pt = {
  titulo: 'Résumé · Gabriel Sancho',
  descricao: 'Résumé of Gabriel Sancho, mobile developer.',
  acoes: { rotulo: 'Résumé', voltar: 'Back to the site', baixar: 'Download PDF', pdf: '/curriculo-en.pdf' },
  cargo: 'Mobile developer · Kotlin, Jetpack Compose and Flutter',
  perfil: 'Mobile developer with over 5 years at Sicoob, working on Coopcerto, a benefits app with more than 300,000 users. Experienced in multi-module architecture with Kotlin and Jetpack Compose, design systems and production observability; currently building the app in Flutter as a module of a super app. Conducts independent research on the efficient use of AI in software development.',
  secoes: { experiencia: 'Experience', habilidades: 'Skills', pesquisa: 'AI research', formacao: 'Education', idiomas: 'Languages' },
  empregos: [
    {
      cargo: 'Mid-level Programming Analyst',
      empresa: 'Sicoob',
      periodo: 'Jun 2022 – present',
      realizacoes: [
        'Building, from scratch in Flutter, the Coopcerto module of the Sicoob super app',
        'Multi-module architecture for Coopcerto in Kotlin and Jetpack Compose, improving code organization and build time',
        'Observability layer on top of Firebase Crashlytics: estimated ~40% reduction in the time to resolve critical failures',
        'Coopcerto design system library',
        'Diagnosis and fixing of device-specific failures, such as biometrics being invalidated on Xiaomi devices',
      ],
    },
    {
      cargo: 'Junior Android Developer',
      empresa: 'Sicoob',
      periodo: 'Mar 2021 – Jun 2022',
      realizacoes: ['Moved from Java and Spring Boot backend to Android; maintained the app and took part in mobile architecture decisions'],
    },
    {
      cargo: 'Junior Java Developer',
      empresa: 'Stefanini',
      periodo: 'Nov 2020 – Feb 2021',
      realizacoes: ['Web applications in Java and Angular; internal Angular component library'],
    },
    { cargo: 'Full Stack Developer', empresa: 'ReVirtua', periodo: 'Jul – Nov 2020', realizacoes: [] },
    {
      cargo: 'PHP and JavaScript Intern',
      empresa: 'Fundação Banco do Brasil',
      periodo: 'Oct 2019 – Mar 2020',
      realizacoes: ['Systems for social projects in Laravel and Vue.js; synchronization script between two databases'],
    },
    {
      cargo: 'Technical Support Intern',
      empresa: 'IESB and Gs.Data',
      periodo: '2018 – 2019',
      realizacoes: ['Shell script that automated software installation in the computer labs'],
    },
  ],
  habilidades: [
    { titulo: 'Mobile', texto: 'Kotlin, Jetpack Compose, Flutter, Dart, Kotlin Multiplatform, Java, XML' },
    { titulo: 'Architecture', texto: 'Multi-module, MVVM, Clean Architecture, design systems' },
    { titulo: 'Quality', texto: 'Firebase Crashlytics, observability, screenshot testing' },
    { titulo: 'Backend and web', texto: 'Spring Boot, Python, PHP and Laravel, Angular, Vue.js' },
    { titulo: 'DevOps', texto: 'GitLab CI, Jenkins, GitHub Actions, Docker, Firebase' },
    { titulo: 'AI', texto: 'Claude Code, agents, MCP, skills, hooks, GitHub Copilot' },
  ],
  pesquisas: [
    { titulo: 'Jornada Justa · 2026', texto: 'Android and web app built by 9 specialized agents: 213 issues and 168 PRs in 6 days' },
    { titulo: 'HTMAS · 2026', texto: 'Multi-module super app architecture for Android and web in KMP' },
  ],
  curso: 'Computer Science',
  idiomas: 'Native Portuguese · Fluent English (B2/C1)',
  rodape: { casos: 'Full case studies at gabrielsancho.dev', data: 'Nov 2026' },
};

export default curriculo;
