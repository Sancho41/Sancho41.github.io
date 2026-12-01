// Conteúdo da página. Os textos das listas são editados aqui.
const accent = 'var(--menta)';
const K = 'var(--apoio)', S = 'var(--literal)', T = 'var(--texto)', M = 'var(--discreto)';
const L = (a, c1, b, c2, c, c3) => ({ a: a || '', b: b || '', c: c || '', c1: c1 || T, c2: c2 || T, c3: c3 || T });
const lines = [
  L('// um pouco sobre mim', M),
  L('object ', K, 'Gabriel {', T),
  L('  val ', K, 'oficio = ', T, '"desenvolvedor mobile"', S),
  L('  val ', K, 'hoje = ', T, '"Flutter em um super app bancário"', S),
  L('  val ', K, 'foco = listOf(', T),
  L('    ', T, '"arquitetura", "bibliotecas", "observabilidade"', S),
  L('  )', T),
  L('  val ', K, 'setor = ', T, '"financeiro"', S),
  L('  val ', K, 'pesquisa = ', T, '"eficiência com IA"', S),
  L('}', T),
  L(''),
  L('@Preview', K),
  L('@Composable ', K, 'fun ', K, 'PerfilScreen() =', T),
  L('  Perfil(Gabriel)', T),
  L('')
];
const muted = 'var(--discreto)';
export default {
  accent,
  code: lines.map((l, i) => ({ ...l, n: i + 1 })),
  mini: [
    { when: 'em casa', what: 'O primeiro PC', dot: 'var(--apoio)' },
    { when: 'curso técnico', what: 'Portugol, HTML e PHP', dot: 'var(--apoio)' },
    { when: '2021', what: 'Backend Java', dot: 'var(--apoio)' },
    { when: 'logo depois', what: 'O primeiro projeto Android', dot: 'var(--apoio)' },
    { when: 'hoje', what: 'Flutter no super app', dot: '#0a5c3d' }
  ],
  story: [
    { hash: '0000001', hashColor: muted, when: 'em casa', title: 'Primeiro contato', text: 'O primeiro computador em casa despertou o interesse por tecnologia.' },
    { hash: 'a17c3e0', hashColor: muted, when: 'curso técnico', title: 'Formação técnica', text: 'No curso técnico de informática, os primeiros passos com lógica de programação, HTML e PHP.' },
    { hash: '5e2b9d4', hashColor: muted, when: '2018 – 2021', title: 'Início de carreira', text: 'Suporte técnico, desenvolvimento web com Laravel e Vue.js em uma fundação social e Java com Angular em uma consultoria de TI, em paralelo à graduação em Ciência da Computação.' },
    { hash: '9c40f7a', hashColor: muted, when: '2021', title: 'Transição para o mobile', text: 'Contratado em uma instituição financeira como desenvolvedor backend Java, assumi a manutenção de um projeto Android e passei a me dedicar ao desenvolvimento mobile.' },
    { hash: 'd31a8b2', hashColor: muted, when: '2022 – hoje', title: 'Analista de Programação Pleno', text: 'Atuação em arquitetura, design system e observabilidade em um app de benefícios.' },
    { hash: 'f08e6c1', hashColor: accent, when: 'agora', title: 'Flutter no super app', text: 'Desenvolvimento do zero do módulo de benefícios em um super app bancário.' }
  ].reverse(),
  ways: [
    { tag: 'ecossistema', title: 'Visão de ecossistema', text: 'Atuo além das telas: arquitetura, bibliotecas e a base técnica que sustenta o app.' },
    { tag: 'entrega', title: 'Velocidade com qualidade', text: 'Diagnóstico rápido de problemas em produção e entregas ágeis, sem abrir mão da qualidade do código.' },
    { tag: 'complexidade', title: 'Problemas difíceis de reproduzir', text: 'Experiência com falhas que só ocorrem em dispositivos específicos e não aparecem no ambiente de desenvolvimento.' }
  ],
  cases: [
    { title: 'Arquitetura modular do app', tag: 'arquitetura · Kotlin · Compose', context: 'O app foi concebido para ser integrado a um super app bancário, à época nativo, sem necessidade de reescrita.', did: 'Arquitetura multimódulo em Kotlin e Jetpack Compose desde a concepção do projeto.', result: 'Código mais organizado e builds mais rápidos. A arquitetura seguiu trazendo ganhos mesmo após o super app mudar de tecnologia.' },
    { title: 'Observabilidade de erros em produção', tag: 'observabilidade · Firebase Crashlytics', context: 'Falhas ocorriam nos dispositivos dos usuários sem visibilidade da causa, num projeto ainda sem cobertura ampla de testes automatizados.', did: 'Desenvolvi uma camada de abstração sobre o Firebase Crashlytics que permite rastrear qualquer erro do app.', result: 'Redução estimada de ~40% no tempo de resolução de falhas críticas: a stacktrace exata substituiu a reprodução manual do estado da conta do usuário.' },
    { title: 'Falhas específicas de dispositivo', tag: 'Android · fragmentação', context: 'A fragmentação do Android gera erros que não se reproduzem no ambiente de desenvolvimento.', did: 'Investigação e correção de casos como falhas de navegação após atualizações de sistema e invalidação de biometria em aparelhos de um fabricante específico.', result: 'Estabilidade restabelecida para os usuários afetados, em problemas de diagnóstico difícil.' },
    { title: 'Design system do app', tag: 'biblioteca · Compose', context: 'Padronizar a interface do app e acelerar a construção de telas.', did: 'Criei a biblioteca de design system, com os componentes de interface do app.', result: 'Consistência visual e reaproveitamento de componentes nas telas do app.' }
  ],
  flutter: [
    { mark: '=', color: 'var(--apoio)', text: 'Transposição direta de padrões e arquitetura do Kotlin para o Dart' },
    { mark: '≠', color: 'var(--texto)', text: 'Adaptação à gestão de estado e à verbosidade do Flutter' },
    { mark: '≠', color: 'var(--texto)', text: 'App host dedicado para desenvolver o módulo de forma isolada' },
    { mark: '≠', color: 'var(--texto)', text: 'Escolha criteriosa de dependências, já que o módulo integra um app maior' }
  ],
  learned: [
    'Com orçamento ilimitado de tokens, agentes já constroem praticamente qualquer coisa. O desafio real é eficiência',
    'Em bases de código existentes, a IA rende mais como copiloto e ferramenta de pesquisa do que com delegação total'
  ],
  habits: [
    { n: '01', title: 'Documentação como contexto', text: 'menos tentativa e erro do agente' },
    { n: '02', title: 'Sessões curtas e focadas', text: 'menos contexto, menor custo' },
    { n: '03', title: 'Skills', text: 'instruções reaproveitáveis para tarefas recorrentes' },
    { n: '04', title: 'Scripts determinísticos', text: 'a IA não gera o que um script resolve' }
  ],
  side: [
    { title: 'Jornada Justa', text: 'App Android e web construído por um time de 9 agentes especializados em 6 dias: 213 issues e 168 PRs', href: '/jornada-justa/' },
    { title: 'HTMAS', text: 'Arquitetura multimódulo de super app para Android e web, construída por um time de agentes', href: '/htmas/' }
  ],
  jobs: [
    { period: '2022 – hoje', role: 'Analista de Programação Pleno', company: 'Instituição financeira' },
    { period: '2021 – 2022', role: 'Desenvolvedor Android Júnior', company: 'Instituição financeira' },
    { period: '2020 – 2021', role: 'Desenvolvedor Java Júnior', company: 'Consultoria de TI' },
    { period: '2020', role: 'Desenvolvedor Full Stack', company: 'Contrato temporário' },
    { period: '2019 – 2020', role: 'Estágio em PHP e JavaScript', company: 'Fundação social' },
    { period: '2018 – 2019', role: 'Estágios em suporte técnico', company: 'Instituição de ensino e empresa privada' }
  ]
};
