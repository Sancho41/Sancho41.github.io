import type pt from '../pt/htmas';

const htmas: typeof pt = {
  titulo: 'HTMAS · Gabriel Sancho',
  descricao: 'Second experiment with agents: a team of agents building a super app.',
  abertura: {
    rotulo: 'Research project · Nov 24–29, 2026',
    nome: 'HTMAS',
    complemento: '· How to make a superapp',
    resumo: 'My second experiment with agents, with a process revised after Jornada Justa. It started on my machine and continued on a server, with a team of agents on OpenBot.',
    numeros: [
      { valor: '6 days', rotulo: 'Nov 24–29' },
      { valor: '14', rotulo: 'repositories' },
      { valor: '18', rotulo: 'agents on the server' },
      { valor: '5.4B', rotulo: 'tokens across both phases' },
      { valor: '733', rotulo: 'tests written' },
      { valor: '688', rotulo: 'visual test images' },
    ],
  },
  licoes: {
    rotulo: 'aprendizados.md',
    titulo: 'What changed from the previous one',
    introducao: 'Each change answers a lesson from Jornada Justa. I checked git and the sessions to see which ones were actually followed.',
    itens: [
      { seguida: true, estado: 'followed', titulo: 'Smaller team', texto: 'From nine agents to four in the local phase' },
      { seguida: true, estado: 'followed', titulo: 'Design the code can read', texto: 'Penpot accessed by the agents, instead of HTML prototypes' },
      { seguida: true, estado: 'followed', titulo: 'Rules before the first screen', texto: 'Architecture and standards defined before the first line of code' },
      { seguida: true, estado: 'followed', titulo: 'GitHub instead of Gitea', texto: 'Issues, PRs and CI in one place' },
      { seguida: false, estado: 'late', titulo: 'Visual testing in code', texto: 'Roborazzi only came in after I called out the differences between the code and the design' },
      { seguida: false, estado: 'server only', titulo: 'PO on a lighter model', texto: 'In the local phase, every call in the main session used Opus. On OpenBot, the PO ran on Sonnet' },
      { seguida: false, estado: 'server only', titulo: 'Measuring tokens', texto: 'There was no measurement per slice. On OpenBot, an analyst agent started measuring' },
      { seguida: false, estado: 'adapted', titulo: 'Emulator in CI', texto: 'My computer and a modest VPS could not run several emulators at a decent speed. The agents tested over MCP on a physical phone, which was much faster' },
    ],
  },
  fases: {
    rotulo: 'local sessions · OpenBot',
    titulo: 'Two phases, two environments',
    introducao: 'About 70% of the commits came after the move to the server.',
    colunas: { local: 'Local', servidor: 'OpenBot' },
    linhas: [
      { criterio: 'Period', local: 'Nov 24–27', servidor: 'Nov 27–29' },
      { criterio: 'Agents', local: '4 plus the PO', servidor: '18 in total, up to 9 at once' },
      { criterio: 'Tokens', local: '0.6B', servidor: '4.8B' },
      { criterio: 'Active time', local: '14.8 h', servidor: '38.3 h' },
      { criterio: 'My prompts', local: '165', servidor: '144' },
      { criterio: 'Commits on main', local: '114', servidor: '268' },
      { criterio: 'Estimated cost at API prices', local: 'not calculated', servidor: 'about US$887' },
    ],
    nota: 'The phases have different scopes, so the totals do not measure efficiency. The cost is an estimate at list prices, not the amount paid, and does not include deleted agents',
  },
  fluxo: {
    rotulo: 'timeline on the server',
    titulo: 'From one guide to a team',
    introducao: 'On OpenBot, each agent is a conversation that receives messages from the others and works without waiting for me at every step.',
    etapas: [
      { data: 'Nov 27', titulo: 'The team grows out of the docs', texto: 'A guide agent read the project documents and created the PO. Then came the tech lead, UX, QA and dev' },
      { data: 'Nov 27', titulo: 'Working in parallel', texto: 'One UX per feature, two feature devs and a second tech lead, once review became the bottleneck' },
      { data: 'Nov 28', titulo: 'The limits show up', texto: 'The CI quota ran out and I set up my own runners. In the afternoon, the model subscription ran out and everything stopped' },
      { data: 'Nov 29', titulo: 'An agent analyzes the process', texto: 'The analyst measured the team, proposed rounds of changes and began monitoring the rules' },
      { data: 'Nov 29', titulo: 'Versions 0.3.0 and 0.3.1', texto: 'Cards, credit and investments reached the app. The last version shipped on Android; the web stayed on 0.3.0' },
    ],
  },
  contexto: {
    rotulo: 'process analyst',
    titulo: 'The agent that improved the process',
    introducao: 'I asked an agent to analyze its own team, read-only. According to it, the biggest cost came from conversations that never started over.',
    grafico: 'Average context per call of the HTMAS agents on Nov 29',
    valor: (milhares) => `${milhares}k`,
    barras: [
      { periodo: 'to Nov 29, 11:09', milhares: 374 },
      { periodo: '11:09 to 15:00', milhares: 199 },
      { periodo: '15:00 to 16:30', milhares: 192 },
      { periodo: '16:30 to 18:00', milhares: 166 },
      { periodo: 'after 18:00', milhares: 164 },
    ],
    legenda: 'Context tokens per call, averaged across all agents. The first bar covers Nov 27 onwards; the others, Nov 29. Not everyone complied: the tech lead exceeded 600k on the afternoon of the 29th',
    citacao: '“The conflict came from my own plan.”',
    autoria: 'The analyst agent, on finding that the rule to save on messages had left agents idle.',
  },
  conclusoes: {
    rotulo: 'what the data shows',
    titulo: 'Conclusions',
    introducao: 'The process improved once it was measured, and each improvement created a new bottleneck.',
    itens: [
      { numero: '01', titulo: 'A rule without a mechanism doesn’t travel', texto: 'The average context of the main local session was 153k. On the server, it reached 374k per call before anyone measured it' },
      { numero: '02', titulo: 'Measuring changes behavior', texto: 'After the analyst’s first round, the average context dropped from 374k to 199k and ended at 164k' },
      { numero: '03', titulo: 'Messages are work too', texto: 'By cutting notices to economize, the plan cut the task handoffs. Agents sat idle with work in the queue' },
      { numero: '04', titulo: 'Parallelism moves the bottleneck', texto: 'With more devs, the limit moved to review. Then to CI and to the release freeze' },
    ],
  },
  navegacao: {
    rotulo: 'Navigation',
    anterior: 'Previous: Jornada Justa',
    tecnologias: 'KMP · Compose Multiplatform · Wasm · Koin · Ktor · Roborazzi · Penpot · OpenBot',
  },
};

export default htmas;
