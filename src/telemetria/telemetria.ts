// Telemetria (PostHog). Nada é carregado nem enviado antes da resposta ao aviso:
// quem aceita tem replay, mapas de calor e identificador; quem recusa é medido sem cookies.
import type { PostHog, Properties } from 'posthog-js';

type Escolha = 'aceito' | 'recusado';
const CHAVE_ESCOLHA = 'telemetria';
const chave = import.meta.env.PUBLIC_POSTHOG_KEY;
const permitido = location.hostname === 'gabrielsancho.dev' || import.meta.env.PUBLIC_POSTHOG_LOCAL === '1';

let cliente: PostHog | undefined;

const ler = (): Escolha | null => {
  try {
    const valor = localStorage.getItem(CHAVE_ESCOLHA);
    return valor === 'aceito' || valor === 'recusado' ? valor : null;
  } catch {
    return null;
  }
};
const guardar = (escolha: Escolha) => {
  try {
    localStorage.setItem(CHAVE_ESCOLHA, escolha);
  } catch {
    /* armazenamento bloqueado: a escolha vale só nesta página */
  }
};

async function iniciar(escolha: Escolha) {
  const { default: posthog } = await import('posthog-js');
  const aceito = escolha === 'aceito';
  posthog.init(chave, {
    api_host: 'https://eu.i.posthog.com',
    ui_host: 'https://eu.posthog.com',
    defaults: '2026-08-30',
    cookieless_mode: 'on_reject',
    person_profiles: 'identified_only',
    autocapture: true,
    capture_pageview: true,
    capture_pageleave: true,
    capture_exceptions: true,
    capture_dead_clicks: true,
    capture_performance: { web_vitals: true },
    capture_heatmaps: aceito,
    disable_session_recording: !aceito,
    disable_surveys: true,
    session_recording: { maskAllInputs: true },
  });
  const estado = posthog.get_explicit_consent_status();
  if (aceito && estado !== 'granted') posthog.opt_in_capturing();
  if (!aceito && estado !== 'denied') posthog.opt_out_capturing();
  cliente = posthog;
  registrarEventos((nome, dados) => posthog.capture(nome, dados));
}

function registrarEventos(enviar: (nome: string, dados?: Properties) => void) {
  const pagina = location.pathname;

  // Currículo, contatos e projetos: os cliques que importam para o site.
  const clique = (e: MouseEvent) => {
    if (e.type === 'auxclick' && e.button !== 1) return;
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (!link) return;
    const local = link.closest('section')?.id || link.closest('header, nav, main')?.tagName.toLowerCase();
    const instantaneo = { pagina, local };
    if (link.pathname === '/curriculo.pdf') enviar('curriculo_baixado', instantaneo);
    else if (link.protocol === 'mailto:') enviar('contato_clicado', { ...instantaneo, canal: 'email' });
    else if (link.hostname.endsWith('linkedin.com')) enviar('contato_clicado', { ...instantaneo, canal: 'linkedin' });
    else if (link.hostname === 'github.com') enviar('contato_clicado', { ...instantaneo, canal: 'github' });
    else if (link.origin === location.origin && /^\/(jornada-justa|htmas)\//.test(link.pathname))
      enviar('projeto_aberto', { ...instantaneo, destino: link.pathname });
  };
  document.addEventListener('click', clique);
  document.addEventListener('auxclick', clique);

  // Seções lidas: a seção precisa ficar 1 s na tela.
  const esperas = new Map<Element, number>();
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const { target, isIntersecting } of entradas) {
        clearTimeout(esperas.get(target));
        if (!isIntersecting) continue;
        esperas.set(
          target,
          window.setTimeout(() => {
            observador.unobserve(target);
            enviar('secao_vista', { pagina, secao: target.id || target.textContent?.trim().slice(0, 80) });
          }, 1000),
        );
      }
    },
    { threshold: 0.5 },
  );
  document.querySelectorAll('main h2').forEach((h2) => observador.observe(h2));

  // Só o tamanho: o texto copiado não é enviado.
  document.addEventListener('copy', () => enviar('texto_copiado', { pagina, caracteres: getSelection()?.toString().length }));
  addEventListener('beforeprint', () => enviar('pagina_impressa', { pagina }));
  if (document.querySelector('meta[name="pagina"][content="404"]')) enviar('pagina_nao_encontrada', { pagina });
}

function escolher(escolha: Escolha) {
  const anterior = ler();
  guardar(escolha);
  if (!cliente) {
    if (anterior !== escolha) void iniciar(escolha);
  } else if (anterior !== escolha) {
    // Encerra o modo anterior antes de recarregar no novo.
    if (escolha === 'aceito') cliente.opt_in_capturing({ captureEventName: false });
    else {
      cliente.stopSessionRecording();
      cliente.opt_out_capturing();
    }
    location.reload();
  }
}

if (chave && permitido) {
  const aviso = document.querySelector<HTMLElement>('#aviso-telemetria');
  const atualizar = () => {
    const escolha = ler();
    document.querySelectorAll<HTMLElement>('[data-telemetria-estado]').forEach((el) => {
      el.textContent = escolha === 'aceito' ? 'aceita' : escolha === 'recusado' ? 'recusada' : 'ainda não respondida';
    });
  };
  document.querySelectorAll<HTMLButtonElement>('[data-telemetria]').forEach((botao) =>
    botao.addEventListener('click', () => {
      if (aviso) aviso.hidden = true;
      escolher(botao.dataset.telemetria as Escolha);
      atualizar();
    }),
  );
  document.querySelectorAll<HTMLElement>('[data-telemetria-controles]').forEach((el) => (el.hidden = false));
  atualizar();
  const escolha = ler();
  if (escolha) void iniciar(escolha);
  else if (aviso) aviso.hidden = false;
}
