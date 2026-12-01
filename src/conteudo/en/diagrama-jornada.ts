import type pt from '../pt/diagrama-jornada';

const diagramaJornada: typeof pt = {
  rotulo: 'Architecture diagram',
  shared: 'shared · Pure Kotlin, no Compose, Android or Firebase',
  caixas: {
    androidApp: { titulo: 'androidApp', texto: 'Activity, Glance widgets, AdMob, Google sign-in, Firebase' },
    composeApp: { titulo: 'composeApp', texto: 'Compose screens, design system, navigation, injection with Metro, Firestore access' },
    webApp: { titulo: 'webApp', texto: 'Wasm entry point, browser storage' },
    viewModels: { titulo: 'ViewModels', texto: 'One per screen, with immutable UiState. Unaware of repositories and data' },
    casosDeUso: { titulo: 'Use cases', texto: 'Check the week, simulate 5x2, swap a day, save schedule' },
    regras: { titulo: 'Rules and models', texto: 'Schedules, calendar and legal limits by date' },
    interfaces: { titulo: 'Interfaces', texto: 'ScheduleStore, RuleConfigSource' },
    remoteConfig: { titulo: 'Remote Config', texto: 'Dates and legal limits, with built-in fallback values' },
    firestore: { titulo: 'Firestore', texto: 'Cloud copy, Android only. Resends on its own when back online' },
    aparelho: { titulo: 'On device', texto: 'SharedPreferences or localStorage: the source of truth' },
  },
  setas: {
    androidUsaCompose: 'androidApp uses composeApp',
    webUsaCompose: 'webApp uses composeApp',
    androidUsaShared: 'androidApp uses shared',
    composeUsaShared: 'composeApp uses shared',
    webUsaShared: 'webApp uses shared',
    viewModelsChamamCasos: 'ViewModels call use cases',
    casosAplicamRegras: 'Use cases apply rules and models',
    casosDependemInterfaces: 'Use cases depend on the interfaces',
    remoteConfigImplementa: 'Remote Config implements the RuleConfigSource interface',
    aparelhoImplementaStore: 'On-device storage implements the ScheduleStore interface',
    aparelhoImplementaInterfaces: 'On-device storage implements the interfaces in shared',
    aparelhoEspelha: 'The device mirrors the schedule to Firestore',
  },
};

export default diagramaJornada;
