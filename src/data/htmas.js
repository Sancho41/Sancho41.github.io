// Conteúdo da página. Os textos das listas são editados aqui.
export default {
  facts: [
    { a: '6 dias', b: 'de 24 a 29/11' },
    { a: '14', b: 'repositórios' },
    { a: '18', b: 'agentes no servidor' },
    { a: '5,4 bi', b: 'tokens nas duas fases' },
    { a: '733', b: 'testes escritos' },
    { a: '688', b: 'imagens de teste visual' }
  ],
  lessons: [
    { c: 'var(--texto)', s: 'seguida', a: 'Time menor', b: 'De nove agentes para quatro na fase local' },
    { c: 'var(--texto)', s: 'seguida', a: 'Design que o código lê', b: 'Penpot acessado pelos agentes, no lugar de protótipos em HTML' },
    { c: 'var(--texto)', s: 'seguida', a: 'Regras antes da primeira tela', b: 'Arquitetura e padrões definidos antes do primeiro código' },
    { c: 'var(--texto)', s: 'seguida', a: 'GitHub no lugar do Gitea', b: 'Issues, PRs e CI no mesmo lugar' },
    { c: 'var(--apoio)', s: 'com atraso', a: 'Teste visual em código', b: 'O Roborazzi só entrou depois que cobrei as diferenças entre o código e o design' },
    { c: 'var(--apoio)', s: 'só no servidor', a: 'PO em um modelo mais leve', b: 'Na fase local, todas as chamadas da sessão principal foram em Opus. No OpenBot, a PO rodou em Sonnet' },
    { c: 'var(--apoio)', s: 'só no servidor', a: 'Medir os tokens', b: 'Não houve medição por fatia. No OpenBot, um agente analista passou a medir' },
    { c: 'var(--apoio)', s: 'adaptada', a: 'Emulador no CI', b: 'Meu computador e uma VPS modesta não rodariam vários emuladores com boa velocidade. Os agentes testaram por MCP em um celular físico, bem mais rápido' }
  ],
  phases: [
    { a: 'Período', b: '24 a 27/11', d: '27 a 29/11' },
    { a: 'Agentes', b: '4 e a PO', d: '18 no total, até 9 ao mesmo tempo' },
    { a: 'Tokens', b: '0,6 bi', d: '4,8 bi' },
    { a: 'Tempo com atividade', b: '14,8 h', d: '38,3 h' },
    { a: 'Prompts meus', b: '165', d: '144' },
    { a: 'Commits na main', b: '114', d: '268' },
    { a: 'Custo estimado a preço de API', b: 'não calculado', d: 'cerca de US$ 887' }
  ],
  flow: [
    { n: '27/11', a: 'O time nasce da documentação', b: 'Um agente guia leu os documentos do projeto e criou a PO. Depois vieram tech-lead, UX, QA e dev' },
    { n: '27/11', a: 'Trabalho em paralelo', b: 'Um UX por feature, dois devs de features e um segundo tech-lead, quando a revisão virou gargalo' },
    { n: '28/11', a: 'Os limites aparecem', b: 'A cota do CI acabou e montei runners próprios. À tarde, acabou a assinatura do modelo e tudo parou' },
    { n: '29/11', a: 'Um agente analisa o processo', b: 'O analista mediu o time, propôs rodadas de mudança e passou a monitorar as regras' },
    { n: '29/11', a: 'Versões 0.3.0 e 0.3.1', b: 'Cartões, crédito e investimentos chegaram ao app. A última versão saiu no Android; a web ficou na 0.3.0' }
  ],
  ctx: [
    { a: 'até 29/11, 11h09', v: '374 mil', w: '100.0%', c: 'var(--barra)' },
    { a: '11h09 às 15h', v: '199 mil', w: '53.2%', c: 'var(--menta)' },
    { a: '15h às 16h30', v: '192 mil', w: '51.3%', c: 'var(--menta)' },
    { a: '16h30 às 18h', v: '166 mil', w: '44.4%', c: 'var(--menta)' },
    { a: 'depois das 18h', v: '164 mil', w: '43.9%', c: 'var(--menta)' }
  ],
  concl: [
    { n: '01', a: 'Regra sem mecanismo não viaja', b: 'O contexto médio da sessão principal local era 153 mil. No servidor, chegou a 374 mil por chamada antes de alguém medir' },
    { n: '02', a: 'Medir muda o comportamento', b: 'Depois da primeira rodada do analista, o contexto médio caiu de 374 mil para 199 mil e terminou em 164 mil' },
    { n: '03', a: 'Mensagem também é trabalho', b: 'Ao cortar avisos para economizar, o plano cortou as passagens de tarefa. Agentes ficaram parados com trabalho na fila' },
    { n: '04', a: 'Paralelismo desloca o gargalo', b: 'Com mais devs, o limite passou para a revisão. Depois, para o CI e para o congelamento da versão' }
  ]
};
