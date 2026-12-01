// Mantém vivos os endereços do site anterior, redirecionando para os novos.
import type { APIRoute } from 'astro';

const destinos: Record<string, string> = {
  curriculum: '/en/curriculo/',
  curriculum_pt: '/curriculo/',
  curriculum_raw: '/en/curriculo/',
  curriculum_raw_pt: '/curriculo/',
  portfolio: '/about/#ia',
};

export const getStaticPaths = () => Object.keys(destinos).map((antiga) => ({ params: { antiga } }));

export const GET: APIRoute = ({ params }) => {
  const para = destinos[params.antiga!];
  return new Response(
    `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Redirecionando</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${para}"><a href="${para}">Continuar</a></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
};
