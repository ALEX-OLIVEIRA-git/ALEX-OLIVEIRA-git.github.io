// O que o chatbot sabe. Para ensinar algo novo, mexa só neste arquivo:
//   - acrescente frases em "ex" (o jeito como as pessoas perguntam) ou crie outro assunto em ASSUNTOS;
//   - "say" pode ter uma ou mais versões da resposta, e "chips" são os botões que aparecem depois dela.
// Os projetos não precisam de nada aqui: o bot lê js/projetos.js e responde sobre problema, testes, limites etc.
// Confira o resultado com: node testes/bot.js
var BOT_DADOS = (function () {
  var MAIL = '<a href="mailto:oliveira.alex.art@outlook.com">oliveira.alex.art@outlook.com</a>';
  var LINKEDIN = '<a href="https://www.linkedin.com/in/oalexrs/">LinkedIn</a>';

  var ASSUNTOS = [
    { id: "saudacao", nome: "saudação", ex: ["oi", "oii", "oie", "olá", "bom dia", "boa tarde", "boa noite", "oi tudo bem", "tudo bem", "como vai", "e aí", "opa", "salve", "hello", "hi"],
      say: ["Oi! O que você quer saber sobre o Alex?", "Olá! Posso falar dos projetos, da experiência ou de como contratar o Alex."],
      chips: ["Quais são os projetos?", "Qual é a experiência dele?", "Sou recrutador"] },
    { id: "ajuda", nome: "o que o bot sabe", ex: ["ajuda", "o que você sabe", "o que você sabe responder", "o que posso perguntar", "o que você faz", "quais assuntos você conhece", "menu", "opções", "não sei o que perguntar", "não entendi nada", "estou perdido", "com o que você pode me ajudar", "help"],
      say: ["Eu sei falar de:<ul><li>cada projeto: problema, decisões, testes, limites, demonstração e código</li><li>experiência, formação e ferramentas do Alex</li><li>currículo, contato e propostas</li></ul>Escreva do seu jeito ou escolha um começo:"],
      chips: ["Quais são os projetos?", "Qual é a experiência dele?", "Que ferramentas ele usa?", "Como entro em contato?"] },
    { id: "projetos", nome: "projetos", ex: ["quais são os projetos", "me mostra os projetos", "o que você já fez", "o que ele já construiu", "ver portfólio", "trabalhos realizados", "que sistemas ele criou", "lista de projetos", "quantos projetos ele tem", "outros projetos", "tem mais projetos", "exemplos de trabalho", "conta dos projetos", "o que ele já desenvolveu"], especial: "projetos" },
    { id: "melhor", nome: "por onde começar", ex: ["qual o melhor projeto", "qual projeto você recomenda", "por onde eu começo", "qual o projeto principal", "qual projeto ver primeiro", "projeto mais importante", "o que tem de mais interessante", "qual o mais legal", "qual trabalho mais impressionante", "qual projeto mais difícil", "tenho pouco tempo o que devo ver", "tenho um minuto o que eu vejo"],
      say: ["Depende do que você procura:<ul><li><b>Produto completo:</b> Vetrama, da foto do cliente à arte pronta</li><li><b>Chatbots e dados:</b> relatório de conversas</li><li><b>Problema técnico difícil:</b> reserva de salas, que aguenta 20 pedidos no mesmo instante</li></ul>"],
      chips: ["Me fala do Vetrama", "Me fala do relatório de conversas", "Me fala da reserva de salas"] },
    { id: "testar", nome: "demonstrações", ex: ["posso testar algum projeto", "tem algo para testar", "quais projetos têm demonstração", "quero ver funcionando", "tem demo", "quais estão no ar", "tem algum sistema rodando para mexer", "dá para usar algum sistema", "o que dá para testar aqui"], especial: "demos" },
    { id: "recrutador", nome: "visita de recrutador", ex: ["sou recrutador", "sou recrutadora", "trabalho com rh", "sou do rh", "estou analisando candidatos", "resumo do alex para recrutador", "me dá um resumo do alex", "resumo profissional", "por que contratar o alex", "por que devo contratar", "resumo da carreira", "por que eu deveria contratar ele", "quais os pontos fortes dele", "qual o diferencial dele"],
      say: ['Em 30 segundos:<ul><li>Analista de chatbots na Edenred desde 2022, com IBM Watson Assistant</li><li>Cuida da conversa inteira: desenha, treina, testa, mede e corrige</li><li>Estuda Análise e Desenvolvimento de Sistemas na Unisinos e constrói projetos em Java e Python</li></ul>O detalhe está no <a href="curriculo-alex-de-oliveira.pdf" download>currículo em PDF</a>.'],
      chips: ["Qual projeto ver primeiro?", "O que ele faz com chatbots?", "Como entro em contato?"] },
    { id: "experiencia", nome: "experiência", ex: ["qual a experiência dele", "qual a sua experiência", "onde você trabalha", "onde ele trabalha", "onde trabalha atualmente", "onde ele trabalhou", "com o que você trabalha hoje", "qual é o cargo dele", "há quanto tempo trabalha com chatbots", "desde quando trabalha com chatbots", "tempo de mercado", "função dele na empresa", "quantos anos de experiência", "experiência profissional", "em que empresa", "me fala da vida profissional", "em que área atua", "há quantos anos está na edenred", "primeiro emprego dele", "carreira dele", "trabalho atual", "emprego", "histórico profissional", "trajetória profissional", "trajetória do alex", "trabalhou em outras empresas", "empresas anteriores", "empregos anteriores", "é júnior ou sênior", "me fala da carreira", "edenred", "o que ele faz na edenred", "fala da edenred"],
      say: ['Desde 2022 ele é analista de chatbots na Edenred: cria fluxos, treina o bot, lê as conversas e acompanha satisfação e transbordo. Antes, de 2018 a 2020, foi estagiário técnico na Getnet. <a href="index.html#experiencia">Ver a experiência</a>'],
      chips: ["O que ele fazia na Getnet?", "O que ele faz com chatbots?", "Quero o currículo"] },
    { id: "getnet", nome: "Getnet", ex: ["o que ele fazia na getnet", "getnet", "estágio na getnet", "trabalhou com incidentes", "experiência em noc", "monitoramento de incidentes", "onde fez estágio", "o que aprendeu no estágio", "estágio"],
      say: ["Na Getnet, de 2018 a 2020, ele monitorava incidentes no NOC: avaliava impacto e urgência, encaminhava para a equipe certa e acompanhava até o serviço voltar ao normal."],
      chips: ["E na Edenred?", "Qual é a formação dele?"] },
    { id: "chatbots", nome: "trabalho com chatbots", ex: ["o que faz um analista de chatbots", "o que ele faz com chatbots", "como ele melhora um chatbot", "sabe treinar chatbot", "conhece watson assistant", "ibm watson", "trabalha com inteligência artificial", "trabalha com ia", "entende de ia", "o que é curadoria de conversas", "experiência com nlu", "sabe criar intenções e entidades", "como ele treina o bot", "sabe criar fluxos de conversa", "como descobre o que o bot errou", "ux writing", "ele escreve as mensagens do chatbot"],
      say: ["O trabalho dele segue um ciclo:<ul><li>desenhar os caminhos da conversa e escrever as falas</li><li>ensinar o bot com exemplos de como as pessoas falam</li><li>ler o que ficou sem resposta e corrigir</li><li>acompanhar satisfação e transbordo</li></ul>No dia a dia, usa o IBM Watson Assistant."],
      chips: ["Me fala do relatório de conversas", "Como você funciona?", "Tenho um chatbot para melhorar"] },
    { id: "cliente", nome: "chatbot para melhorar", ex: ["tenho um chatbot para melhorar", "meu chatbot não funciona bem", "o chatbot da minha empresa responde errado", "meu bot do whatsapp trava", "ele arruma chatbot", "bot vive travando", "meu bot não entende os clientes", "quero criar um chatbot para minha empresa", "quero um chatbot para meu restaurante", "preciso de um chatbot", "preciso de um bot para minha loja", "fazer um bot para meu negócio", "vocês fazem chatbot", "ajuda com meu chatbot", "como melhorar meu atendimento automático"],
      say: ["O primeiro passo costuma ser descobrir o que o bot não entende. O relatório de conversas do Alex faz isso: num exemplo fictício, cinco frases explicavam 77% das falhas. Para falar do seu caso, escreva para " + MAIL + "."],
      chips: ["Me fala do relatório de conversas", "O que ele faz com chatbots?"] },
    { id: "tecnologias", nome: "ferramentas", ex: ["quais tecnologias ele usa", "que linguagens você sabe", "que ferramentas ele usa", "quais ferramentas domina", "sabe programar", "ele programa", "qual a stack dele", "conhecimentos técnicos", "habilidades", "competências", "hard skills", "sabe banco de dados", "ferramentas de dados e bi", "quais programas usa no trabalho", "sabe fazer dashboards", "ele é programador"],
      say: ['Por área:<ul><li><b>Chatbots:</b> IBM Watson Assistant, intenções, entidades e UX Writing</li><li><b>Dados:</b> Power BI, Tableau, Looker e Excel</li><li><b>Desenvolvimento:</b> Java, Python e Git, nos projetos deste site</li></ul>Pode perguntar por uma específica.'],
      chips: ["Onde ele usou Java?", "Ele sabe Python?", "E Power BI?"] },
    { id: "formacao", nome: "formação", ex: ["o que ele estuda", "o que você estuda", "qual a formação dele", "faz faculdade de quê", "em que universidade estuda", "qual curso ele faz", "já se formou", "tem diploma", "em que ano da faculdade está", "tem graduação", "tem ensino superior", "faculdade completa", "nível superior", "unisinos", "quando se forma", "tem curso técnico", "tem certificado", "cursos complementares", "tem curso de informática"],
      say: ['Ele cursa Análise e Desenvolvimento de Sistemas na Unisinos desde 2025. Antes fez o curso técnico em informática, de 1.200 horas. <a href="index.html#experiencia">Ver a formação</a>'],
      chips: ["Qual é a experiência dele?", "Ele fala inglês?", "Quero o currículo"] },
    { id: "ingles", nome: "inglês", ex: ["ele fala inglês", "você fala inglês", "qual o nível de inglês", "sabe inglês", "sabe outra língua", "consegue conversar em inglês", "fala outro idioma", "quais idiomas ele fala", "qual idioma ele domina", "do you speak english", "fala espanhol"],
      say: ["No currículo consta um ano de curso de inglês. Sobre o nível hoje, ou outros idiomas, é melhor perguntar a ele: " + MAIL + "."],
      chips: ["Quero o currículo", "Qual é a formação dele?"] },
    { id: "curriculo", nome: "currículo", ex: ["quero o currículo", "baixar currículo", "tem cv em pdf", "me manda o cv", "currículo", "cv", "currículo atualizado", "curriculum vitae", "onde baixo o currículo", "onde vejo o currículo", "ver currículo"],
      say: ['Aqui está: <a href="curriculo-alex-de-oliveira.pdf" download>baixar o currículo em PDF</a>.'],
      chips: ["Como entro em contato?", "Qual projeto ver primeiro?"] },
    { id: "contato", nome: "contato", ex: ["como entro em contato", "como faço para falar com ele", "como falo com ele", "falar com ele", "me ajuda a falar com ele", "qual o email dele", "qual o seu email", "quero falar com o alex", "quero falar com uma pessoa", "falar com atendente", "falar com humano", "tem linkedin", "como te chamo para conversar", "me passa o contato", "contato", "mandar mensagem para ele", "melhor jeito de falar com ele", "melhor forma de contato", "quero conversar com ele", "tem instagram", "qual o github dele"],
      say: ["Escreva para " + MAIL + " ou chame no " + LINKEDIN + '. Os códigos públicos ficam no <a href="https://github.com/ALEX-OLIVEIRA-git">GitHub</a>.'],
      chips: ["Quero o currículo", "Tenho uma vaga"] },
    { id: "telefone", nome: "telefone", ex: ["qual o telefone", "tem whatsapp", "ele responde no whatsapp", "me passa o whats", "número de celular", "posso ligar para ele", "zap"],
      say: ["O telefone não fica no site. Escreva para " + MAIL + " ou chame no " + LINKEDIN + ", e ele combina com você."],
      chips: ["Quero o currículo", "Qual é a experiência dele?"] },
    { id: "proposta", nome: "proposta de trabalho", ex: ["tenho uma vaga", "temos uma vaga de analista de chatbot", "vaga de emprego", "vaga aberta na minha empresa", "estou contratando programador", "tenho uma oportunidade", "está disponível para trabalhar", "quero te contratar", "quero contratar o alex", "faz freelance", "faz freela", "faz trabalho por fora", "ele tem interesse em uma vaga", "estamos contratando", "aceita propostas", "fazer uma proposta de emprego", "proposta de trabalho", "está procurando emprego", "quando pode começar", "trabalha remoto", "aceita home office", "aceita se mudar", "aceita trabalho presencial", "topa trabalhar presencial", "é clt ou pj", "agendar entrevista", "marcar uma entrevista"],
      say: ["Que bom! Disponibilidade e formato de trabalho é ele quem responde. Escreva para " + MAIL + " contando a vaga, e se puder diga se é remoto ou presencial."],
      chips: ["Quero o currículo", "Me dá um resumo do Alex"] },
    { id: "valor", nome: "valores", ex: ["quanto custa", "quanto custa um projeto", "quanto custa um chatbot", "qual o preço", "quanto ele cobra", "qual a pretensão salarial", "quanto ele ganha", "salário", "orçamento de um projeto", "valor do serviço", "quanto fica para fazer um sistema", "quanto sai um site", "faz orçamento"],
      say: ["Valores eu não respondo, porque dependem de cada caso. Escreva para " + MAIL + " contando o que você precisa."],
      chips: ["Me dá um resumo do Alex", "Quais são os projetos?"] },
    { id: "quem", nome: "quem é o Alex", ex: ["quem é o alex", "um pouco de quem é o alex", "quem é ele", "me fala sobre o alex", "fale sobre o alex", "o que o alex faz da vida", "qual o nome dele", "se apresente", "sobre o alex", "o que o alex faz", "conte sobre você alex", "alex de oliveira"],
      say: ['O Alex trabalha com chatbots e IA conversacional desde 2022, estuda desenvolvimento e junta as duas coisas nos projetos deste site. <a href="index.html#sobre">Ler mais</a>'],
      chips: ["Qual é a experiência dele?", "Quais são os projetos?", "Onde ele mora?"] },
    { id: "local", nome: "localização", ex: ["onde ele mora", "onde você mora", "de onde ele é", "em que cidade", "de que região do brasil", "qual estado", "é de porto alegre", "fica em são paulo", "campo bom"],
      say: ["Ele é de Campo Bom, no Rio Grande do Sul."],
      chips: ["Aceita trabalho remoto?", "Como entro em contato?"] },
    { id: "pessoal", nome: "vida pessoal", ex: ["quantos anos ele tem", "qual a idade dele", "ele é casado", "tem filhos", "tem namorada", "qual o signo dele", "qual time ele torce", "qual a religião dele"],
      say: ["Isso é da vida pessoal dele, então fico só no trabalho. Posso contar da experiência ou dos projetos."],
      chips: ["Qual é a experiência dele?", "Quais são os projetos?"] },
    { id: "bot", nome: "como o bot funciona", ex: ["como você funciona", "você é um robô", "como esse chatbot foi feito", "quem fez você", "quem te criou", "quem te programou", "quem te desenvolveu", "você é uma ia", "isso é uma inteligência artificial", "estou falando com uma pessoa de verdade", "estou falando com um robô", "é um bot", "usa chatgpt", "você é uma pessoa", "você é humano", "tem alguém aí", "você tem nome", "humano ou máquina", "qual o seu nome", "quem é você", "como você entende o que eu escrevo", "você aprende com as conversas"],
      say: ['Sou um robô feito pelo Alex. Comparo a sua frase com exemplos de cada assunto, lembro do projeto de que estávamos falando e pergunto quando fico em dúvida. As respostas já vêm prontas, sem IA generativa. Toque em "Entendi" abaixo das suas frases para ver o raciocínio. <a href="projeto.html#chatbot">Ver como fui feito</a>'],
      chips: ["Por que não usa IA generativa?", "O que você guarda de mim?", "Como você foi testado?"] },
    { id: "semia", nome: "por que não usa IA generativa", ex: ["por que não usa ia generativa", "por que não usa chatgpt", "por que não é uma ia de verdade", "não seria melhor usar gpt"],
      say: ["Porque aqui eu falo de uma pessoa real, e inventar uma informação seria pior do que dizer que não sei. Com respostas prontas, eu só digo o que já estava escrito."],
      chips: ["Como você funciona?", "O que você guarda de mim?"] },
    { id: "privacidade", nome: "privacidade", ex: ["o que você guarda de mim", "minhas mensagens são salvas", "isso é seguro", "minha conversa é privada", "vocês guardam meus dados", "o alex lê essa conversa", "privacidade", "lgpd", "alguém vê o que eu escrevo", "você salva o que eu digito", "o que eu digito fica gravado", "com quem ficam os dados que eu mando"],
      say: ["Nada sai do seu navegador. A conversa fica só nesta aba, para continuar quando você muda de página, e some quando ela é fechada. Por isso o Alex não vê o que você escreve aqui: para falar com ele, use " + MAIL + "."],
      chips: ["Como você funciona?", "Como entro em contato?"] },
    { id: "obrigado", nome: "agradecimento", ex: ["obrigado", "obrigada", "valeu", "muito obrigado pela ajuda", "brigado", "vlw", "agradeço", "ajudou muito"],
      say: ["Eu que agradeço a visita!", "Por nada! Se lembrar de mais alguma coisa, é só escrever."],
      chips: ["Como entro em contato?", "Quero o currículo"] },
    { id: "elogio", nome: "elogio", ex: ["muito bom", "legal gostei", "gostei do portfólio", "gostei do site", "que legal", "parabéns pelo site", "site bonito", "site criativo", "adorei", "ficou ótimo", "show", "top", "muito massa"],
      say: ["Que bom que gostou! O Alex vai gostar de saber: " + MAIL + "."],
      chips: ["Como o site foi feito?", "Como entro em contato?"] },
    { id: "site", nome: "como o site foi feito", ex: ["como o site foi feito", "quem fez o site", "quem desenhou o site", "usou template no site", "como esse site foi criado", "que tecnologia usa no site", "o site usa three js", "como fez os blocos 3d", "essa animação 3d foi feita como"],
      say: ["O site é HTML, CSS e JavaScript, sem modelo pronto. Os blocos 3D usam a biblioteca three.js: são sempre os mesmos cubos, que se rearranjam em cada tela."],
      chips: ["Como você funciona?", "Quais são os projetos?"] },
    { id: "tchau", nome: "despedida", ex: ["tchau", "até mais", "até logo", "falou", "adeus", "era só isso", "só isso mesmo"],
      say: ["Até mais! Se quiser continuar com o Alex, o e-mail é " + MAIL + "."], chips: [] },
    // Assuntos de fora, para o bot reconhecer que não é com ele em vez de forçar uma resposta
    { id: "fora", nome: "assunto de fora", ex: ["conta uma piada", "me conta uma história", "me recomenda um filme", "toca uma música", "qual a capital da frança", "quem é o presidente do brasil", "que horas são", "que dia é hoje", "vai chover amanhã", "previsão do tempo", "cotação do dólar", "receita de bolo", "como faço pão", "me ajuda com o dever de matemática", "quanto é dois mais dois", "traduz essa frase", "quem ganhou o jogo", "qual o melhor time do mundo", "comprar um celular", "comprar passagem", "pedir uma pizza", "me indica um restaurante", "quem descobriu o brasil", "faz um poema", "qual o sentido da vida", "notícias de hoje", "como está o trânsito", "o que você acha da política", "qual o seu filme favorito", "escreve um texto para mim", "escreve um código para mim"],
      say: ["Disso eu não entendo. Só sei falar do trabalho do Alex, e aí posso ajudar bastante:", "Essa fica fora do que me ensinaram. Que tal um destes?"],
      chips: ["Quais são os projetos?", "Qual é a experiência dele?", "O que você sabe?"] },
    { id: "ofensa", nome: "reclamação", ex: ["você é burro", "que bot ruim", "não serve para nada", "bot inútil", "que droga", "você não entende nada", "idiota"],
      say: ["Desculpe, não ajudei. Escolha um assunto abaixo ou fale direto com o Alex: " + MAIL + "."],
      chips: ["O que você sabe?", "Quais são os projetos?"] }
  ];

  // Perguntas que só fazem sentido para um projeto. O texto da resposta vem de js/projetos.js.
  var ASPECTOS = [
    { id: "oque", nome: "o que é", pergunta: "O que é?", ex: ["o que é", "me fala", "como funciona", "para que serve", "me explica", "quero saber mais", "me conta", "conte mais", "detalhes", "o que faz", "mais sobre", "sobre", "resumo"] },
    { id: "problema", nome: "problema que resolve", pergunta: "Que problema resolve?", parte: /problema/i, ex: ["que problema resolve", "qual o problema", "por que foi criado", "por que ele fez", "qual o objetivo", "de onde veio a ideia", "para quem é", "quem usa", "qual a dor do cliente", "motivação"] },
    { id: "decisoes", nome: "decisões", pergunta: "Como foi feito?", parte: /decis|resolvido|como ele entende/i, ex: ["como foi feito", "como ele fez", "quais decisões tomou", "qual foi a solução", "como foi resolvido", "como foi construído", "como foi desenvolvido", "o que foi difícil", "quais os desafios", "maior dificuldade", "como resolveu", "como evita conflito", "como impede erro"] },
    { id: "testes", nome: "testes", pergunta: "Como foi testado?", parte: /testad|prova|testes/i, ex: ["como foi testado", "tem testes", "quantos testes tem", "testes automáticos", "como garante que funciona", "é confiável", "como sabe que funciona", "tem prova", "qualidade"] },
    { id: "limites", nome: "limites", pergunta: "Quais são os limites?", parte: /limite|mediria/i, ex: ["quais são os limites", "o que falta", "quais as limitações", "o que não faz", "se conecta com outro sistema", "se integra com banco", "funciona com google agenda", "se conecta com outlook", "qual o próximo passo", "o que pode melhorar", "pontos fracos", "defeitos", "está pronto", "tem algum problema conhecido"] },
    { id: "tecnologia", nome: "tecnologias", pergunta: "Que tecnologias usa?", ex: ["que tecnologias usa", "feito em que linguagem", "qual linguagem", "qual a stack", "quais ferramentas usou", "qual banco de dados", "qual framework", "foi feito com o quê"] },
    { id: "demo", nome: "demonstração", pergunta: "Dá para testar?", ex: ["dá para testar", "tem demonstração", "posso testar", "tem demo", "quero testar", "quero ver funcionando", "está no ar", "qual o link", "onde acesso", "posso usar", "como acesso", "abrir", "me mostra"] },
    { id: "codigo", nome: "código", pergunta: "Tem o código?", ex: ["tem o código", "ver o código", "código aberto", "está no github", "open source", "posso ver o código fonte", "qual o repositório"] }
  ];

  // Nomes que as pessoas usam para cada projeto, além do título
  var APELIDOS = {
    vetrama: ["vetrama", "capacho", "capachos", "wind banner", "wind banners", "foto em vetor", "foto ao vetor", "vetorizar", "vetorizacao"],
    relatorio: ["relatorio de conversas", "relatorio do chatbot", "relatorio de chatbot", "relatorio", "analise de conversas", "perguntas sem resposta"],
    chatbot: ["chatbot do site", "chatbot deste site", "chatbot desse site", "este chatbot", "desse chatbot", "deste chatbot", "desse bot", "esse chatbot", "este bot", "esse bot", "bot do site"],
    salas: ["reserva de salas de reuniao", "reserva de salas", "reserva de sala", "reservas de salas", "reservar sala", "salas de reuniao", "sala de reuniao", "agenda de salas", "sistema de reservas", "sistema de reserva", "projeto de salas", "as salas"],
    gastos: ["controle de gastos pessoais", "controle de gastos", "controle financeiro", "financas pessoais", "sistema de gastos", "sistema de despesas", "despesas", "gastos", "financas"]
  };

  // Ferramentas: [nome, como as pessoas escrevem, uso no trabalho segundo o currículo]
  var FERRAMENTAS = [
    ["Java", ["java"], ""], ["Python", ["python", "phyton", "pyton"], ""], ["Spring Boot", ["spring boot", "spring", "springboot"], ""],
    ["Flask", ["flask"], ""], ["React", ["react", "reactjs"], ""], ["Next.js", ["next js", "nextjs", "next"], ""],
    ["TypeScript", ["typescript"], ""], ["JavaScript", ["javascript"], ""], ["PostgreSQL", ["postgresql", "postgres", "sql"], ""],
    ["Docker", ["docker"], ""], ["OpenCV", ["opencv"], ""], ["Tesseract OCR", ["tesseract", "ocr"], ""],
    ["Git e GitHub", ["git"], "Está no currículo, em nível básico, e todos os projetos deste site são versionados com ele."],
    ["IBM Watson Assistant", ["watson assistant", "ibm watson", "watson"], "É a ferramenta principal do trabalho dele na Edenred, desde 2022."],
    ["Power BI", ["power bi", "powerbi"], "Está no currículo, entre as ferramentas de dados e indicadores."],
    ["Tableau", ["tableau"], "Está no currículo, entre as ferramentas de dados e indicadores."],
    ["Looker", ["looker"], "Está no currículo, entre as ferramentas de dados e indicadores."],
    ["Excel", ["excel", "vba", "planilha", "planilhas"], "No currículo, o nível é de intermediário a avançado: tabelas dinâmicas, funções e noções de VBA."]
  ];
  // Conhecidas do mercado, mas que não aparecem no site nem no currículo: melhor dizer isso do que chutar
  var OUTRAS = ["php", "c#", "csharp", "c++", "ruby", "go", "golang", "rust", "kotlin", "swift", "angular", "vue", "node", "nodejs", "django", "laravel", "aws", "azure", "gcp", "kubernetes", "terraform", "figma", "photoshop", "sap", "salesforce", "dialogflow", "rasa", "blip", "take blip", "zendesk", "oracle", "mysql", "mongodb", "mongo", "n8n", "langchain", "selenium", "cypress", "wordpress", "scrum", "jira", "copilot studio", "botpress", "typebot"];

  // Palavras que querem dizer a mesma coisa. A primeira de cada linha representa as outras.
  var SINONIMOS = [
    "testes testado testada testados teste",
    "usar testar experimentar acessar",
    "demo demonstracao demonstracoes",
    "faculdade universidade graduacao ensino formacao academica superior curso cursa cursando semestre estuda estudar",
    "formar forma formou formado termina terminar conclui",
    "contratar contratando contrata contratacao contratado vaga vagas oportunidade",
    "emprego trabalho trabalha trabalhou trabalhando trampo empregos cargo empresa empresas",
    "gostei gostou curti curtiu adorei amei bonito bacana lindo massa parabens incrivel",
    "robo maquina",
    "criou programou desenvolveu construiu fez feito criado desenvolvido construido desenvolver criar",
    "custa cobra cobrar valor preco valores orcamento",
    "ganha salario salarial pretensao",
    "mora reside cidade bairro regiao gaucho",
    "guarda guardam salva salvo gravado gravam grava gravar armazena registra",
    "ingles english idioma idiomas",
    "melhor principal importante impressionante destaque recomenda",
    "limites limitacoes limitacao falha falhas falta defeitos",
    "telefone celular whatsapp whats zap numero",
    "presencial remoto hibrido office",
    "falar conversar contato contatar",
    "dashboards bi graficos indicadores",
    "melhorar arruma arrumar corrigir consertar travando ruim",
    "dificil dificuldade desafio desafios"
  ];

  return { SINONIMOS: SINONIMOS, MAIL: MAIL, ASSUNTOS: ASSUNTOS, ASPECTOS: ASPECTOS, APELIDOS: APELIDOS, FERRAMENTAS: FERRAMENTAS, OUTRAS: OUTRAS };
})();
if (typeof module !== "undefined") module.exports = BOT_DADOS;
