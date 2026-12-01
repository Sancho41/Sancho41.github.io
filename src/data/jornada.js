// Conteúdo da página. Os textos das listas são editados aqui.
const accent = 'var(--menta)';
const K = 'var(--apoio)', S = 'var(--literal)', T = 'var(--texto)', M = 'var(--discreto)';
const L = (a, c1, b, c2, c, c3) => ({ a: a || '', b: b || '', c: c || '', c1: c1 || T, c2: c2 || T, c3: c3 || T });
const lines = [
  L('// a pergunta', M),
  L('val ', K, 'pergunta = ', T, '"até onde delegar a um time de agentes?"', S),
  L('val ', K, 'ferramenta = ', T, '"Claude Code + subagentes"', S),
  L('val ', K, 'agentes = ', T, '9', S),
  L('val ', K, 'escala = listOf(', T, '"tarefas pequenas", "entregas inteiras"', S, ')', T),
  L(''),
  L('// o produto que ela escolheu', M),
  L('val ', K, 'produto = ', T, '"App Android e web"', S),
  L('val ', K, 'tema = ', T, '"fim da escala 6x1"', S),
  L(''),
  L('@Preview', K),
  L('@Composable ', K, 'fun ', K, 'CalendarPreview() =', T),
  L('  CalendarScreen(state, actions)', T),
  L('')
];
const daysRaw = [
  { day: '19/11', main: 4.3, sub: 0, prompts: 6 },
  { day: '20/11', main: 110.0, sub: 64.8, prompts: 60 },
  { day: '21/11', main: 89.8, sub: 148.4, prompts: 30 },
  { day: '22/11', main: 264.9, sub: 295.8, prompts: 68 },
  { day: '23/11', main: 248.3, sub: 400.0, prompts: 13 },
  { day: '24/11', main: 235.8, sub: 174.0, prompts: 35 }
];
const max = 648.3;
const pct = (v) => (Math.max(v / max * 100, v > 0 ? 0.4 : 0)).toFixed(1) + '%';
const totalTokens = 2036;
const share = (t) => (t / totalTokens * 100).toFixed(1) + '%';
export default {
  accent,
  code: lines.map((l, i) => ({ ...l, n: i + 1 })),
  facts: [
    { value: '6 dias', label: 'da ideia ao app funcional' },
    { value: '298', label: 'sessões de subagentes' },
    { value: '2 bi', label: 'tokens processados' },
    { value: '27,5 h', label: 'de atividade das sessões' },
    { value: '174', label: 'commits no app, nenhum meu' },
    { value: '621', label: 'testes automatizados' }
  ],
  method: [
    { n: '20/11', title: 'Aprovação do essencial', text: 'Arquitetura, design e ambiente só valiam com a minha aprovação. PRs de código seguiam com a revisão de outro agente, e um despachante abria tarefas sozinho.' },
    { n: '21/11', title: 'Controle por fatia', text: 'Recuei a autonomia: despachante desligado, uma fatia por vez e três aprovações minhas em cada uma: escopo, protótipo clicável e demo.' },
    { n: '23/11', title: 'Modo autônomo', text: 'Deleguei à PO as fatias 3 a 9, com poder de aprovar e integrar PRs. Gastos, contas externas e publicação continuaram comigo.' }
  ],
  days: daysRaw.map((d) => ({ day: d.day, mainW: pct(d.main), subW: pct(d.sub), total: Math.round(d.main + d.sub) + ' M', prompts: d.prompts, labelColor: d.day === '23/11' ? accent : 'var(--discreto)' })),
  stats: [
    { value: '47%', label: 'dos tokens na sessão principal' },
    { value: '320 mil', label: 'tokens de contexto médio na principal' },
    { value: '118 mil', label: 'contexto médio nos subagentes' },
    { value: '12.077', label: 'respostas do modelo' },
    { value: '12.935', label: 'chamadas de ferramentas' },
    { value: '212', label: 'prompts meus em 6 dias' }
  ],
  team: [
    { role: 'Product Owner', model: 'Opus · principal', does: 'Issues, priorização, delegação e conferência', calls: '—', tokens: '953 M', share: share(953), bar: 'var(--barra)', time: '24,7 h' },
    { role: 'Mobile dev', model: 'Sonnet', does: 'App em Kotlin Multiplatform e Compose', calls: '105', tokens: '529 M', share: share(529), bar: accent, time: '13,9 h' },
    { role: 'Tech lead', model: 'Sonnet', does: 'Arquitetura, provas técnicas, revisão e merge', calls: '109', tokens: '206 M', share: share(206), bar: accent, time: '10,9 h' },
    { role: 'QA', model: 'Sonnet', does: 'Verificação no emulador e na web', calls: '24', tokens: '165 M', share: share(165), bar: accent, time: '4,1 h' },
    { role: 'UX designer', model: 'Sonnet', does: 'Fluxos, protótipos e textos de interface', calls: '21', tokens: '94 M', share: share(94), bar: accent, time: '2,4 h' },
    { role: 'Backend dev', model: 'Sonnet', does: 'Firebase, build, CI e release', calls: '19', tokens: '44 M', share: share(44), bar: accent, time: '3,9 h' },
    { role: 'Frontend dev', model: 'Sonnet', does: 'Alvo web em Wasm', calls: '8', tokens: '38 M', share: share(38), bar: accent, time: '1,7 h' },
    { role: 'Produto, compliance, growth', model: 'Sonnet · Haiku', does: 'Pesquisa, LGPD e loja, sob demanda', calls: '10', tokens: '6,5 M', share: share(6.5), bar: accent, time: '< 0,2 h' }
  ],
  aiDecisions: [
    { title: 'O produto', text: 'Gerou 15 ideias, analisou cerca de 60 apps na loja, descartou a primeira hipótese e propôs o nicho da transição 6x1 → 5x2.' },
    { title: 'A arquitetura', text: 'Cinco recomendações do tech lead que aprovei como vieram, como CI em dois níveis. A base única no Firestore mudou depois: o aparelho virou a fonte da verdade.' },
    { title: 'As bibliotecas', text: 'SDK GitLive recomendado após um spike técnico e estrutura de pastas inspirada no Now in Android.' },
    { title: 'O processo', text: 'Conta própria por agente e hooks de quadro e de tempo. O PROCESSO.md mudou 31 vezes em 4 dias, na maioria das vezes de incidente para regra.' },
    { title: 'Limites próprios', text: 'Dispensou um instalador que registrava hooks sem aprovação e, no modo autônomo, isolou anúncios e cobrança atrás de interfaces simuladas.' }
  ],
  interventions: [
    { title: 'Reinício do zero', text: 'Um despachante automático escondia o que acontecia. Arquivei a primeira versão e o processo foi reescrito três vezes até o modo autônomo.' },
    { title: 'Revisão de código', text: 'Minha revisão gerou cinco decisões de arquitetura e um PR de 68 arquivos; outra regra de estilo gerou uma reformatação de 248 arquivos.' },
    { title: 'Código em inglês', text: 'Veio de um comentário meu em um PR e virou regra do projeto.' },
    { title: 'Lacunas de verificação', text: 'Sem emulador no runner de CI, bugs de navegação e de insets passaram pela revisão e pelo QA.' },
    { title: 'Dispositivo físico', text: 'Agentes no celular de teste exigiram sete ajustes nas regras de uso do aparelho.' }
  ],
  built: [
    { tag: 'código', value: '36,6 mil linhas', text: 'Kotlin em 289 arquivos: 24 mil de produção e 12,5 mil de teste' },
    { tag: 'módulos', value: '5', text: 'shared, composeApp, androidApp, webApp e architecture-test' },
    { tag: 'testes', value: '621', text: 'incluindo 29 testes de arquitetura com Konsist' },
    { tag: 'CI', value: '9 etapas', text: 'ktlint, detekt, Konsist, testes, cobertura mínima de 90%, APK e Wasm' },
    { tag: 'entregas', value: '213 · 168', text: 'issues e pull requests, com 35 decisões registradas' },
    { tag: 'distribuição', value: 'APK de dev', text: 'Build de desenvolvimento gerado; a publicação na loja não foi iniciada' }
  ],
  findings: [
    { n: '01', title: 'A coordenação pesa', text: 'A sessão principal concentrou 47% dos tokens com contexto médio de 320 mil. Em volume de tokens, orquestrar pesou quase tanto quanto executar.' },
    { n: '02', title: 'Cache é quase tudo', text: '97,7% dos tokens foram leitura de cache. Sessões longas multiplicam o custo de cada chamada.' },
    { n: '03', title: 'O processo aprende por incidente', text: 'Sem um processo de mercado como base, as regras nasceram das falhas. Funciona, mas o processo só amadurece depois de quebrar.' },
    { n: '04', title: 'Autonomia se constrói', text: 'Depois de três ajustes de processo, as fatias 3 a 9 chegaram à main em cerca de um dia, com a PO aprovando em meu nome.' }
  ]
};
