import type pt from '../pt/about';

const about: typeof pt = {
  titulo: 'Gabriel Sancho · Mobile developer',
  descricao: 'Mobile architecture and development in Kotlin and Flutter, with over 5 years in the financial sector.',

  apresentacao: {
    saudacao: "Hi, I'm Gabriel",
    titulo: 'Mobile architecture and development in Kotlin and Flutter',
    texto: 'With over 5 years in the financial sector, I work on a benefits app with more than 300,000 users, from architecture to production: modularization, design system, observability and, now, rebuilding the app in Flutter as a module of a super app.',
    verEntregas: 'See my work',
  },

  editor: {
    rotulo: 'Editor showing the file Gabriel.kt and a preview of the profile screen it generates',
    arquivo: 'Gabriel.kt',
    outroArquivo: 'Story.kt',
    modo: 'Split · Preview',
    rotuloCodigo: 'Gabriel.kt source code',
    codigo: [
      '// a little about me',
      'object Gabriel {',
      '  val craft = "mobile developer"',
      '  val now = "Flutter in a banking super app"',
      '  val focus = listOf(',
      '    "architecture", "libraries", "observability"',
      '  )',
      '  val sector = "finance"',
      '  val research = "AI efficiency"',
      '}',
      '',
      '@Preview',
      '@Composable fun ProfileScreen() =',
      '  Profile(Gabriel)',
      '',
    ],
  },

  perfil: {
    legenda: '@Preview · ProfileScreen',
    rotulo: 'Preview of a profile screen showing the fields of the Gabriel object: craft, now, focus, sector and research',
    nome: 'Gabriel',
    cargo: 'Mobile developer',
    hoje: { rotulo: 'Now', texto: 'Flutter in a banking super app' },
    foco: { rotulo: 'Focus', etiquetas: ['Architecture', 'Libraries', 'Observability'] },
    setor: { rotulo: 'Sector', texto: 'Finance' },
    pesquisa: { rotulo: 'Research', texto: 'AI efficiency' },
    contato: 'Get in touch',
  },

  trajetoria: {
    comando: 'git log',
    titulo: 'Background',
    introducao: 'I joined a financial institution as a Java backend developer and took over the maintenance of an Android project. Mobile became my specialty.',
    commits: [
      { hash: 'f08e6c1', periodo: 'now', titulo: 'Flutter in the super app', texto: 'Building the benefits module of a banking super app from scratch.' },
      { hash: 'd31a8b2', periodo: '2022 – present', titulo: 'Mid-level Programming Analyst', texto: 'Working on architecture, design system and observability in a benefits app.' },
      { hash: '9c40f7a', periodo: '2021', titulo: 'Move to mobile', texto: 'Hired by a financial institution as a Java backend developer, I took over the maintenance of an Android project and turned to mobile development.' },
      { hash: '5e2b9d4', periodo: '2018 – 2021', titulo: 'Early career', texto: 'Technical support, web development with Laravel and Vue.js at a social foundation, and Java with Angular at an IT consultancy, alongside a degree in Computer Science.' },
      { hash: 'a17c3e0', periodo: 'technical course', titulo: 'Technical education', texto: 'First steps with programming logic, HTML and PHP in a technical course in computing.' },
      { hash: '0000001', periodo: 'at home', titulo: 'First contact', texto: 'The first computer at home sparked my interest in technology.' },
    ],
  },

  atuacao: {
    comando: 'cat HOW_I_WORK.md',
    titulo: 'How I work',
    cartoes: [
      { etiqueta: 'ecosystem', titulo: 'Ecosystem view', texto: 'I work beyond the screens: architecture, libraries and the technical foundation the app stands on.' },
      { etiqueta: 'delivery', titulo: 'Speed with quality', texto: 'Quick diagnosis of production issues and fast delivery, without compromising code quality.' },
      { etiqueta: 'complexity', titulo: 'Hard-to-reproduce problems', texto: 'Experience with failures that only occur on specific devices and never show up in the development environment.' },
    ],
  },

  entregas: {
    comando: 'git log --merges · 2021 – present',
    titulo: 'Selected work',
    introducao: 'Projects in a benefits app with more than 300,000 users, each presented with its context, solution and impact.',
    contexto: 'context',
    solucao: 'solution',
    impacto: 'impact',
    itens: [
      {
        titulo: 'Modular app architecture',
        etiqueta: 'architecture · Kotlin · Compose',
        contexto: 'The app was designed to be integrated into a banking super app, native at the time, without a rewrite.',
        solucao: 'Multi-module architecture in Kotlin and Jetpack Compose from the start of the project.',
        impacto: 'Better organized code and faster builds. The architecture kept paying off even after the super app moved to another technology.',
      },
      {
        titulo: 'Production error observability',
        etiqueta: 'observability · Firebase Crashlytics',
        contexto: "Failures happened on users' devices with no visibility into the cause, in a project that did not yet have broad automated test coverage.",
        solucao: 'I developed an abstraction layer on top of Firebase Crashlytics that makes any error in the app traceable.',
        impacto: "An estimated ~40% reduction in the time to resolve critical failures: the exact stack trace replaced manually reproducing the state of the user's account.",
      },
      {
        titulo: 'Device-specific failures',
        etiqueta: 'Android · fragmentation',
        contexto: 'Android fragmentation causes errors that cannot be reproduced in the development environment.',
        solucao: "Investigated and fixed cases such as navigation failures after system updates and biometrics being invalidated on one manufacturer's devices.",
        impacto: 'Stability restored for the affected users, in problems that were hard to diagnose.',
      },
      {
        titulo: 'App design system',
        etiqueta: 'library · Compose',
        contexto: "Standardize the app's interface and speed up screen development.",
        solucao: "I created the design system library, with the app's UI components.",
        impacto: "Visual consistency and component reuse across the app's screens.",
      },
    ],
  },

  flutter: {
    etiqueta: 'in progress · Flutter',
    titulo: 'Benefits module in a banking super app',
    texto: 'Building from scratch, in Flutter, the module that will bring every feature of the benefits app into the super app. Once the migration is complete, new benefits features will be added to the module.',
    comparacao: 'From the native stack to Flutter',
    itens: [
      { igual: true, texto: 'Patterns and architecture carried over directly from Kotlin to Dart' },
      { igual: false, texto: "Adapting to Flutter's state management and verbosity" },
      { igual: false, texto: 'Dedicated host app to develop the module in isolation' },
      { igual: false, texto: 'Careful choice of dependencies, since the module is part of a larger app' },
    ],
  },

  ia: {
    rotulo: 'independent research',
    titulo: 'AI applied to development',
    introducao: 'I research how to integrate AI into the development workflow efficiently, balancing code quality and token cost.',
    aprendizados: [
      'With an unlimited token budget, agents can already build practically anything. The real challenge is efficiency',
      'In existing codebases, AI pays off more as a copilot and research tool than with full delegation',
    ],
    arquivo: 'token-efficiency.md',
    habitos: [
      { titulo: 'Documentation as context', texto: 'less trial and error by the agent' },
      { titulo: 'Short, focused sessions', texto: 'less context, lower cost' },
      { titulo: 'Skills', texto: 'reusable instructions for recurring tasks' },
      { titulo: 'Deterministic scripts', texto: "AI doesn't generate what a script can solve" },
    ],
    pesquisas: 'research projects',
    relatorio: 'Report',
    jornada: { titulo: 'Jornada Justa', texto: 'Android and web app built by a team of 9 specialized agents in 6 days: 213 issues and 168 PRs' },
    htmas: { titulo: 'HTMAS', texto: 'Multi-module super app architecture for Android and web, built by a team of agents' },
  },

  historico: {
    titulo: 'Work history',
    cargos: [
      { periodo: '2022 – present', cargo: 'Mid-level Programming Analyst', empresa: 'Financial institution' },
      { periodo: '2021 – 2022', cargo: 'Junior Android Developer', empresa: 'Financial institution' },
      { periodo: '2020 – 2021', cargo: 'Junior Java Developer', empresa: 'IT consultancy' },
      { periodo: '2020', cargo: 'Full Stack Developer', empresa: 'Temporary contract' },
      { periodo: '2019 – 2020', cargo: 'PHP and JavaScript Intern', empresa: 'Social foundation' },
      { periodo: '2018 – 2019', cargo: 'Technical Support Internships', empresa: 'Educational institution and private company' },
    ],
    formacao: 'Computer Science, 2019–2023',
  },

  contato: {
    titulo: 'Get in touch',
    rodape: '© 2026 Gabriel Sancho · Brasília, Brazil',
    privacidade: 'Privacy',
  },
};

export default about;
