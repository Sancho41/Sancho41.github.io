export default {
  titulo: 'Privacidade · Gabriel Sancho',
  descricao: 'Quais dados de navegação este site coleta e como mudar sua escolha.',
  cabecalho: 'Privacidade',
  atualizacao: 'Atualizado em 1º de dezembro de 2026.',
  introducao: [
    'Gabriel Sancho é o responsável por este site e pelos dados descritos aqui. A navegação é medida com o PostHog, com dados hospedados na União Europeia, para entender o que é lido e corrigir problemas.',
    'Os dados não são vendidos nem usados para publicidade.',
  ],
  secoes: [
    {
      titulo: 'Antes de responder ao aviso',
      paragrafos: [
        'Nenhum dado de navegação é enviado ao PostHog. O Cloudflare, por onde o site passa, mede as visitas desde o início, sem cookies e qualquer que seja a sua escolha: página vista, origem da visita, país, navegador, tipo de dispositivo e desempenho.',
      ],
      itens: [] as string[],
    },
    {
      titulo: 'Se você recusar',
      paragrafos: [
        'A medição continua, sem cookies, sem gravação e sem mapa de calor. A base legal é o legítimo interesse em manter o site funcionando. São medidos:',
      ],
      itens: [
        'páginas e seções vistas, rolagem e tempo de visita',
        'cliques, com o texto do elemento clicado',
        'cópia de texto (só a quantidade de caracteres) e impressão de página',
        'origem da visita, navegador e tipo de dispositivo',
        'desempenho e erros',
        'um código anônimo, calculado nos servidores do PostHog, para contar visitas',
      ],
    },
    {
      titulo: 'Se você aceitar',
      paragrafos: ['A base legal é o seu consentimento. Além do que está acima, são coletados:'],
      itens: [
        'a localização aproximada, estimada pelo endereço IP, que não fica guardado com os eventos',
        'mapas de calor',
        'a gravação da navegação, com o que for digitado em campos mascarado, incluindo mensagens do console e requisições de rede da página',
        'um identificador, guardado em cookie e no armazenamento local, para reconhecer novas visitas. O cookie dura até 365 dias',
      ],
    },
    {
      titulo: 'Por quanto tempo',
      paragrafos: [
        'Os eventos ficam até 1 ano e as gravações até 30 dias, os prazos do plano gratuito do PostHog. A exclusão pode demorar um pouco depois do prazo.',
      ],
      itens: [] as string[],
    },
    {
      titulo: 'Quem mais recebe dados',
      paragrafos: [
        'O PostHog processa a medição, com dados hospedados fora do Brasil, na União Europeia. O GitHub Pages hospeda o site e registra o endereço IP de quem o visita, por segurança, qualquer que seja a sua escolha.',
        'O Cloudflare fica entre você e o site: recebe o endereço IP e os dados técnicos de cada acesso para entregar as páginas e protegê-las, e faz a medição de visitas descrita acima. Ele pode processar esses dados fora do Brasil.',
      ],
      itens: [] as string[],
    },
  ],
  escolha: {
    titulo: 'Sua escolha',
    texto: 'Ela fica guardada só neste navegador e pode mudar a qualquer momento. Recusar depois de ter aceitado encerra a gravação, mas não apaga o que já foi coletado: para isso, peça a exclusão.',
    atual: 'Resposta atual:',
  },
  direitos: {
    titulo: 'Seus direitos',
    texto: 'Para pedir confirmação, acesso, correção ou exclusão dos seus dados, ou se opor à medição, escreva para',
    anpd: 'Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).',
  },
};
