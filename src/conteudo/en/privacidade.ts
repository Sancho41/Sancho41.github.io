import type pt from '../pt/privacidade';

const privacidade: typeof pt = {
  titulo: 'Privacy · Gabriel Sancho',
  descricao: 'What browsing data this site collects and how to change your choice.',
  cabecalho: 'Privacy',
  atualizacao: 'Updated December 1, 2026.',
  introducao: [
    'Gabriel Sancho is responsible for this site and for the data described here. Browsing is measured with PostHog, with data hosted in the European Union, to understand what gets read and to fix problems.',
    'Data is not sold or used for advertising.',
  ],
  secoes: [
    {
      titulo: 'Before you answer the notice',
      paragrafos: [
        'No browsing data is sent to PostHog. Cloudflare, which the site runs behind, measures visits from the start, without cookies and whatever your choice is: page viewed, where the visit came from, country, browser, device type and performance.',
      ],
      itens: [],
    },
    {
      titulo: 'If you decline',
      paragrafos: [
        'Measurement continues, without cookies, recordings or heatmaps. The legal basis is the legitimate interest in keeping the site working. What is measured:',
      ],
      itens: [
        'pages and sections viewed, scrolling and visit length',
        'clicks, with the text of the clicked element',
        'text copying (only the number of characters) and page printing',
        'where the visit came from, browser and device type',
        'performance and errors',
        'an anonymous code, computed on PostHog servers, to count visits',
      ],
    },
    {
      titulo: 'If you accept',
      paragrafos: ['The legal basis is your consent. In addition to the above, the site collects:'],
      itens: [
        'your approximate location, estimated from the IP address, which is not stored with the events',
        'heatmaps',
        'a recording of your navigation, with anything typed in fields masked, including console messages and network requests made by the page',
        'an identifier, kept in a cookie and in local storage, to recognize new visits. The cookie lasts up to 365 days',
      ],
    },
    {
      titulo: 'For how long',
      paragrafos: [
        'Events are kept for up to 1 year and recordings for up to 30 days, the limits of the PostHog free plan. Deletion may take a little longer than that.',
      ],
      itens: [],
    },
    {
      titulo: 'Who else receives data',
      paragrafos: [
        'PostHog processes the measurements, with data hosted outside Brazil, in the European Union. GitHub Pages hosts the site and logs the IP address of visitors for security, whatever your choice is.',
        'Cloudflare sits between you and the site: it receives the IP address and technical data of each request to deliver and protect the pages, and does the visit measurement described above. It may process this data outside Brazil.',
      ],
      itens: [],
    },
  ],
  escolha: {
    titulo: 'Your choice',
    texto: 'It is stored only in this browser and can change at any time. Declining after having accepted stops the recording, but does not delete what was already collected: for that, request deletion.',
    atual: 'Current answer:',
  },
  direitos: {
    titulo: 'Your rights',
    texto: 'To request confirmation, access, correction or deletion of your data, or to object to the measurement, write to',
    anpd: 'You can also file a complaint with the Brazilian data protection authority (ANPD).',
  },
};

export default privacidade;
