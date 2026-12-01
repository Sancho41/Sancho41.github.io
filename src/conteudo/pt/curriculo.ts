// Conteúdo do currículo. Depois de editar, rode: npm run pdf
export default {
  titulo: 'Currículo · Gabriel Sancho',
  descricao: 'Currículo de Gabriel Sancho, desenvolvedor mobile.',
  acoes: { rotulo: 'Currículo', voltar: 'Voltar ao site', baixar: 'Baixar PDF', pdf: '/curriculo.pdf' },
  cargo: 'Desenvolvedor mobile · Kotlin, Jetpack Compose e Flutter',
  perfil: 'Desenvolvedor mobile com mais de 5 anos no Sicoob, atuando no Coopcerto, app de benefícios com mais de 300 mil usuários. Experiência em arquitetura multimódulo com Kotlin e Jetpack Compose, design system e observabilidade em produção; atualmente, desenvolve o app em Flutter como módulo de um super app. Conduz pesquisa independente sobre o uso eficiente de IA no desenvolvimento.',
  secoes: { experiencia: 'Experiência', habilidades: 'Habilidades', pesquisa: 'Pesquisa em IA', formacao: 'Formação', idiomas: 'Idiomas' },
  empregos: [
    {
      cargo: 'Analista de Programação Pleno',
      empresa: 'Sicoob',
      periodo: 'jun 2022 – hoje',
      realizacoes: [
        'Desenvolvimento do zero, em Flutter, do módulo do Coopcerto no super app do Sicoob',
        'Arquitetura multimódulo do Coopcerto em Kotlin e Jetpack Compose, com ganhos de organização e tempo de build',
        'Camada de observabilidade sobre o Firebase Crashlytics: redução estimada de ~40% no tempo de resolução de falhas críticas',
        'Biblioteca de design system do Coopcerto',
        'Diagnóstico e correção de falhas específicas de dispositivo, como invalidação de biometria em aparelhos Xiaomi',
      ] as string[],
    },
    {
      cargo: 'Desenvolvedor Android Júnior',
      empresa: 'Sicoob',
      periodo: 'mar 2021 – jun 2022',
      realizacoes: [
        'Transição do backend Java e Spring Boot para o Android; manutenção do app e participação nas decisões de arquitetura mobile',
      ] as string[],
    },
    {
      cargo: 'Desenvolvedor Java Júnior',
      empresa: 'Stefanini',
      periodo: 'nov 2020 – fev 2021',
      realizacoes: [
        'Aplicações web em Java e Angular; biblioteca interna de componentes Angular',
      ] as string[],
    },
    {
      cargo: 'Desenvolvedor Full Stack',
      empresa: 'ReVirtua',
      periodo: 'jul – nov 2020',
      realizacoes: [] as string[],
    },
    {
      cargo: 'Estágio em PHP e JavaScript',
      empresa: 'Fundação Banco do Brasil',
      periodo: 'out 2019 – mar 2020',
      realizacoes: [
        'Sistemas de projetos sociais em Laravel e Vue.js; script de sincronização entre duas bases',
      ] as string[],
    },
    {
      cargo: 'Estágios em suporte técnico',
      empresa: 'IESB e Gs.Data',
      periodo: '2018 – 2019',
      realizacoes: [
        'Script shell que automatizou a instalação de softwares nos laboratórios',
      ] as string[],
    },
  ],
  habilidades: [
    { titulo: 'Mobile', texto: 'Kotlin, Jetpack Compose, Flutter, Dart, Kotlin Multiplatform, Java, XML' },
    { titulo: 'Arquitetura', texto: 'Multimódulo, MVVM, Clean Architecture, design system' },
    { titulo: 'Qualidade', texto: 'Firebase Crashlytics, observabilidade, testes de captura' },
    { titulo: 'Backend e web', texto: 'Spring Boot, Python, PHP e Laravel, Angular, Vue.js' },
    { titulo: 'DevOps', texto: 'GitLab CI, Jenkins, GitHub Actions, Docker, Firebase' },
    { titulo: 'IA', texto: 'Claude Code, agentes, MCP, skills, hooks, GitHub Copilot' },
  ],
  pesquisas: [
    { titulo: 'Jornada Justa · 2026', texto: 'App Android e web construído por 9 agentes especializados: 213 issues e 168 PRs em 6 dias' },
    { titulo: 'HTMAS · 2026', texto: 'Arquitetura multimódulo de super app para Android e web em KMP' },
  ],
  curso: 'Ciência da Computação',
  idiomas: 'Português nativo · Inglês fluente (B2/C1)',
  rodape: { casos: 'Estudos de caso completos em gabrielsancho.dev', data: 'nov/2026' },
};
