import type pt from '../pt/diagrama-htmas';

const diagramaHtmas: typeof pt = {
  rotulo: 'HTMAS architecture diagram',
  areaShell: 'shell',
  areaFeatures: '9 features, one repository each',
  caixas: {
    entradas: 'The entry points. Use app and composition',
    app: 'Navigation and tabs. Sees only contracts',
    composition: 'The only one that names implementations',
    sandbox: 'Each feature runs on its own, on Android and web',
    api: 'Routes and contracts other features can use',
    impl: 'The feature’s screens, state and data',
    designSystem: 'Tokens and components, with 157 reference images',
    core: 'Navigation, network, session, money and feature registry',
    mockApi: 'Ktor server. Only Security uses it; the others have mock data',
  },
  setas: {
    entradasUsamAppEComposition: 'android-app and web-app use app and composition',
    entradasUsamApp: 'android-app and web-app use app',
    entradasUsamComposition: 'android-app and web-app use composition',
    compositionUsaApp: 'composition uses app',
    appUsaHomeESeguranca: 'app uses only the Home and Security contracts',
    appUsaContratos: 'app uses only contracts',
    compositionMontaImpl: 'composition assembles the implementations',
    implUsaContratos: 'Implementations use contracts',
    implUsaDesignSystem: 'Implementations use design-system',
    implUsaCore: 'Implementations use core',
    segurancaUsaMockApi: 'Only the Security feature calls mock-api',
  },
};

export default diagramaHtmas;
