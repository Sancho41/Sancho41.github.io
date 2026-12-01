// Conteúdo do currículo. Depois de editar, rode: npm run pdf
const jobs = [
  { role: 'Analista de Programação Pleno', company: 'Sicoob', period: 'jun 2022 – hoje', bullets: [
    'Desenvolvimento do zero, em Flutter, do módulo do Coopcerto no super app do Sicoob',
    'Arquitetura multimódulo do Coopcerto em Kotlin e Jetpack Compose, com ganhos de organização e tempo de build',
    'Camada de observabilidade sobre o Firebase Crashlytics: redução estimada de ~40% no tempo de resolução de falhas críticas',
    'Biblioteca de design system do Coopcerto',
    'Diagnóstico e correção de falhas específicas de dispositivo, como invalidação de biometria em aparelhos Xiaomi'
  ] },
  { role: 'Desenvolvedor Android Júnior', company: 'Sicoob', period: 'mar 2021 – jun 2022', bullets: [
    'Transição do backend Java e Spring Boot para o Android; manutenção do app e participação nas decisões de arquitetura mobile'
  ] },
  { role: 'Desenvolvedor Java Júnior', company: 'Stefanini', period: 'nov 2020 – fev 2021', bullets: [
    'Aplicações web em Java e Angular; biblioteca interna de componentes Angular'
  ] },
  { role: 'Desenvolvedor Full Stack', company: 'ReVirtua', period: 'jul – nov 2020', bullets: [] },
  { role: 'Estágio em PHP e JavaScript', company: 'Fundação Banco do Brasil', period: 'out 2019 – mar 2020', bullets: [
    'Sistemas de projetos sociais em Laravel e Vue.js; script de sincronização entre duas bases'
  ] },
  { role: 'Estágios em suporte técnico', company: 'IESB e Gs.Data', period: '2018 – 2019', bullets: [
    'Script shell que automatizou a instalação de softwares nos laboratórios'
  ] }
];
export default {
  jobs: jobs.map((j) => ({ ...j, hasBullets: j.bullets.length > 0 })),
  skills: [
    { title: 'Mobile', items: 'Kotlin, Jetpack Compose, Flutter, Dart, Kotlin Multiplatform, Java, XML' },
    { title: 'Arquitetura', items: 'Multimódulo, MVVM, Clean Architecture, design system' },
    { title: 'Qualidade', items: 'Firebase Crashlytics, observabilidade, testes de captura' },
    { title: 'Backend e web', items: 'Spring Boot, Python, PHP e Laravel, Angular, Vue.js' },
    { title: 'DevOps', items: 'GitLab CI, Jenkins, GitHub Actions, Docker, Firebase' },
    { title: 'IA', items: 'Claude Code, agentes, MCP, skills, hooks, GitHub Copilot' }
  ]
};
