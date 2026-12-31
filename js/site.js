var YEAR = document.getElementById("year");
if (YEAR) YEAR.textContent = new Date().getFullYear();

// ---------- Copiar e-mail ----------
(function () {
  var b = document.getElementById("copy");
  if (!b || !navigator.clipboard) return;
  b.hidden = false;
  b.addEventListener("click", function () {
    navigator.clipboard.writeText("oliveira.alex.art@outlook.com").then(function () {
      b.textContent = "E-mail copiado";
      setTimeout(function () { b.textContent = "Copiar e-mail"; }, 2500);
    }, function () { b.textContent = "Não copiou. Selecione o e-mail acima"; });
  });
})();

// ---------- Projetos (os dados ficam em js/projetos.js) ----------
(function () {
  var USER = "ALEX-OLIVEIRA-git", MAIL = "oliveira.alex.art@outlook.com";
  var COLORS = ["c-forest", "c-petrol", "c-plum", "c-brick", "c-violet"];
  var box = document.getElementById("projetos"), more = document.getElementById("mais"), list = document.getElementById("lista");
  var pending = [], known = [], stage = more && more.querySelector(".stage");

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function link(href, text) { var a = el("a", "", text); a.href = href; return a; }
  function picture(p, lazy) {
    var i = el("img");
    if (lazy) i.loading = "lazy";
    i.width = 1200; i.height = 675;
    i.alt = p.descricaoDaImagem || ""; i.src = p.imagem;
    return i;
  }
  function links(p, onCasePage) {
    var d = el("div", "links");
    if (p.demo) d.append(link(p.demo, "Testar agora"));
    if (p.chat) {
      var talk = el("button", "", p.chat);
      talk.type = "button";
      talk.addEventListener("click", function () { document.dispatchEvent(new Event("abrir-chat")); });
      d.append(talk);
    }
    if (p.caso && !onCasePage) d.append(link("projeto.html#" + p.id, "Ver como foi feito"));
    (p.codigo || []).forEach(function (c) {
      var a = el("a", "", c[0]);
      a.hidden = true;
      a.className = "ghost";
      d.append(a);
      pending.push({ a: a, names: c.slice(1) });
      known = known.concat(c.slice(1));
    });
    if (p.contato) d.append(link("mailto:" + MAIL + "?subject=" + encodeURIComponent(p.titulo), p.contato));
    if (p.contato) d.lastChild.className = "ghost";
    return d;
  }

  function feature(p, n) {
    var s = el("section", "project " + COLORS[n % COLORS.length]), w = el("div", "wrap"), t = el("div", "text"), v = el("div", "visual");
    s.id = p.id;
    t.append(el("h2", "", p.titulo), el("p", "gain", p.frase));
    if (p.texto) t.append(el("p", "", p.texto));
    if (p.tecnologias) t.append(el("p", "tech", p.tecnologias));
    t.append(links(p));
    if (p.imagem) v.append(picture(p, n > 0)); else v.classList.add("bare");
    var st = el("div", "stage");
    st.dataset.shape = p.objeto || "code";
    st.setAttribute("aria-hidden", "true");
    v.append(st); w.append(t, v); s.append(w);
    box.append(s);
  }

  // Os blocos da lista viram o objeto do projeto apontado ou aberto
  function show(shape) { stage.dispatchEvent(new CustomEvent("objeto", { detail: shape })); }
  function row(p) {
    var d = el("details"), s = el("summary"), h = el("span", "name", p.titulo), body = el("div", "body"), shape = p.objeto || "code";
    d.name = "mais"; // abrir um fecha o outro
    if (p.id) d.id = p.id;
    s.append(h, el("span", "gain", p.frase));
    if (p.imagem) body.append(picture(p, true));
    if (p.texto) body.append(el("p", "", p.texto));
    if (p.tecnologias) body.append(el("p", "tech", p.tecnologias));
    body.append(links(p));
    d.append(s, body);
    d.addEventListener("toggle", function () { if (d.open) show(shape); });
    s.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") show(shape); });
    s.addEventListener("focus", function () { show(shape); });
    if (!list.children.length) stage.dataset.shape = shape;
    list.append(d);
    more.hidden = false;
  }

  var visible = PROJETOS.filter(function (p) { return !p.oculto; });
  // Usado pela página de cada projeto (js/projeto.js)
  window.SITE = { el: el, link: link, links: links, picture: picture, projects: visible, colors: COLORS };
  if (box) {
    visible.filter(function (p) { return p.destaque; }).forEach(feature);
    visible.filter(function (p) { return !p.destaque; }).forEach(row);
  }
  PROJETOS.forEach(function (p) { (p.codigo || []).forEach(function (c) { known = known.concat(c.slice(1)); }); });

  // ---------- GitHub: mostra os botões de código do que já é público ----------
  var KEY = "repos:" + USER, cached = null;
  try { cached = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
  var req = cached ? Promise.resolve(cached) :
    fetch("https://api.github.com/users/" + USER + "/repos?per_page=100")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { try { sessionStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} return d; });
  req.then(function (repos) {
    var byName = {};
    repos.forEach(function (r) { byName[r.name.toLowerCase()] = r; });
    // O chatbot usa isto para responder "tem o código?"
    PROJETOS.forEach(function (p) {
      p.codigoAberto = (p.codigo || []).map(function (c) {
        var r = c.slice(1).map(function (n) { return byName[n.toLowerCase()]; }).filter(Boolean)[0];
        return r && [c[0], r.html_url];
      }).filter(Boolean);
    });
    pending.forEach(function (x) {
      var r = x.names.map(function (n) { return byName[n.toLowerCase()]; }).filter(Boolean)[0];
      if (!r) return;
      x.a.href = r.html_url; x.a.hidden = false;
    });
    if (box) repos.forEach(function (r) {
      if ((r.topics || []).indexOf("portfolio") < 0 || known.indexOf(r.name.toLowerCase()) > -1) return;
      row({ titulo: r.name, frase: r.description || "" });
      var l = list.lastChild.querySelector(".links");
      l.append(link(r.html_url, "Ver o código"));
      if (/^https?:/i.test(r.homepage || "")) l.prepend(link(r.homepage, "Testar agora"));
    });
  }).catch(function () { /* sem GitHub, os projetos continuam na página, só sem os botões de código */ });
})();
