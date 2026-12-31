// Janela do chatbot. O que ele sabe está em js/bot-dados.js e o raciocínio em js/bot-motor.js.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var chat = $("chat"), fab = $("chat-open"), log = $("log"), input = $("q"), KEY = "conversa-2";
  var home = !!$("projetos"), bot = criarBot(BOT_DADOS, PROJETOS), calm = matchMedia("(prefers-reduced-motion: reduce)");
  var items = [], waiting = null;
  var here = window.SITE && SITE.current ? PROJETOS.filter(function (p) { return p.id === SITE.current; })[0] : null;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  // A conversa fica só nesta aba (sessionStorage) para continuar quando a pessoa muda de página
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify({ state: bot.save(), items: items.slice(-40), open: !chat.hidden })); } catch (e) {} }

  // ---------- Desenho das mensagens ----------
  function reading(r) {
    var d = el("details", "read"), pct = Math.round((r.score || 0) * 100);
    d.append(el("summary", "", r.label ? "Entendi: " + r.label : "Não reconheci"));
    var b = el("div", "why");
    (r.fixes || []).forEach(function (f) { b.append(el("p", "", "Li “" + f[0] + "” como “" + f[1] + "”.")); });
    if (r.why) b.append(el("p", "", r.why + "."));
    if (r.example && r.label && r.score < 1) b.append(el("p", "", "Exemplo mais parecido: “" + r.example + "” (" + pct + "%)."));
    if (r.rank && r.rank.length) {
      b.append(el("p", "", "Assuntos mais próximos:"));
      r.rank.forEach(function (x) {
        var p = Math.round(x.s * 100), row = el("div", "bar"), t = el("i");
        t.style.width = p + "%";
        row.append(el("span", "", x.nome), el("span", "n", p + "%"), t);
        b.append(row);
      });
    }
    if (!b.children.length) b.append(el("p", "", r.label ? "Reconheci a frase inteira." : "Nenhuma palavra lembra os assuntos que conheço."));
    d.append(b);
    return d;
  }
  function draw(m) {
    if (m.me) { log.append(el("p", "msg me", m.me)); log.append(reading(m.read)); return; }
    var b = el("div", "msg bot");
    // html só das respostas escritas em bot-dados.js e projetos.js; o que a pessoa digita entra sempre como texto
    b.innerHTML = home ? m.html.replace(/index\.html#/g, "#") : m.html;
    if (m.img) { var i = el("img"); i.src = m.img; i.alt = m.alt || ""; i.width = 1200; i.height = 675; b.prepend(i); }
    log.append(b);
  }
  function chips(list) {
    log.querySelectorAll(".asks").forEach(function (n) { n.remove(); });
    if (!list || !list.length) return;
    var box = el("div", "asks");
    list.forEach(function (c) {
      var b = el("button", "", c.text || c);
      b.type = "button";
      b.addEventListener("click", function () { ask(c.send || c, c.text || c); });
      box.append(b);
    });
    log.append(box);
  }
  function scroll() { // mostra a resposta desde a pergunta, mesmo quando ela é comprida
    var me = log.querySelectorAll(".msg.me"), last = me[me.length - 1];
    log.scrollTop = last ? Math.min(log.scrollHeight, last.offsetTop - 12) : 0;
  }

  // ---------- Conversa ----------
  function reply(r) {
    var m = { html: r.html, img: r.img, alt: r.alt, chips: r.chips };
    items.push(m); draw(m); chips(r.chips); scroll(); save();
  }
  function flush() { if (waiting) { clearTimeout(waiting.t); waiting.dots.remove(); var r = waiting.r; waiting = null; reply(r); } }
  function ask(text, shown) {
    text = text.trim();
    if (!text) return;
    flush();
    var r = bot.answer(text), m = { me: shown || text, read: { label: r.label, score: r.score, rank: r.rank, fixes: r.fixes, why: r.why, example: r.example } };
    chips(); items.push(m); draw(m);
    if (calm.matches) return reply(r);
    var dots = el("div", "msg bot dots"); dots.setAttribute("aria-hidden", "true"); dots.append(el("i"), el("i"), el("i"));
    log.append(dots); scroll();
    waiting = { r: r, dots: dots, t: setTimeout(flush, 480) };
  }
  function greet() {
    if (here) {
      bot.see(here.id);
      reply({ html: "Oi! Sou o chatbot do Alex. Vi que você está em <b>" + (here.curto || here.titulo) + "</b>. Quer saber algo deste projeto?", chips: bot.chips(here.id).concat("Outros projetos") });
    } else reply({ html: "Oi! Sou o chatbot do Alex. Pergunte do seu jeito ou escolha um começo:", chips: ["Quais são os projetos?", "Sou recrutador", "Tenho um chatbot para melhorar", "Como você funciona?"] });
  }
  $("say").addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); input.value = ""; });
  $("chat-new").addEventListener("click", function () {
    if (waiting) { clearTimeout(waiting.t); waiting = null; }
    bot.reset(); items = []; log.textContent = ""; greet();
    if (matchMedia("(hover: hover)").matches) input.focus({ preventScroll: true });
  });

  // ---------- Abrir e fechar ----------
  function toggle(open, quiet) {
    chat.hidden = !open;
    document.documentElement.classList.toggle("chat-on", open);
    fab.setAttribute("aria-expanded", String(open));
    fab.setAttribute("aria-label", open ? "Fechar a conversa" : "Abrir a conversa");
    if (open && !items.length) greet();
    if (open) scroll();
    save();
    if (quiet) return;
    // no celular o foco no campo abriria o teclado por cima da conversa
    if (open && matchMedia("(hover: hover)").matches) input.focus({ preventScroll: true });
    if (!open) fab.focus({ preventScroll: true });
  }
  fab.hidden = false;
  fab.addEventListener("click", function () { toggle(chat.hidden); });
  $("chat-close").addEventListener("click", function () { toggle(false); });
  document.addEventListener("abrir-chat", function () { if (chat.hidden) toggle(true); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !chat.hidden) toggle(false); });
  var narrow = matchMedia("(max-width: 700px)");
  log.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (a && narrow.matches && !/^mailto:/.test(a.href) && !a.hasAttribute("download")) toggle(false, true);
  });

  // Continua a conversa da página anterior
  var old = null;
  try { old = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
  if (old && old.items && old.items.length) {
    bot.reset(old.state); items = old.items;
    if (here) bot.see(here.id);
    items.forEach(draw);
    chips(items[items.length - 1].chips);
    if (old.open && !narrow.matches) toggle(true, true);
  }
})();
