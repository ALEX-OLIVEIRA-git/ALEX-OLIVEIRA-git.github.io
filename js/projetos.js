// ===== PROJETOS DO SITE =====
// Para adicionar um projeto, copie um bloco { ... }, cole onde quiser e troque os textos.
// A ordem aqui é a ordem na página.
//
//   destaque: true    ocupa uma tela inteira, com cor própria (deixe uns 3)
//   destaque: false   entra na lista "Mais projetos", que ocupa pouco espaço mesmo com muitos projetos
//   oculto: true      guarda o projeto aqui sem mostrar no site
//
//   id, titulo, frase obrigatórios (id sem espaço nem acento: vira o endereço projeto.html#id)
//   curto             nome curto para a barra de navegação e para o chatbot
//   imagem            de preferência na proporção 16:9 (1200 x 675), dentro da pasta img/
//   objeto            desenho 3D: camera, page, bars, coin, calendar, robot, bubble, code ou envelope.
//                     Sem objeto, usa "code".
//   demo              endereço de uma versão que o visitante pode testar
//   codigo            [texto do botão, nome do repositório, nome antigo (opcional)].
//                     O botão só aparece quando o repositório está público no GitHub.
//   contato           texto de um botão que abre um e-mail para você
//   caso              página "Ver como foi feito" (opcional). Cada parte tem um titulo e, se quiser,
//                     textos: ["...", "..."], itens: [["título", "texto"]] ou tabela: [["cabeçalho", ...], ["linha", ...]]
//
// Atalho: um repositório público com o tópico "portfolio" no GitHub entra na lista sozinho.
var PROJETOS = [
  {
    id: "vetrama",
    destaque: true,
    titulo: "Vetrama: da foto ao vetor",
    curto: "Vetrama",
    frase: "Do celular do cliente à arte pronta para produzir: capachos e Wind Banners personalizados sem retrabalho.",
    texto: "O cliente fotografa a fachada, a placa ou o banner antigo e vê a arte da própria marca pronta, com letras nítidas e cores fiéis. Ele ajusta no navegador, aprova, e o fornecedor recebe tudo na medida certa.",
    tecnologias: "Python, Flask, OpenCV, Tesseract OCR, PostgreSQL e Docker",
    imagem: "img/vetrama.webp",
    descricaoDaImagem: "Página inicial do Vetrama: a foto de uma placa com o texto SUA MARCA vira um vetor reto e limpo.",
    objeto: "camera",
    contato: "Pedir uma demonstração",
    caso: [
      { titulo: "O problema", textos: [
        "Quem encomenda um capacho ou um banner personalizado raramente tem o arquivo da própria marca. Manda uma foto do celular, torta e com sombra, e alguém precisa redesenhar tudo antes de produzir.",
        "O resto vira troca de mensagens: a medida que faltou, a letra errada, a versão que ninguém sabe se foi aprovada."
      ] },
      { titulo: "O caminho do pedido", itens: [
        ["O cliente envia a foto", "E informa o produto e a medida. Não precisa saber usar programa de desenho."],
        ["O sistema monta a arte", "Ele lê o que está escrito, encontra as cores e refaz tudo em vetor, que pode ser ampliado sem perder nitidez."],
        ["O cliente confere e ajusta", "Pode editar no navegador, trocar a foto e gerar de novo até ficar satisfeito."],
        ["O fornecedor recebe pronto", "Arquivos SVG e PDF em tamanho real, com o histórico de cada versão."]
      ] },
      { titulo: "Decisões que fizeram diferença", itens: [
        ["Reescrever o texto em vez de contornar a foto", "Contornar copia também a ondulação do tecido e a sombra. O sistema reconhece as palavras e as escreve de novo, com letras retas."],
        ["Nada vai para a produção sem o cliente confirmar", "Mesmo quando algo falha no meio, o pedido espera a confirmação. É uma regra do sistema, não um aviso na tela."],
        ["Sem instrução, fidelidade", "Se o cliente não pediu mudança, a arte segue a foto. O sistema não inventa detalhes."]
      ] },
      { titulo: "Como foi testado", textos: [
        "Mais de 200 testes automáticos conferem o sistema, da leitura da foto ao arquivo final. O caminho completo do pedido também foi percorrido num navegador."
      ] },
      { titulo: "O limite de hoje", textos: [
        "Foto pequena continua sendo foto pequena: abaixo de uns 500 pixels, detalhes finos se perdem. O melhor resultado vem do arquivo original ou de uma foto grande."
      ] }
    ]
  },
  {
    id: "relatorio",
    destaque: true,
    titulo: "Relatório de conversas do chatbot",
    curto: "Relatório de conversas",
    frase: "Descubra onde o seu chatbot perde clientes e corrija primeiro o que mais pesa.",
    texto: "Envie o histórico de conversas e receba um relatório pronto para a reunião: as perguntas sem resposta, os momentos em que o cliente pediu um atendente e os assuntos em que o bot mais erra.",
    tecnologias: "Python",
    imagem: "img/relatorio-chatbot.webp",
    descricaoDaImagem: "Relatório com total de conversas, satisfação e a lista de mensagens que o chatbot mais deixou de entender.",
    objeto: "page",
    codigo: [
      ["Ver o código", "chatbot-conversation-report", "chatbot-insights"]
    ],
    caso: [
      { titulo: "O problema", textos: [
        "Todo chatbot deixa perguntas sem resposta. Descobrir quais, lendo conversa por conversa, é um trabalho que se repete toda semana e termina quase sempre na mesma planilha.",
        "O relatório faz essa leitura e entrega a lista em ordem de importância."
      ] },
      { titulo: "O que ele mostra num exemplo", textos: [
        "Num histórico fictício de 600 conversas de um app de entregas, o bot não entendeu 96. Parece muita coisa para corrigir, mas cinco frases respondem por 74 delas:"
      ], tabela: [
        ["Frase que o bot não entendeu", "Vezes"],
        ["Meu reembolso ainda não caiu", "19"],
        ["Recebi o pedido errado", "17"],
        ["O cupom de desconto não funcionou", "15"],
        ["O entregador não encontrou meu endereço", "13"],
        ["Quero trocar o produto", "10"]
      ], depois: "Ensinar cinco assuntos novos atacaria 77% do que ficou sem resposta. É esse tipo de decisão que o relatório ajuda a tomar." },
      { titulo: "Decisões que fizeram diferença", itens: [
        ["Juntar o que é a mesma frase", "\"Não caiu!!\" e \"nao caiu\" contam juntas. Sem isso, a frase mais comum aparece picada e parece menos importante."],
        ["Desconfiar de respostas incertas", "Quando o bot respondeu com pouca certeza, a mensagem também entra na lista. O ponto de corte pode ser ajustado, porque cada plataforma mede certeza de um jeito."],
        ["Um arquivo só", "O relatório abre em qualquer navegador e pode ir por e-mail. Quem recebe não precisa instalar nada."]
      ] },
      { titulo: "Como foi testado", textos: [
        "São 38 testes automáticos. Se o arquivo de conversas tiver um erro, o relatório diz em qual linha ele está, em vez de parar no meio."
      ] },
      { titulo: "O limite de hoje", textos: [
        "Frases com o mesmo sentido, mas palavras diferentes, ainda aparecem separadas. Juntar por significado é o próximo passo."
      ] }
    ]
  },
  {
    id: "chatbot",
    destaque: true,
    titulo: "O chatbot deste site",
    curto: "Chatbot do site",
    frase: "Ele responde sobre o meu trabalho, lembra do assunto e admite quando não sabe.",
    texto: "É o ícone de conversa no canto da tela. Entende erros de digitação, pergunta de volta quando fica em dúvida e mostra como chegou a cada resposta. Tudo acontece no navegador: nada do que você digita é enviado.",
    tecnologias: "JavaScript, desenho de conversa e classificação de texto",
    imagem: "img/chatbot-site.webp",
    descricaoDaImagem: "Conversa com o chatbot: ele responde sobre a reserva de salas e continua no mesmo projeto na pergunta seguinte.",
    objeto: "robot",
    chat: "Conversar com ele",
    caso: [
      { titulo: "O problema", textos: [
        "Quem visita um portfólio tem uma pergunta específica e pouco tempo. E um analista de chatbots sem um chatbot para mostrar deixa a pergunta mais óbvia sem resposta.",
        "O desafio foi fazer um bot útil que também mostrasse o raciocínio por trás dele."
      ] },
      { titulo: "Como ele entende", itens: [
        ["Compara com exemplos", "Cada assunto tem frases de exemplo. O bot procura a mais parecida com a sua, dando mais peso às palavras que só aparecem naquele assunto."],
        ["Lembra da conversa", "Depois de falar do Vetrama, basta perguntar \"como foi testado?\". Sem um projeto na conversa, ele pergunta de qual."],
        ["Pergunta antes de chutar", "Quando dois assuntos ficam próximos, ele mostra as opções. Quando nada se parece, diz que não sabe e indica o e-mail."],
        ["Mostra o raciocínio", "Tocar em \"Entendi\", abaixo de cada frase, revela o assunto, a semelhança e os erros de digitação corrigidos."]
      ] },
      { titulo: "O que os testes mostraram", textos: [
        "A primeira versão respondia uma frase por vez e errava com segurança. Com 50 perguntas que nenhuma das duas versões tinha visto, o resultado foi este:"
      ], tabela: [
        ["Resultado em 50 perguntas novas", "Antes", "Agora"],
        ["Respondeu certo", "8", "33"],
        ["Perguntou de volta com a opção certa", "0", "5"],
        ["Não respondeu ou não ajudou", "21", "8"],
        ["Respondeu errado", "21", "4"]
      ], depois: "Os acertos subiram de 8 para 33 e os erros caíram de 21 para 4. Parte da diferença vem dos detalhes dos projetos, que a primeira versão não conhecia. O número que mais importa é o dos erros: uma resposta errada dita com segurança custa mais confiança do que um \"não sei\"." },
      { titulo: "Decisões que fizeram diferença", itens: [
        ["Respostas prontas, sem IA generativa", "Num site que fala de uma pessoa real, inventar uma informação seria pior do que não responder."],
        ["Uma fonte só", "O que ele diz de cada projeto vem do mesmo texto destas páginas. Projeto novo no site já entra na conversa."],
        ["Reconhecer o que é de fora", "Piada, clima e receita de bolo têm um assunto próprio, para o bot não forçar uma resposta parecida."],
        ["Assuntos delicados vão para uma pessoa", "Salário, proposta e disponibilidade não são decididos pelo bot. Ele passa o e-mail."]
      ] },
      { titulo: "O que eu mediria com mais visitas", textos: [
        "Quantas perguntas ficam sem resposta, quais se repetem e quantas conversas terminam em contato. Hoje a conversa some quando a aba é fechada, então essa medição só viria com o aviso e a permissão de quem visita."
      ] }
    ]
  },
  {
    id: "salas",
    destaque: false,
    titulo: "Reserva de salas de reunião",
    curto: "Reserva de salas",
    frase: "Fim das reuniões marcadas na mesma sala e no mesmo horário.",
    texto: "Veja a agenda do dia, escolha um horário livre e confirme. Cada horário tem um único dono, mesmo quando várias pessoas tentam reservar ao mesmo tempo.",
    tecnologias: "Java, Spring Boot, PostgreSQL, React e TypeScript",
    imagem: "img/reserva-salas.webp",
    descricaoDaImagem: "Agenda do dia com três salas de reunião, horários livres, ocupados e reservas da pessoa.",
    objeto: "calendar",
    demo: "demo/salas/",
    codigo: [
      ["Código das telas", "meeting-room-booking-web", "room-booking-web"],
      ["Código do servidor", "meeting-room-booking", "room-booking-api"]
    ],
    caso: [
      { titulo: "O problema", textos: [
        "Duas pessoas olham a agenda, veem a mesma sala livre às 10h e clicam juntas. Se o sistema só confere se está livre e depois grava, os dois pedidos passam pela conferência e a sala fica com dois donos."
      ] },
      { titulo: "Como foi resolvido", itens: [
        ["Uma fila por sala", "Quem chega primeiro segura a sala por um instante. O segundo pedido espera, confere de novo e já encontra o horário ocupado. Salas diferentes não esperam umas pelas outras."],
        ["Uma segunda barreira no banco de dados", "Se um erro no código pular a fila, o próprio banco recusa duas reservas no mesmo horário."],
        ["Um não que ajuda", "Quem perde a disputa vê quais horários estão ocupados e pode escolher outro."]
      ] },
      { titulo: "A prova", textos: [
        "Para ter certeza de que o problema existia, desliguei as proteções uma a uma e disparei pedidos simultâneos para o mesmo horário:"
      ], tabela: [
        ["Situação", "Pedidos juntos", "Reservas criadas"],
        ["Sistema completo", "20", "1"],
        ["Sem a fila, só com a barreira do banco", "20", "1"],
        ["Sem nenhuma das duas", "10", "10"]
      ], depois: "Sem as proteções, os dez pedidos viraram dez reservas da mesma sala. Além disso, 51 testes automáticos cobrem o servidor e 30 cobrem as telas." },
      { titulo: "O limite de hoje", textos: [
        "O sistema ainda não envia convites por e-mail nem se conecta à agenda do Google ou do Outlook."
      ] }
    ]
  },
  {
    id: "gastos",
    destaque: false,
    titulo: "Controle de gastos pessoais",
    curto: "Controle de gastos",
    frase: "Saiba para onde vai cada real e veja quando um limite está perto de estourar.",
    texto: "Registre receitas e despesas, defina um limite por categoria e veja o mês de relance. Cada pessoa tem o próprio login, e os dados de uma conta nunca aparecem para outra.",
    tecnologias: "Java, Spring Boot, PostgreSQL, Next.js e TypeScript",
    imagem: "img/controle-gastos.webp",
    descricaoDaImagem: "Painel de gastos com receitas, despesas, saldo e gráficos por mês e por categoria.",
    objeto: "coin",
    demo: "demo/gastos/",
    codigo: [
      ["Código das telas", "expense-tracker-web", "personal-finance-web"],
      ["Código do servidor", "expense-tracker", "personal-finance-api"]
    ],
    caso: [
      { titulo: "O problema", textos: [
        "Anotar gastos é fácil. Difícil é perceber, no meio do mês, que uma categoria está perto de passar do combinado. O painel responde a isso na primeira tela."
      ] },
      { titulo: "Decisões que fizeram diferença", itens: [
        ["Dinheiro contado em centavos", "Em muitos programas, 0,1 + 0,2 não dá exatamente 0,3. Por isso o painel soma centavos inteiros e só mostra em reais no final."],
        ["Uma conta não descobre nada da outra", "Tentar abrir o registro de outra pessoa dá a mesma resposta de um registro que não existe."],
        ["Gráficos que todos conseguem ler", "As cores foram escolhidas para quem tem daltonismo, e cada gráfico pode ser visto como tabela."],
        ["Uma demonstração fiel", "Sem servidor, as telas funcionam com dados fictícios e com as mesmas regras do sistema completo."]
      ] },
      { titulo: "Como foi testado", textos: [
        "São 42 testes automáticos no servidor e 42 nas telas, que usam o painel como uma pessoa: entram, lançam um gasto, corrigem e apagam."
      ] },
      { titulo: "O limite de hoje", textos: [
        "Os lançamentos são digitados. O sistema não se conecta a bancos nem importa extratos."
      ] }
    ]
  },
  {
    id: "painel",
    oculto: true, // volta ao site quando o painel estiver montado no Power BI, com imagem real
    destaque: false,
    titulo: "Painel do chatbot no Power BI",
    curto: "Painel no Power BI",
    frase: "Acompanhe a qualidade do atendimento do seu chatbot em um só painel.",
    texto: "Quanto o bot entende, quantas conversas vão para um atendente e como está a satisfação, por canal e período.",
    tecnologias: "Python, FastAPI, SQL e Power BI",
    imagem: "img/painel-chatbot.webp",
    descricaoDaImagem: "Prévia do painel com cinco indicadores, conversas por dia e conversas por canal.",
    objeto: "bars",
    codigo: [
      ["Ver o código", "chatbot-powerbi-dashboard", "chatbot-insights-api"]
    ]
  }
];
