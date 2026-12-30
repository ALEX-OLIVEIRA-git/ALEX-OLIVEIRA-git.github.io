// Monta a página de um projeto (projeto.html#id) com os dados de js/projetos.js
(function () {
  var S = window.SITE, el = S.el, main = document.getElementById("projeto");
  var list = S.projects.filter(function (p) { return p.caso; });
  var id = location.hash.slice(1), at = Math.max(0, list.findIndex(function (p) { return p.id === id; }));
  var p = list[at], next = list[(at + 1) % list.length];
  function color(x) { return S.colors[list.indexOf(x) % S.colors.length]; }
  function stage(shape) {
    var s = el("div", "stage");
    s.dataset.shape = shape || "code";
    s.setAttribute("aria-hidden", "true");
    return s;
  }

  document.title = p.titulo + " | Alex de Oliveira";
  S.current = p.id;
  addEventListener("hashchange", function () { scrollTo({ top: 0, behavior: "instant" }); location.reload(); });
  document.getElementById("pular").addEventListener("click", function (e) {
    e.preventDefault(); // o # do endereço guarda o projeto, então só leva o foco
    var h = main.querySelector("h1"); h.tabIndex = -1; h.focus();
  });

  // Abertura
  var head = el("header", "case-head " + color(p)), hw = el("div", "wrap"), nav = el("nav");
  nav.setAttribute("aria-label", "Principal");
  nav.append(S.link("index.html#projetos", "Voltar aos projetos"));
  var intro = el("div", "text");
  intro.append(el("h1", "", p.titulo), el("p", "gain", p.frase), S.links(p, true));
  if (p.tecnologias) intro.append(el("p", "tech", p.tecnologias));
  hw.append(nav, intro, stage(p.objeto));
  head.append(hw);
  main.append(head);

  // Partes do caso
  var body = el("div", "case c-pale"), bw = el("div", "wrap");
  if (p.imagem) { var img = S.picture(p, false); img.className = "shot"; bw.append(img); }
  p.caso.forEach(function (part) {
    var s = el("section"), c = el("div", "col");
    s.append(el("h2", "", part.titulo));
    (part.textos || []).forEach(function (t) { c.append(el("p", "", t)); });
    if (part.itens) {
      var dl = el("dl");
      part.itens.forEach(function (i) { var d = el("div"); d.append(el("dt", "", i[0]), el("dd", "", i[1])); dl.append(d); });
      c.append(dl);
    }
    if (part.tabela) {
      var t = el("table"), th = el("thead"), tb = el("tbody"), names = part.tabela[0];
      part.tabela.forEach(function (row, r) {
        var tr = el("tr");
        row.forEach(function (v, k) {
          var cell = el(r && k ? "td" : "th", "", v);
          if (!r) cell.scope = "col"; else if (!k) cell.scope = "row"; else cell.dataset.nome = names[k];
          if (/^\d+$/.test(r ? v : part.tabela[1][k])) cell.className = "num";
          tr.append(cell);
        });
        (r ? tb : th).append(tr);
      });
      t.append(th, tb);
      if (names.length > 3) t.className = "wide";
      c.append(t);
    }
    if (part.depois) c.append(el("p", "", part.depois));
    s.append(c); bw.append(s);
  });
  body.append(bw);
  main.append(body);

  // Próximo projeto
  var foot = S.link("projeto.html#" + next.id, "");
  foot.className = "case-next " + color(next);
  var fw = el("div", "wrap"), ft = el("div", "text");
  ft.append(el("p", "", "Próximo projeto"), el("h2", "", next.titulo));
  fw.append(ft, stage(next.objeto));
  foot.append(fw);
  main.append(foot);
})();
