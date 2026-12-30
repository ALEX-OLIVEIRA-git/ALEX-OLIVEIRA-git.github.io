// ===== PROJETOS DO SITE =====
// Para adicionar um projeto, copie um bloco { ... }, cole onde quiser e troque os textos.
// A ordem aqui é a ordem na página.
//
//   destaque: true    ocupa uma tela inteira, com cor própria (deixe uns 3)
//   destaque: false   entra na lista "Mais projetos", que ocupa pouco espaço mesmo com muitos projetos
//
//   titulo, frase     obrigatórios; o resto pode ser apagado se não tiver
//   imagem            de preferência na proporção 16:9 (1200 x 675), dentro da pasta img/
//   objeto            desenho 3D: camera, page, bars, coin, calendar, robot, bubble, code ou envelope.
//                     Sem objeto, usa "code".
//   codigo            [texto do botão, nome do repositório, nome antigo (opcional)].
//                     O botão só aparece quando o repositório está público no GitHub.
//   contato           texto de um botão que abre um e-mail para você
//
// Atalho: um repositório público com o tópico "portfolio" no GitHub entra na lista sozinho.
var PROJETOS = [
  {
    destaque: true,
    titulo: "Vetrama: da foto ao vetor",
    frase: "Do celular do cliente à arte pronta para produzir: capachos e Wind Banners personalizados sem retrabalho.",
    texto: "O cliente fotografa a fachada, a placa ou o banner antigo e vê a arte da própria marca pronta, com letras nítidas e cores fiéis. Ele ajusta no navegador, aprova, e o fornecedor recebe tudo na medida certa.",
    tecnologias: "Python, Flask, OpenCV, Tesseract OCR, PostgreSQL e Docker",
    imagem: "img/vetrama.webp",
    descricaoDaImagem: "Página inicial do Vetrama: a foto de uma placa com o texto SUA MARCA vira um vetor reto e limpo.",
    objeto: "camera",
    contato: "Pedir uma demonstração"
  },
  {
    destaque: true,
    titulo: "Relatório de conversas do chatbot",
    frase: "Descubra onde o seu chatbot perde clientes e corrija primeiro o que mais pesa.",
    texto: "Envie o histórico de conversas e receba um relatório pronto para a reunião: as perguntas sem resposta, os momentos em que o cliente pediu um atendente e os assuntos em que o bot mais erra.",
    tecnologias: "Python",
    imagem: "img/relatorio-chatbot.webp",
    descricaoDaImagem: "Relatório com total de conversas, satisfação e a lista de mensagens que o chatbot mais deixou de entender.",
    objeto: "page",
    codigo: [
      ["Ver o código", "chatbot-conversation-report", "chatbot-insights"]
    ]
  },
  {
    destaque: true,
    titulo: "Reserva de salas de reunião",
    frase: "Fim das reuniões marcadas na mesma sala e no mesmo horário.",
    texto: "Veja a agenda do dia, escolha um horário livre e confirme. Cada horário tem um único dono, mesmo quando várias pessoas tentam reservar ao mesmo tempo.",
    tecnologias: "Java, Spring Boot, PostgreSQL, React e TypeScript",
    imagem: "img/reserva-salas.webp",
    descricaoDaImagem: "Agenda do dia com três salas de reunião, horários livres, ocupados e reservas da pessoa.",
    objeto: "calendar",
    codigo: [
      ["Código das telas", "meeting-room-booking-web", "room-booking-web"],
      ["Código do servidor", "meeting-room-booking", "room-booking-api"]
    ]
  },
  {
    destaque: false,
    titulo: "Controle de gastos pessoais",
    frase: "Saiba para onde vai cada real e veja quando um limite está perto de estourar.",
    texto: "Registre receitas e despesas, defina um limite por categoria e veja o mês de relance. Cada pessoa tem o próprio login, e os dados de uma conta nunca aparecem para outra.",
    tecnologias: "Java, Spring Boot, PostgreSQL, Next.js e TypeScript",
    imagem: "img/controle-gastos.webp",
    descricaoDaImagem: "Painel de gastos com receitas, despesas, saldo e gráficos por mês e por categoria.",
    objeto: "coin",
    codigo: [
      ["Código das telas", "expense-tracker-web", "personal-finance-web"],
      ["Código do servidor", "expense-tracker", "personal-finance-api"]
    ]
  },
  {
    destaque: false,
    titulo: "Painel do chatbot no Power BI",
    frase: "Acompanhe a qualidade do atendimento do seu chatbot em um só painel.",
    texto: "Quanto o bot entende, quantas conversas vão para um atendente e como está a satisfação, por canal e período. O painel está em construção, e a imagem é uma prévia do layout.",
    tecnologias: "Python, FastAPI, SQL e Power BI",
    imagem: "img/painel-chatbot.webp",
    descricaoDaImagem: "Prévia do painel com cinco indicadores, conversas por dia e conversas por canal.",
    objeto: "bars",
    codigo: [
      ["Ver o código", "chatbot-powerbi-dashboard", "chatbot-insights-api"]
    ]
  }
];
