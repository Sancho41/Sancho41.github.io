// Jornada Justa, página de produto e design.
import jornada from './jornada';

export default {
  titulo: 'Jornada Justa, produto e design · Gabriel Sancho',
  descricao: 'Como o produto e o design do Jornada Justa foram definidos.',
  abertura: {
    titulo: 'Onde a autonomia não bastou',
    resumo: 'Também deixei com a IA a pesquisa para encontrar o produto e a criação da interface. Foram as partes mais fracas: a pesquisa ficou rasa, e o app não deixa claro o que é cada coisa na tela.',
  },
  pesquisa: {
    rotulo: '01-ideacao.md · 02-tendencias.md',
    titulo: 'Como a IA chegou ao produto',
    introducao: 'Os dois documentos que levaram à ideia são do mesmo dia, 19/11.',
    etapas: [
      { numero: '01', titulo: '15 ideias', texto: 'Geradas em três perspectivas: produto, design e engenharia' },
      { numero: '02', titulo: '3 analisadas', texto: 'Escalas, timer e controle de horas. As três estavam saturadas no mercado global' },
      { numero: '03', titulo: 'Cerca de 60 apps', texto: 'Páginas da Play Store lidas no navegador: downloads, nota e última atualização' },
      { numero: '04', titulo: '8 temas', texto: 'Tendências cruzadas com a loja. O fim da escala 6x1 foi o escolhido' },
    ],
  },
  lacunas: {
    rotulo: 'avaliação da pesquisa',
    titulo: 'Por que achei a pesquisa fraca',
    introducao: 'Ela encontrou uma brecha na loja, mas não mostrou que havia um problema a resolver para alguém.',
    itens: [
      { titulo: 'Nenhum usuário ouvido', texto: 'O documento de produto admite que não há dados de uso, testes com usuários nem depoimentos' },
      { titulo: 'Uma única lente', texto: 'A concorrência foi medida só pela Play Store, com downloads em faixas e sem volume de busca' },
      { titulo: 'Demanda presumida', texto: 'A falta de um líder local foi lida como oportunidade, sem testar se as pessoas queriam o app' },
      { titulo: 'Contexto inferido', texto: 'A situação de uso do trabalhador está marcada como inferência no próprio documento' },
    ],
    citacao: '“Isso funcionou e pode ser repetido igual.”',
    autor: 'A IA no papel de PO, na retrospectiva, sobre a etapa de descoberta. Minha avaliação foi a oposta.',
  },
  interface: {
    rotulo: 'design/redesign/diagnostico.md',
    titulo: 'A interface melhorou, mas não ficou clara',
    introducao: 'Depois da primeira versão, pedi um redesign. Ele corrigiu os problemas mais visíveis. O entendimento de cada elemento continuou ruim.',
    antes: { rotulo: '22/11 · antes', texto: 'Sem as horas da semana', alt: 'Primeira versão do calendário, em modo escuro, sem as horas da semana' },
    depois: { rotulo: '24/11 · depois', texto: 'A resposta foi para o topo', alt: 'Calendário depois do redesign, com 40 de 44 horas no topo' },
    primeiraVersao: {
      titulo: 'O que faltava na primeira versão',
      nota: 'Da revisão de design feita por um agente em 22/11, que deu média 27 de 40 às telas e 24 ao calendário.',
      itens: [
        { titulo: 'Sem a resposta principal', texto: 'O calendário não mostrava se as horas da semana cabiam na lei, que era a promessa do app' },
        { titulo: 'Estados parecidos', texto: 'No modo escuro, trabalho e folga tinham contraste de 1,19:1 entre si' },
        { titulo: 'Rótulos difíceis', texto: 'Textos de 10 sp e abreviados, como “Trab.”, na informação mais importante' },
        { titulo: 'Sem tela larga', texto: 'Uma coluna só, embora o produto prometesse também a web' },
      ],
    },
    poucoClaro: {
      titulo: 'O que continuou pouco claro',
      itens: [
        { titulo: '“Semana de transição” e “sem veredito”', texto: 'Termos de regra no lugar de uma resposta direta para o trabalhador' },
        { titulo: 'A barra com 40, 42 e 44', texto: 'Três marcas quase sobrepostas, com números que se juntam e são difíceis de ler' },
        { titulo: '“Primeiro dia de trabalho do ciclo”', texto: 'Pede que a pessoa pense na escala como um ciclo, e não na rotina dela' },
        { titulo: 'Símbolos do calendário', texto: 'Sol, contorno tracejado e lua dependem de uma legenda que fica abaixo da dobra' },
      ],
    },
  },
  aprendizados: {
    rotulo: 'o que isso mostrou',
    titulo: 'O que levo dessa parte',
    introducao: 'A IA entregou um app que funciona. Decidir se ele era o app certo, e se dava para entendê-lo, continuou sendo trabalho humano.',
    itens: [
      { titulo: 'Construir não é descobrir', texto: 'Com autonomia, a IA avançou rápido no código. Na descoberta do produto, ficou na superfície' },
      { titulo: 'A IA não pesou os limites', texto: 'Ela registrou as limitações da pesquisa e, mesmo assim, recomendou repeti-la igual' },
      { titulo: 'Clareza precisa de gente', texto: 'Checklists pegaram contraste e tamanho de fonte. Nenhum mostrou se a tela era compreendida' },
    ],
  },
  proximo: jornada.proximo,
};
