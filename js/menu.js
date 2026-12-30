// Navegação fixa: barra na lateral em telas largas, barra no topo com botão "Menu" nas estreitas.
// Os projetos vêm de js/projetos.js (campo "curto", ou o título inteiro se não houver).
(function () {
  var S = window.SITE, menu = document.getElementById("menu"), btn = document.getElementById("menu-btn"), here = document.getElementById("menu-aqui");
  var home = !document.getElementById("projeto"), slot = document.getElementById("menu-projetos");

  function add(list, p) {
    var li = S.el("li"), page = !home && p.caso;
    var a = S.link((page ? "projeto.html#" : home ? "#" : "index.html#") + p.id, p.curto || p.titulo);
    li.append(a); list.append(li);
  }
  S.projects.filter(function (p) { return p.destaque; }).forEach(function (p) { add(slot, p); });
  var others = S.projects.filter(function (p) { return !p.destaque; });
  if (others.length) {
    var li = S.el("li");
    li.append(S.link(home ? "#mais" : "index.html#mais", "Mais projetos"));
    var sub = S.el("ul");
    others.forEach(function (p) { add(sub, p); });
    li.append(sub); slot.append(li);
  }
  if (!home) menu.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.href = a.hash === "#top" ? "index.html" : "index.html" + a.hash;
  });

  var links = [].slice.call(menu.querySelectorAll("a")), current = null;
  function mark(a) {
    if (!a || a === current) return;
    if (current) current.removeAttribute("aria-current");
    a.setAttribute("aria-current", home ? "location" : "page");
    here.textContent = a.textContent;
    current = a;
    // com muitos projetos a barra rola: mantém o item atual à vista
    var box = menu.querySelector(".items"), r = a.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (r.top < b.top || r.bottom > b.bottom) box.scrollTop += r.top - b.top - b.height / 2;
  }

  // ---------- Botão das telas estreitas ----------
  function toggle(open) { menu.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); }
  btn.addEventListener("click", function () { toggle(!menu.classList.contains("open")); });
  document.addEventListener("click", function (e) { if (!menu.contains(e.target)) toggle(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("open")) { toggle(false); btn.focus(); }
  });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) toggle(false); });

  if (!home) {
    var id = window.SITE.current;
    mark(links.filter(function (a) { return a.pathname === location.pathname && a.hash === "#" + id; })[0]);
    return;
  }

  // ---------- Página inicial: abre o projeto da lista e acompanha a rolagem ----------
  function target(hash) { return hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null; }
  function openRow(hash) {
    var t = target(hash);
    if (!t || t.tagName !== "DETAILS") return false;
    // abrir um fecha o outro: fecha antes, para a rolagem parar no lugar certo
    document.querySelectorAll("#lista details[open]").forEach(function (d) { if (d !== t) d.open = false; });
    return (t.open = true);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href*='#']");
    if (a && a.pathname === location.pathname) openRow(a.hash);
  }, true);
  if (location.hash) {
    openRow(location.hash);
    addEventListener("load", function () { var t = target(location.hash); if (t) t.scrollIntoView({ behavior: "instant" }); });
  }

  var waiting = false;
  function follow() {
    waiting = false;
    var line = innerHeight * 0.4, best = links[0];
    links.forEach(function (a) {
      var t = target(a.hash);
      if (!t || (t.tagName === "DETAILS" && !t.open)) return;
      if (t.getBoundingClientRect().top <= line) best = a;
    });
    mark(best);
  }
  function ask() { if (!waiting) { waiting = true; requestAnimationFrame(follow); } }
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  document.addEventListener("toggle", ask, true);
  follow();
})();
