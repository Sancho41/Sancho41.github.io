// Textos da página about.
export default {
  titulo: 'Gabriel Sancho · Desenvolvedor mobile',
  descricao: 'Arquitetura e desenvolvimento mobile em Kotlin e Flutter, há mais de 5 anos no setor financeiro.',

  apresentacao: {
    saudacao: 'Oi, me chamo Gabriel',
    titulo: 'Arquitetura e desenvolvimento mobile em Kotlin e Flutter',
    texto: 'Há mais de 5 anos no setor financeiro, atuo em um app de benefícios com mais de 300 mil usuários. Atuo da arquitetura à produção: modularização, design system, observabilidade e, agora, a reconstrução do app em Flutter como módulo de um super app.',
    verEntregas: 'Ver entregas',
  },

  editor: {
    rotulo: 'Editor com o arquivo Gabriel.kt e o preview da tela de perfil gerada por ele',
    arquivo: 'Gabriel.kt',
    outroArquivo: 'Historia.kt',
    modo: 'Split · Preview',
    rotuloCodigo: 'Código de Gabriel.kt',
    codigo: [
      '// um pouco sobre mim',
      'object Gabriel {',
      '  val oficio = "desenvolvedor mobile"',
      '  val hoje = "Flutter em um super app bancário"',
      '  val foco = listOf(',
      '    "arquitetura", "bibliotecas", "observabilidade"',
      '  )',
      '  val setor = "financeiro"',
      '  val pesquisa = "eficiência com IA"',
      '}',
      '',
      '@Preview',
      '@Composable fun PerfilScreen() =',
      '  Perfil(Gabriel)',
      '',
    ],
  },

  // Tela de celular desenhada ao lado do código.
  perfil: {
    legenda: '@Preview · PerfilScreen',
    rotulo: 'Preview de uma tela de perfil que mostra os campos do objeto Gabriel: ofício, hoje, foco, setor e pesquisa',
    nome: 'Gabriel',
    cargo: 'Desenvolvedor mobile',
    hoje: { rotulo: 'Hoje', texto: 'Flutter em um super app bancário' },
    foco: { rotulo: 'Foco', etiquetas: ['Arquitetura', 'Bibliotecas', 'Observabilidade'] },
    setor: { rotulo: 'Setor', texto: 'Financeiro' },
    pesquisa: { rotulo: 'Pesquisa', texto: 'Eficiência com IA' },
    contato: 'Entrar em contato',
  },

  trajetoria: {
    comando: 'git log',
    titulo: 'Trajetória',
    introducao: 'Comecei em uma instituição financeira como desenvolvedor backend Java e assumi a manutenção de um projeto Android. O mobile se tornou minha especialidade.',
    // Do mais recente ao mais antigo; a página destaca o primeiro.
    commits: [
      { hash: 'f08e6c1', periodo: 'agora', titulo: 'Flutter no super app', texto: 'Desenvolvimento do zero do módulo de benefícios em um super app bancário.' },
      { hash: 'd31a8b2', periodo: '2022 – hoje', titulo: 'Analista de Programação Pleno', texto: 'Atuação em arquitetura, design system e observabilidade em um app de benefícios.' },
      { hash: '9c40f7a', periodo: '2021', titulo: 'Transição para o mobile', texto: 'Contratado em uma instituição financeira como desenvolvedor backend Java, assumi a manutenção de um projeto Android e passei a me dedicar ao desenvolvimento mobile.' },
      { hash: '5e2b9d4', periodo: '2018 – 2021', titulo: 'Início de carreira', texto: 'Suporte técnico, desenvolvimento web com Laravel e Vue.js em uma fundação social e Java com Angular em uma consultoria de TI, em paralelo à graduação em Ciência da Computação.' },
      { hash: 'a17c3e0', periodo: 'curso técnico', titulo: 'Formação técnica', texto: 'No curso técnico de informática, os primeiros passos com lógica de programação, HTML e PHP.' },
      { hash: '0000001', periodo: 'em casa', titulo: 'Primeiro contato', texto: 'O primeiro computador em casa despertou o interesse por tecnologia.' },
    ],
  },

  atuacao: {
    comando: 'cat COMO_TRABALHO.md',
    titulo: 'Como atuo',
    cartoes: [
      { etiqueta: 'ecossistema', titulo: 'Visão de ecossistema', texto: 'Atuo além das telas: arquitetura, bibliotecas e a base técnica que sustenta o app.' },
      { etiqueta: 'entrega', titulo: 'Velocidade com qualidade', texto: 'Diagnóstico rápido de problemas em produção e entregas ágeis, sem abrir mão da qualidade do código.' },
      { etiqueta: 'complexidade', titulo: 'Problemas difíceis de reproduzir', texto: 'Experiência com falhas que só ocorrem em dispositivos específicos e não aparecem no ambiente de desenvolvimento.' },
    ],
  },

  entregas: {
    comando: 'git log --merges · 2021 – hoje',
    titulo: 'Principais entregas',
    introducao: 'Projetos em um app de benefícios com mais de 300 mil usuários, apresentados com contexto, solução e impacto.',
    contexto: 'contexto',
    solucao: 'solução',
    impacto: 'impacto',
    itens: [
      {
        titulo: 'Arquitetura modular do app',
        etiqueta: 'arquitetura · Kotlin · Compose',
        contexto: 'O app foi concebido para ser integrado a um super app bancário, à época nativo, sem necessidade de reescrita.',
        solucao: 'Arquitetura multimódulo em Kotlin e Jetpack Compose desde a concepção do projeto.',
        impacto: 'Código mais organizado e builds mais rápidos. A arquitetura seguiu trazendo ganhos mesmo após o super app mudar de tecnologia.',
      },
      {
        titulo: 'Observabilidade de erros em produção',
        etiqueta: 'observabilidade · Firebase Crashlytics',
        contexto: 'Falhas ocorriam nos dispositivos dos usuários sem visibilidade da causa, num projeto ainda sem cobertura ampla de testes automatizados.',
        solucao: 'Desenvolvi uma camada de abstração sobre o Firebase Crashlytics que permite rastrear qualquer erro do app.',
        impacto: 'Redução estimada de ~40% no tempo de resolução de falhas críticas: a stacktrace exata substituiu a reprodução manual do estado da conta do usuário.',
      },
      {
        titulo: 'Falhas específicas de dispositivo',
        etiqueta: 'Android · fragmentação',
        contexto: 'A fragmentação do Android gera erros que não se reproduzem no ambiente de desenvolvimento.',
        solucao: 'Investigação e correção de casos como falhas de navegação após atualizações de sistema e invalidação de biometria em aparelhos de um fabricante específico.',
        impacto: 'Estabilidade restabelecida para os usuários afetados, em problemas de diagnóstico difícil.',
      },
      {
        titulo: 'Design system do app',
        etiqueta: 'biblioteca · Compose',
        contexto: 'Padronizar a interface do app e acelerar a construção de telas.',
        solucao: 'Criei a biblioteca de design system, com os componentes de interface do app.',
        impacto: 'Consistência visual e reaproveitamento de componentes nas telas do app.',
      },
    ],
  },

  flutter: {
    etiqueta: 'em andamento · Flutter',
    titulo: 'Módulo de benefícios em um super app bancário',
    texto: 'Desenvolvimento do zero, em Flutter, do módulo que vai concentrar todas as funcionalidades do app de benefícios dentro do super app. Concluída a migração, o módulo passa a receber novas funcionalidades de benefícios.',
    comparacao: 'Da stack nativa ao Flutter',
    // igual: o que se manteve da stack nativa.
    itens: [
      { igual: true, texto: 'Transposição direta de padrões e arquitetura do Kotlin para o Dart' },
      { igual: false, texto: 'Adaptação à gestão de estado e à verbosidade do Flutter' },
      { igual: false, texto: 'App host dedicado para desenvolver o módulo de forma isolada' },
      { igual: false, texto: 'Escolha criteriosa de dependências, já que o módulo integra um app maior' },
    ],
  },

  ia: {
    rotulo: 'pesquisa independente',
    titulo: 'IA aplicada ao desenvolvimento',
    introducao: 'Pesquiso como integrar IA ao fluxo de desenvolvimento com eficiência, equilibrando qualidade de código e custo de tokens.',
    aprendizados: [
      'Com orçamento ilimitado de tokens, agentes já constroem praticamente qualquer coisa. O desafio real é eficiência',
      'Em bases de código existentes, a IA rende mais como copiloto e ferramenta de pesquisa do que com delegação total',
    ],
    arquivo: 'eficiencia-de-tokens.md',
    habitos: [
      { titulo: 'Documentação como contexto', texto: 'menos tentativa e erro do agente' },
      { titulo: 'Sessões curtas e focadas', texto: 'menos contexto, menor custo' },
      { titulo: 'Skills', texto: 'instruções reaproveitáveis para tarefas recorrentes' },
      { titulo: 'Scripts determinísticos', texto: 'a IA não gera o que um script resolve' },
    ],
    pesquisas: 'projetos de pesquisa',
    relatorio: 'Relatório',
    jornada: { titulo: 'Jornada Justa', texto: 'App Android e web construído por um time de 9 agentes especializados em 6 dias: 213 issues e 168 PRs' },
    htmas: { titulo: 'HTMAS', texto: 'Arquitetura multimódulo de super app para Android e web, construída por um time de agentes' },
  },

  historico: {
    titulo: 'Histórico',
    cargos: [
      { periodo: '2022 – hoje', cargo: 'Analista de Programação Pleno', empresa: 'Instituição financeira' },
      { periodo: '2021 – 2022', cargo: 'Desenvolvedor Android Júnior', empresa: 'Instituição financeira' },
      { periodo: '2020 – 2021', cargo: 'Desenvolvedor Java Júnior', empresa: 'Consultoria de TI' },
      { periodo: '2020', cargo: 'Desenvolvedor Full Stack', empresa: 'Contrato temporário' },
      { periodo: '2019 – 2020', cargo: 'Estágio em PHP e JavaScript', empresa: 'Fundação social' },
      { periodo: '2018 – 2019', cargo: 'Estágios em suporte técnico', empresa: 'Instituição de ensino e empresa privada' },
    ],
    formacao: 'Ciência da Computação, 2019–2023',
  },

  contato: {
    titulo: 'Entre em contato',
    rodape: '© 2026 Gabriel Sancho · Brasília, DF',
    privacidade: 'Privacidade',
  },
};
