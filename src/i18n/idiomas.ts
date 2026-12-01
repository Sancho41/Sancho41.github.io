// O idioma sai do endereço: /en/... é inglês; o resto é português.
export type Idioma = 'pt' | 'en';

export const idiomaDe = (url: URL): Idioma => (/^\/en(\/|$)/.test(url.pathname) ? 'en' : 'pt');

/** Endereço de uma rota (escrita em português, como "/htmas/") no idioma pedido. */
export const rota = (idioma: Idioma, caminho: string) => (idioma === 'en' ? `/en${caminho}` : caminho);

/** A mesma página no outro idioma. */
export const rotaAlternativa = (url: URL) => {
  const caminho = url.pathname.replace(/\/?$/, '/');
  return idiomaDe(url) === 'en' ? caminho.slice('/en'.length) : `/en${caminho}`;
};
