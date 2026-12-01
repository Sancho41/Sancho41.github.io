// Textos do diagrama de arquitetura do HTMAS, comuns às três larguras.
export default {
  rotulo: 'Diagrama da arquitetura do HTMAS',
  areaShell: 'shell',
  areaFeatures: '9 features, um repositório para cada',
  /** Os nomes dos módulos não mudam com o idioma: ficam nos componentes. */
  caixas: {
    entradas: 'As entradas. Usam app e composition',
    app: 'Navegação e abas. Vê só contratos',
    composition: 'O único que cita implementações',
    sandbox: 'Cada feature roda sozinha, no Android e na web',
    api: 'Rotas e contratos que as outras features podem usar',
    impl: 'Telas, estado e dados da feature',
    designSystem: 'Tokens e componentes, com 157 imagens de referência',
    core: 'Navegação, rede, sessão, dinheiro e registro de features',
    mockApi: 'Servidor Ktor. Só Segurança usa; as outras têm dados simulados',
  },
  /** Lidos por leitores de tela no lugar das setas. */
  setas: {
    entradasUsamAppEComposition: 'android-app e web-app usam app e composition',
    entradasUsamApp: 'android-app e web-app usam app',
    entradasUsamComposition: 'android-app e web-app usam composition',
    compositionUsaApp: 'composition usa app',
    appUsaHomeESeguranca: 'app usa só os contratos de Home e Segurança',
    appUsaContratos: 'app usa só contratos',
    compositionMontaImpl: 'composition monta as implementações',
    implUsaContratos: 'Implementações usam contratos',
    implUsaDesignSystem: 'Implementações usam design-system',
    implUsaCore: 'Implementações usam core',
    segurancaUsaMockApi: 'Só a feature Segurança chama a mock-api',
  },
};
