// Chatbot do canto da página.
// Compara a frase com os exemplos de cada assunto e escolhe o mais parecido (TF-IDF + cosseno).
// Para ensinar algo novo: acrescente frases em "ex" ou crie outro assunto.
(function () {
  var MIN = 0.42; // abaixo disso o bot admite que não entendeu
  var MAIL = '<a href="mailto:oliveira.alex.art@outlook.com">oliveira.alex.art@outlook.com</a>';
  var TOPICS = [
    { name: "saudação", ex: ["oi", "oii", "oie", "olá", "bom dia", "boa tarde", "boa noite", "oi tudo bem", "e aí", "hello"],
      say: "Oi! Pode perguntar sobre os projetos, a experiência ou o contato do Alex." },
    { name: "projetos", ex: ["quais são os seus projetos", "me mostra os projetos", "o que você já fez", "o que ele já construiu", "ver portfólio", "trabalhos realizados", "que sistemas você criou"],
      say: 'São cinco: o Vetrama, um relatório para chatbots, este chatbot, uma reserva de salas e um controle de gastos. <a href="index.html#projetos">Ver os projetos</a>' },
    { name: "Vetrama", ex: ["o que é o vetrama", "me fala do vetrama", "como funciona o vetrama", "projeto de capachos", "transformar foto em vetor", "wind banner personalizado"],
      say: 'O Vetrama transforma a foto de uma placa ou fachada em arte pronta para produzir capachos e Wind Banners. <a href="projeto.html#vetrama">Ver como foi feito</a>' },
    { name: "controle de gastos", ex: ["controle de gastos", "projeto de finanças pessoais", "sistema de despesas e receitas", "orçamento do mês"],
      say: 'É um sistema com login em que cada pessoa registra receitas e despesas e acompanha um limite por categoria. <a href="projeto.html#gastos">Ver como foi feito</a>' },
    { name: "relatório de conversas", ex: ["relatório de conversas", "relatório do chatbot", "análise de conversas", "perguntas sem resposta do bot"],
      say: 'É um relatório que lê o histórico de um chatbot e mostra o que ele mais deixou de entender, em ordem de importância. <a href="projeto.html#relatorio">Ver como foi feito</a>' },
    { name: "reserva de salas", ex: ["reserva de salas", "agenda de reunião", "sistema de reservar sala de reunião"],
      say: 'É uma agenda de salas que não deixa duas pessoas ficarem com o mesmo horário, nem quando clicam juntas. <a href="projeto.html#salas">Ver como foi feito</a>' },
    { name: "experiência", ex: ["qual a sua experiência", "onde você trabalha", "onde ele trabalhou", "com o que você trabalha hoje", "qual é o seu cargo", "há quanto tempo trabalha com chatbots", "experiência profissional", "em que empresa"],
      say: 'O Alex é analista de chatbots na Edenred desde 2022. Antes, foi estagiário técnico na Getnet, de 2018 a 2020. <a href="index.html#experiencia">Ver a experiência</a>' },
    { name: "chatbots", ex: ["o que faz um analista de chatbots", "como você melhora um chatbot", "sabe treinar chatbot", "conhece watson assistant", "trabalha com inteligência artificial", "trabalha com ia", "o que é curadoria de conversas"],
      say: "Ele desenha os caminhos da conversa, ensina o bot com exemplos de frases e lê o que ficou sem resposta para corrigir. No trabalho, usa o IBM Watson Assistant." },
    { name: "tecnologias", ex: ["quais tecnologias você usa", "que linguagens você sabe", "sabe programar em java", "sabe python", "conhece power bi", "quais ferramentas domina", "sabe sql e banco de dados", "qual a sua stack", "usa react"],
      say: 'Java e Python nos projetos, IBM Watson Assistant nos chatbots e Power BI, Tableau, Looker e Excel nos dados. <a href="index.html#sobre">Ver mais</a>' },
    { name: "formação", ex: ["o que você estuda", "qual a sua formação", "faz faculdade de quê", "em que universidade estuda", "qual curso você faz", "já se formou"],
      say: "Ele estuda Análise e Desenvolvimento de Sistemas na Unisinos desde 2025 e tem curso técnico em informática." },
    { name: "currículo", ex: ["quero o currículo", "baixar currículo", "tem cv em pdf", "me manda o cv"],
      say: 'Aqui está: <a href="curriculo-alex-de-oliveira.pdf" download>baixar o currículo em PDF</a>' },
    { name: "contato", ex: ["como entro em contato", "qual o seu email", "quero falar com o alex", "tem linkedin", "qual o telefone ou whatsapp", "como te chamo para conversar", "me passa o contato"],
      say: "Escreva para " + MAIL + ' ou chame no <a href="https://www.linkedin.com/in/oalexrs/">LinkedIn</a>.' },
    { name: "proposta de trabalho", ex: ["tenho uma vaga", "está disponível para trabalhar", "quero te contratar", "quero contratar", "faz freelance", "quanto custa um projeto", "aceita propostas", "qual a pretensão salarial"],
      say: "Isso é melhor tratar direto com ele. Escreva para " + MAIL + "." },
    { name: "quem é o Alex", ex: ["quem é você", "quem é o alex", "qual o seu nome", "me fala sobre você", "fale sobre o alex", "se apresente"],
      say: 'O Alex trabalha com chatbots e IA conversacional, estuda desenvolvimento e junta as duas coisas nos projetos. <a href="index.html#sobre">Ler mais</a>' },
    { name: "localização", ex: ["onde você mora", "de onde você é", "em que cidade", "qual estado"],
      say: "Ele é de Campo Bom, no Rio Grande do Sul." },
    { name: "como o bot funciona", ex: ["como você funciona", "você é um robô", "como esse chatbot foi feito", "você é uma ia", "usa chatgpt"],
      say: 'Eu comparo a sua frase com exemplos de cada assunto e respondo pelo mais parecido. Não uso IA generativa, e nada do que você digita sai do navegador. <a href="projeto.html#chatbot">Ver como fui feito</a>' },
    { name: "agradecimento", ex: ["obrigado", "obrigada", "valeu", "muito bom", "legal gostei", "tchau", "até mais"],
      say: "Eu que agradeço a visita!" }
  ];
  var STOP = " fala fale falar conta sobre teu teus tua tuas dele dela voces tenho a o as os um uma de do da dos das e em no na nos nas com por para pra que qual quais como se ele ela voce vc seu sua seus suas meu me te eu ja tem ser sao esta foi mais ou ao isso esse essa este ";

  function words(text) {
    var all = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/e-mail/g, "email").match(/[a-z0-9]+/g) || [];
    var useful = all.filter(function (w) { return STOP.indexOf(" " + w + " ") < 0; });
    return (useful.length ? useful : all).map(function (w) { return w.replace(/s$/, "").slice(0, 6); });
  }
  var docs = [], df = {};
  TOPICS.forEach(function (t) {
    t.ex.forEach(function (x) {
      var ws = words(x);
      docs.push({ t: t, w: ws });
      new Set(ws).forEach(function (w) { df[w] = (df[w] || 0) + 1; });
    });
  });
  function vec(ws) {
    var v = {}, n = 0;
    ws.forEach(function (w) { v[w] = (v[w] || 0) + 1; });
    for (var w in v) { v[w] *= Math.log(1 + docs.length / (df[w] || 0.5)); n += v[w] * v[w]; }
    return { v: v, n: Math.sqrt(n) || 1 };
  }
  docs.forEach(function (d) { d.x = vec(d.w); });
  function understand(text) {
    var q = vec(words(text)), best = { score: 0, t: null };
    docs.forEach(function (d) {
      var dot = 0;
      for (var w in q.v) if (d.x.v[w]) dot += q.v[w] * d.x.v[w];
      var s = dot / (q.n * d.x.n);
      if (s > best.score) best = { score: s, t: d.t };
    });
    return best;
  }

  var log = document.getElementById("log"), asks = document.getElementById("asks"), input = document.getElementById("q");
  function add(cls, text, html) {
    var p = document.createElement("p");
    p.className = cls;
    if (html && document.getElementById("projetos")) text = text.replace(/index\.html#/g, "#"); // já estamos na página inicial
    if (html) p.innerHTML = text; else p.textContent = text; // html só para as respostas escritas acima
    log.append(p);
    log.scrollTop = log.scrollHeight;
  }
  function ask(text) {
    text = text.trim();
    if (!text) return;
    var r = understand(text), ok = r.score >= MIN;
    add("msg me", text);
    add("read", ok ? "Entendi como: " + r.t.name + " (" + Math.round(r.score * 100) + "% de semelhança)"
                   : "Não reconheci (" + Math.round(r.score * 100) + "% de semelhança com o que eu conheço)");
    add("msg bot", ok ? r.t.say : "Essa eu ainda não sei responder. No chatbot de uma empresa, a sua frase iria para a lista de revisão, e é assim que o Alex descobre o que falta ensinar. Se quiser, pergunte direto a ele: " + MAIL, true);
  }
  ["Quais são os projetos?", "Onde você trabalha?", "Como entro em contato?"].forEach(function (t) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = t;
    b.addEventListener("click", function () { ask(t); });
    asks.append(b);
  });
  document.getElementById("say").addEventListener("submit", function (e) {
    e.preventDefault();
    ask(input.value);
    input.value = "";
  });
  // Abrir e fechar pelo ícone
  var chat = document.getElementById("chat"), fab = document.getElementById("chat-open"), greeted = false;
  function toggle(open) {
    chat.hidden = !open;
    fab.setAttribute("aria-expanded", String(open));
    fab.setAttribute("aria-label", open ? "Fechar a conversa" : "Abrir a conversa");
    if (open && !greeted) { greeted = true; add("msg bot", "Oi! Sou o chatbot do Alex. O que você quer saber sobre o trabalho dele?"); }
    // no celular o foco no campo abriria o teclado por cima da conversa
    if (open && matchMedia("(hover: hover)").matches) input.focus({ preventScroll: true });
    if (!open) fab.focus({ preventScroll: true });
  }
  fab.hidden = false;
  fab.addEventListener("click", function () { toggle(chat.hidden); });
  document.addEventListener("abrir-chat", function () { if (chat.hidden) toggle(true); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !chat.hidden) toggle(false); });
  log.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (a && a.pathname === location.pathname && innerWidth < 700) toggle(false);
  });
})();
