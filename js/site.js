document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Copiar e-mail ----------
(function () {
  var b = document.getElementById("copy");
  if (!navigator.clipboard) return;
  b.hidden = false;
  b.addEventListener("click", function () {
    navigator.clipboard.writeText("oliveira.alex.art@outlook.com").then(function () {
      b.textContent = "E-mail copiado";
      setTimeout(function () { b.textContent = "Copiar e-mail"; }, 2500);
    }, function () { b.textContent = "Não copiou. Selecione o e-mail acima"; });
  });
})();

// ---------- Links de código dos repositórios públicos ----------
// Repositório novo com o tópico "portfolio" no GitHub entra depois dos projetos sem mexer no HTML.
(function () {
  var USER = "ALEX-OLIVEIRA-git", KEY = "repos:" + USER, cached = null;
  try { cached = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
  var req = cached ? Promise.resolve(cached) :
    fetch("https://api.github.com/users/" + USER + "/repos?per_page=100")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { try { sessionStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} return d; });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    n.textContent = text || "";
    return n;
  }
  function link(href, text) { var a = el("a", "", text); a.href = href; return a; }

  req.then(function (repos) {
    var byName = {}, known = ["chatbot-conversation-report", "chatbot-insights", "vetrama"];
    repos.forEach(function (r) { byName[r.name.toLowerCase()] = r; });
    document.querySelectorAll("a[data-repo]").forEach(function (a) {
      var names = a.getAttribute("data-repo").split(" ");
      known = known.concat(names);
      var r = byName[names[0]] || byName[names[1]];
      if (!r) return;
      a.href = r.html_url; a.hidden = false;
      if (/^https?:/i.test(r.homepage || "")) a.parentNode.prepend(link(r.homepage, "Testar agora"));
    });
    repos.forEach(function (r) {
      if ((r.topics || []).indexOf("portfolio") < 0 || known.indexOf(r.name.toLowerCase()) > -1) return;
      var s = el("section", "c-white project"), t = el("div", "text wrap"), l = el("div", "links");
      l.append(link(r.html_url, "Ver o código"));
      t.append(el("h2", "", r.name), el("p", "gain", r.description), l);
      s.append(t);
      document.getElementById("mais").append(s);
    });
  }).catch(function () { /* sem GitHub, a página continua completa */ });
})();
