import type pt from '../pt/htmas-app';

const htmasApp: typeof pt = {
  titulo: 'HTMAS, the app · Gabriel Sancho',
  descricao: 'The screens and releases of the HTMAS super app, for Android and web.',
  abertura: {
    rotulo: 'Android and web · fictional brand and data',
    titulo: 'HTMAS, the app',
    resumo: 'A demo banking super app. The product is the architecture; the screens exist to prove it.',
  },
  telas: {
    rotulo: 'Roborazzi · test images',
    titulo: 'The screens',
    introducao: 'These images are generated from the code by the visual tests. CI compares them on every change.',
    inicio: { nome: 'Home', texto: 'Balance, shortcuts and transactions', alt: 'HTMAS Home screen: balance, shortcuts and transactions' },
    pix: { nome: 'Pix', texto: 'Send, receive and recent Pix', alt: 'HTMAS Pix screen: send, receive and recent Pix' },
    extrato: { nome: 'Statement', texto: 'Filters and period', alt: 'HTMAS Statement screen: filters and period' },
    cartoes: { nome: 'Cards', texto: 'Bill and payment', alt: 'HTMAS Cards screen: bill and payment' },
    investir: { nome: 'Invest', texto: 'Portfolio and investments', alt: 'HTMAS Invest screen: portfolio and investments' },
    credito: { nome: 'Credit', texto: 'Contracts and simulation', alt: 'HTMAS Credit screen: contracts and simulation' },
    senha: { nome: 'Password', texto: 'Confirms every operation', alt: 'HTMAS Password screen: confirms every operation' },
    web: { nome: 'Web · Wasm', texto: 'Statement on a wide screen, with the details alongside', alt: 'Statement on the web, with the list and the details of a Pix transfer side by side' },
  },
  funcoes: {
    rotulo: 'feature/',
    titulo: 'What the app does',
    introducao: 'State of the code on Nov 29, 16:45, before tags 0.3.0 and 0.3.1.',
    itens: [
      { nome: 'Sign-in and password', texto: 'Login, a password sheet to confirm operations, and password change' },
      { nome: 'Home', texto: 'Balance, shortcuts and transactions, with an option to hide amounts' },
      { nome: 'Pix', texto: 'Send, review and receive' },
      { nome: 'Statement', texto: 'Filters by type and period, with details alongside on the web' },
      { nome: 'Cards', texto: 'Bill and payment, with review, password and receipt' },
      { nome: 'Credit', texto: 'Contracts, simulation and sign-up' },
      { nome: 'Invest', texto: 'Portfolio, investing and redemption' },
      { nome: 'More', texto: 'Products, settings and what’s new in the release' },
      { nome: 'Insurance', texto: 'Skeleton only. Shown as “coming soon” and not included in the app' },
      { nome: 'Data', texto: 'Only Security uses the mock API. The other features have hardcoded data in the app itself' },
    ],
  },
  versoes: {
    rotulo: 'releases',
    titulo: 'How it was published',
    introducao: 'Each release builds the web app, the mock API and an APK for testers. The last two come from the agents’ own reports.',
    colunas: { versao: 'Version', data: 'Date', novidades: 'What it brought' },
    linhas: [
      { versao: '0.1.0', data: 'Nov 27', novidades: 'Home, login, Pix and the first release' },
      { versao: '0.2.0', data: 'Nov 28', novidades: 'Tabs, Statement and More' },
      { versao: '0.2.2 to 0.2.4', data: 'Nov 29', novidades: 'Fixes: login on Android, cache on the web and a crash in What’s New' },
      { versao: '0.3.0', data: 'Nov 29', novidades: 'Cards, credit and investments' },
      { versao: '0.3.1', data: 'Nov 29', novidades: 'Virtual card, My details and notifications. Released on Android' },
    ],
  },
};

export default htmasApp;
