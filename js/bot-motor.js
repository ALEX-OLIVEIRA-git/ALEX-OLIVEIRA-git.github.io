// Entende a frase e escolhe a resposta. Não mexe na página, por isso também roda nos testes (node testes/bot.js).
// Passos: normaliza e corrige a digitação > acha projeto e ferramenta > compara com os exemplos (TF-IDF + cosseno)
// > usa o assunto anterior quando a frase depende dele > responde, pergunta de volta ou admite que não sabe.
function criarBot(DADOS, projetos) {
  "use strict";
  // Números escolhidos comparando 144 combinações nas frases de testes/frases.json
  var CERTO = 0.55, TALVEZ = 0.3, PERTO = 0.1; // responde sozinho | pergunta de volta | diferença mínima entre os dois primeiros
  var CUE = 0.6, UNKNOWN = 2, LIGHTW = 0.35;   // peso das pistas | custo de uma palavra desconhecida | peso das palavras comuns
  var SOZINHO = 0.6;                           // para perguntar "de qual projeto?"
  var STOP = {}, ABREV = { vc: "voce", vcs: "voces", c: "voce", q: "que", oq: "o que", oque: "o que", pq: "por que", porque: "por que", tb: "tambem", tbm: "tambem", blz: "tudo bem", td: "tudo", bm: "bem", hj: "hoje", hrs: "horas", exp: "experiencia", "e-mail": "email", emails: "email", zapzap: "zap", obg: "obrigado", obgd: "obrigado", ta: "esta", to: "estou", pra: "para", pro: "para o", cade: "onde esta", msg: "mensagem", linkedln: "linkedin", linkdin: "linkedin", chat: "chatbot", bots: "bot", chatbots: "chatbots", curriculum: "curriculo", facul: "faculdade", dev: "programador", demonstracao: "demonstracao" };
  "teu teus tua tuas pouco a o as os um uma uns de do da dos das e em no na nos nas ao aos com por para pra que se ele ela dele dela deles voce voces seu sua seus suas meu minha me te eu ja ser sao esta estao foi era mais ou isso esse essa este esta desse dessa deste desta tem ter ha la ai so nao muito alex sobre fala fale conta contar diz dizer queria gostaria poderia pode favor aqui entao tambem qual quais"
    .split(" ").forEach(function (w) { STOP[w] = 1; });

  function plain(t) { return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function tokens(t) {
    var out = [];
    (plain(t).replace(/e-mail/g, "email").match(/[a-z0-9]+(?:[#+]+)?/g) || []).forEach(function (w) {
      w = w.replace(/(.)\1{2,}/g, "$1"); // "oiiii" vira "oi"
      (Object.prototype.hasOwnProperty.call(ABREV, w) ? ABREV[w] : w).split(" ").forEach(function (x) { out.push(x); });
    });
    return out;
  }
  function stem(w) {
    if (w.length > 4) w = w.replace(/(oes|aes)$/, "ao").replace(/s$/, "");
    if (w.length > 5) w = w.replace(/(ando|endo|indo|aram|eram|iram|aria|eria|ava|ado|ada|ido|ida|ar|er|ir|ou|a|o|e)$/, "");
    return w.slice(0, 7);
  }
  // Palavras que aparecem em qualquer pergunta contam pouco
  var LIGHT = {};
  "quero quer preciso precisa como quanto quantos quantas quando onde quem vai vou vida fazer faco faz feito manda passa ver vejo dar jeito coisa algum alguma mim com sem por hoje dia tenho agora fica qualquer".split(" ").forEach(function (w) { LIGHT[stem(w)] = 1; });
  var SAME = {};
  DADOS.SINONIMOS.forEach(function (l, i) { var g = l.split(" "); g.forEach(function (w) { SAME[w] = SAME["~" + stem(w)] = "=" + i; }); });
  function useful(ws) { var u = ws.filter(function (w) { return !STOP[w]; }); return (u.length ? u : ws).map(function (w) { return SAME[w] || SAME["~" + stem(w)] || stem(w); }); }

  // ---------- Exemplos ----------
  function model(list) {
    var docs = [], df = {}, own = {}; // own[palavra][assunto]: em quantos exemplos do assunto ela aparece
    list.forEach(function (t) {
      t.ex.forEach(function (x) {
        var all = tokens(x), w = useful(all);
        docs.push({ t: t, w: w, all: all, x: x });
        new Set(w).forEach(function (k) { df[k] = (df[k] || 0) + 1; (own[k] = own[k] || {})[t.id] = (own[k][t.id] || 0) + 1; });
      });
    });
    function vec(ws) {
      var v = {}, n = 0;
      ws.forEach(function (w) { v[w] = 1; });
      for (var w in v) { v[w] = Math.log(1 + docs.length / (df[w] || 0.6)) * (LIGHT[w] ? LIGHTW : 1); n += v[w] * v[w]; }
      return { v: v, n: Math.sqrt(n) || 1 };
    }
    docs.forEach(function (d) { d.v = vec(d.w); });
    function match(all) {
      var q = vec(useful(all)), text = all.join(" "), best = {}, sum = 0, cue = {};
      // Pistas: "faculdade" quase só aparece em formação, então puxa a frase para lá mesmo com outras palavras em volta
      for (var k in q.v) {
        sum += df[k] || LIGHT[k] ? q.v[k] : UNKNOWN;
        for (var t in own[k] || {}) cue[t] = (cue[t] || 0) + q.v[k] * own[k][t] / df[k];
      }
      docs.forEach(function (d) {
        var dot = 0;
        for (var w in q.v) if (d.v.v[w]) dot += q.v[w] * d.v.v[w];
        var s = dot / (q.n * d.v.n);
        if (s) s = Math.max(s, (1 - CUE) * s + CUE * (cue[d.t.id] || 0) / (sum || 1));
        if (s && s < 0.999) { // as palavras comuns ("quem é ele" x "quem é você") só servem para desempatar
          var same = d.all.filter(function (w) { return all.indexOf(w) > -1; }).length;
          s = s * 0.92 + 0.08 * same / Math.max(all.length, d.all.length);
        }
        if (d.all.join(" ") === text) s = 1; else if (s > 0.98) s = 0.98;
        if (!best[d.t.id] || s > best[d.t.id].s) best[d.t.id] = { s: s, t: d.t, x: d.x };
      });
      return Object.keys(best).map(function (k) { return best[k]; }).sort(function (a, b) { return b.s - a.s; });
    }
    // Quanto da frase o bot conhece: "vai chover amanhã" só tem uma palavra conhecida em três
    match.known = function (all) { var u = useful(all); return u.filter(function (w) { return df[w] && !LIGHT[w]; }).length / (u.filter(function (w) { return !LIGHT[w]; }).length || 1); };
    return match;
  }
  var general = model(DADOS.ASSUNTOS), aspects = model(DADOS.ASPECTOS);
  var byId = {}; DADOS.ASSUNTOS.concat(DADOS.ASPECTOS).forEach(function (t) { byId[t.id] = t; });

  // ---------- Projetos e ferramentas ----------
  var shown = projetos.filter(function (p) { return !p.oculto; });
  var names = [];
  shown.forEach(function (p) {
    var l = (DADOS.APELIDOS[p.id] || []).concat([p.titulo, p.curto || p.titulo]);
    l.forEach(function (n) { names.push({ p: p, w: tokens(n) }); });
  });
  names.sort(function (a, b) { return b.w.length - a.w.length; });
  var tools = [];
  DADOS.FERRAMENTAS.forEach(function (f) { f[1].forEach(function (n) { tools.push({ f: f, w: tokens(n) }); }); });
  DADOS.OUTRAS.forEach(function (n) { tools.push({ f: null, name: n, w: tokens(n) }); });
  tools.sort(function (a, b) { return b.w.length - a.w.length; });
  function at(ws, part) {
    for (var i = 0; i + part.length <= ws.length; i++) if (part.every(function (w, k) { return ws[i + k] === w; })) return i;
    return -1;
  }
  function take(ws, list) {
    for (var i = 0; i < list.length; i++) {
      var k = at(ws, list[i].w);
      if (k > -1) return { hit: list[i], rest: ws.slice(0, k).concat(ws.slice(k + list[i].w.length)) };
    }
    return null;
  }

  // ---------- Erros de digitação ----------
  var vocab = {};
  DADOS.ASSUNTOS.concat(DADOS.ASPECTOS).forEach(function (t) { t.ex.forEach(function (x) { tokens(x).forEach(function (w) { vocab[w] = 1; }); }); });
  names.concat(tools).forEach(function (n) { n.w.forEach(function (w) { vocab[w] = 1; }); });
  var stems = {}; DADOS.SINONIMOS.forEach(function (l) { l.split(" ").forEach(function (w) { vocab[w] = 1; }); });
  Object.keys(vocab).forEach(function (w) { stems[stem(w)] = 1; });
  function distance(a, b) { // Damerau-Levenshtein: conta troca, falta, sobra e letras invertidas
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; for (j = 1; j <= b.length; j++) d[i][j] = i ? 0 : j; }
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  function correct(ws, fixes) {
    return ws.map(function (w) {
      if (w.length < 4 || vocab[w] || STOP[w] || stems[stem(w)]) return w;
      var max = w.length > 7 ? 2 : 1, best = null, bd = max + 1;
      for (var v in vocab) {
        if (v.length < 4 || Math.abs(v.length - w.length) > max || v[0] !== w[0]) continue;
        var d = distance(w, v);
        if (d < bd) { bd = d; best = v; }
      }
      if (best) fixes.push([w, best]);
      return best || w;
    });
  }

  // ---------- Respostas sobre um projeto ----------
  function esc(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function page(p, text) { return p.caso ? ' <a href="projeto.html#' + p.id + '">' + text + "</a>" : ""; }
  function short(p) { return p.curto || p.titulo; }
  function part(p, a) { return (p.caso || []).filter(function (c) { return a.parte && a.parte.test(c.titulo); })[0]; }
  function has(p, a) {
    if (a.id === "oque" || (a.id === "tecnologia" && p.tecnologias)) return true;
    if (a.id === "demo") return !!(p.demo || p.chat || p.contato);
    if (a.id === "codigo") return !!(p.codigo && p.codigo.length);
    return !!part(p, a);
  }
  function about(p, a) {
    var c = part(p, a), name = "<b>" + esc(short(p)) + "</b>", r = "";
    if (a.id === "oque") return { html: name + ": " + esc(p.texto || p.frase) + page(p, "Ver como foi feito"), img: p.imagem, alt: p.descricaoDaImagem };
    if (a.id === "tecnologia") return { html: p.tecnologias ? name + " usa " + esc(p.tecnologias) + "." : "Não tenho a lista de tecnologias de " + name + "." };
    if (a.id === "demo") {
      if (p.demo) r = 'Dá sim: <a href="' + p.demo + '">abrir a demonstração</a>. Os dados são fictícios, então pode mexer à vontade.';
      else if (p.chat) r = "Você já está testando! Pode tentar me confundir.";
      else if (p.contato) r = name + " não tem demonstração aberta. O Alex mostra a quem pedir: " + DADOS.MAIL + ".";
      else r = name + " ainda não tem demonstração no site." + page(p, "Ver as imagens e o caso");
      return { html: r };
    }
    if (a.id === "codigo") {
      var open = p.codigoAberto || []; // preenchido por js/site.js com o que é público no GitHub
      if (open.length) return { html: "É público: " + open.map(function (c) { return '<a href="' + c[1] + '">' + esc(c[0].toLowerCase()) + "</a>"; }).join(" e ") + "." };
      if (p.chat) return { html: 'O código deste site inteiro, comigo dentro, está no <a href="https://github.com/ALEX-OLIVEIRA-git/ALEX-OLIVEIRA-git.github.io">GitHub</a>.' };
      return { html: "Não encontrei o código de " + name + " aberto ao público agora. Se quiser ver, peça ao Alex: " + DADOS.MAIL + "." };
    }
    if (!c) return { html: "Isso eu não sei sobre " + name + ". Pergunte ao Alex: " + DADOS.MAIL + "." };
    if (c.itens) r = name + ":<ul>" + c.itens.slice(0, 3).map(function (i) { return "<li><b>" + esc(i[0]) + ".</b> " + esc(i[1]) + "</li>"; }).join("") + "</ul>";
    else r = name + ": " + esc(((c.textos || [])[0] || "").replace(/:$/, ".")) + (c.depois ? " " + esc(c.depois) : "");
    return { html: r + page(p, "Ler o caso completo") };
  }
  function next(p, done) { // próximas perguntas que ainda não foram feitas sobre o projeto
    var l = DADOS.ASPECTOS.filter(function (a) { return a.id !== "oque" && has(p, a) && !state.done[p.id + a.id]; }).map(function (a) { return a.pergunta; });
    var pick = l.slice(0, 3);
    if (p.demo && l.indexOf("Dá para testar?") > 2) pick[2] = "Dá para testar?";
    return pick.length ? pick : ["Quais são os projetos?", "Como entro em contato?"];
  }

  // ---------- Conversa ----------
  var state;
  function reset(s) { state = s || { project: null, pending: null, misses: 0, turn: 0, said: {}, done: {}, last: null }; }
  reset();
  function find(id) { return shown.filter(function (p) { return p.id === id; })[0] || null; }

  function project(p, a, why) {
    state.project = p.id; state.pending = null; state.done[p.id + a.id] = 1;
    var r = about(p, a);
    r.id = p.id + ":" + a.id; r.label = short(p) + ", " + a.nome; r.why = why; r.chips = next(p);
    return r;
  }
  function topic(t) {
    var r = { id: t.id, label: t.nome, chips: t.chips || [] };
    if (t.especial === "projetos") {
      r.html = "São " + (["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"][shown.length] || shown.length) + '. Escolha um para saber mais, ou <a href="index.html#projetos">veja todos na página</a>.';
      r.chips = shown.map(function (p) { return short(p); });
    } else if (t.especial === "demos") {
      var d = shown.filter(function (p) { return p.demo; });
      r.html = "Dá para testar agora, com dados fictícios:<ul>" + d.map(function (p) { return '<li><a href="' + p.demo + '">' + esc(p.titulo) + "</a></li>"; }).join("") + "</ul>E eu também, que sou um dos projetos.";
      r.chips = d.map(function (p) { return short(p); });
    } else {
      var n = state.said[t.id] || 0;
      r.html = t.say[n % t.say.length]; state.said[t.id] = n + 1;
    }
    return r;
  }
  function tool(h, inProject) {
    var f = h.f;
    if (!f) return { id: "ferramenta:?", label: "ferramenta " + h.name, html: "Não encontrei <b>" + esc(h.name) + "</b> no currículo nem nos projetos dele. Para ter certeza, pergunte: " + DADOS.MAIL + ".", chips: ["Que ferramentas ele usa?", "Quais são os projetos?"] };
    var used = shown.filter(function (p) { return (" " + tokens(p.tecnologias || "").join(" ") + " ").indexOf(" " + tokens(f[0]).join(" ") + " ") > -1; });
    var r = { id: "ferramenta:" + f[0], label: "ferramenta " + f[0], html: "" };
    if (inProject) {
      var yes = used.indexOf(inProject) > -1;
      state.project = inProject.id;
      r.html = (yes ? "Sim, " : "Não, ") + "<b>" + esc(short(inProject)) + "</b> " + (yes ? "usa " : "não usa ") + f[0] + ". A lista completa: " + esc(inProject.tecnologias || "não informada") + ".";
      r.chips = next(inProject);
      return r;
    }
    if (f[2]) r.html = "<b>" + f[0] + ":</b> " + f[2];
    if (used.length) {
      r.html += (r.html ? " " : "") + "Ele usou <b>" + f[0] + "</b> em: " + used.map(function (p) { return '<a href="projeto.html#' + p.id + '">' + esc(short(p)) + "</a>"; }).join(", ") + ".";
      if (used.length === 1) state.project = used[0].id;
    }
    if (!r.html) r.html = "<b>" + f[0] + "</b> faz parte das ferramentas dele, mas não tenho mais detalhes.";
    r.chips = used.slice(0, 2).map(function (p) { return short(p); }).concat("Que ferramentas ele usa?");
    return r;
  }
  function whichProject(a) {
    state.pending = a.id;
    return { id: "qual?:" + a.id, label: a.nome + ", falta saber de qual projeto", html: "De qual projeto?", chips: shown.filter(function (p) { return has(p, a); }).map(short) };
  }
  function miss() {
    state.misses++;
    var r = { id: "naosei", label: null };
    if (state.misses === 1) { r.html = "Não entendi. Pode dizer de outro jeito, com poucas palavras? Ou escolha um caminho:"; r.chips = ["O que você sabe?", "Quais são os projetos?", "Qual é a experiência dele?"]; }
    else if (state.misses === 2) { r.html = "Ainda não peguei. Talvez seja algo que não me ensinaram. Eu sei responder sobre estes assuntos:"; r.chips = ["Projetos", "Experiência", "Ferramentas", "Formação", "Currículo", "Contato"]; }
    else { r.html = "Essa eu não sei mesmo, e não vou inventar. O Alex responde por aqui: " + DADOS.MAIL + "."; r.chips = ["Como entro em contato?", "O que você sabe?"]; }
    return r;
  }

  // Uma frase, uma resposta. Devolve null quando não entende.
  function one(ws, weak) {
    var p = take(ws, names), rest = p ? p.rest : ws, h = take(rest, tools), G, A, a, why = "";
    // "o relatório tem testes?" | "o vetrama usa python?"
    if (p) {
      if (h) return tool(h.hit.f ? h.hit : { f: null, name: h.hit.name }, h.hit.f ? p.hit.p : null);
      A = aspects(rest);
      a = rest.length && A[0] && A[0].s >= 0.4 ? A[0].t : null;
      if (!a && state.pending && useful(rest).length < 2) a = byId[state.pending];
      return score(project(p.hit.p, a || byId.oque), a && A[0] ? A[0].s : 1, A, a && A[0] ? A[0].x : p.hit.w.join(" "));
    }
    G = general(ws); A = aspects(ws);
    var g = G[0] || { s: 0 }, b = A[0] || { s: 0 }, ctx = find(state.project);
    if (h) {
      var known = byId[["chatbots", "contato"][0]];
      // "vocês usam ChatGPT?" e "quem é o Alex no GitHub?" são assuntos, não ferramentas
      if (!(g.s >= 0.8 && h.hit.f && h.hit.f[0] === "Git e GitHub") && !(g.s === 1 && g.t !== known)) return score(tool(h.hit, null), 1, G, h.hit.w.join(" "));
    }
    // Pergunta que depende do projeto: usa o da conversa ou pergunta qual
    if (b.s >= CERTO && b.t.id !== "oque" && (ctx ? b.s >= g.s - 0.12 : b.s >= SOZINHO && b.s > g.s + 0.1)) {
      if (ctx) return score(project(ctx, b.t, "Usei o projeto da conversa: " + short(ctx)), b.s, A, b.x);
      return score(whichProject(b.t), b.s, A, b.x);
    }
    if (ctx && b.t && b.t.id === "oque" && b.s >= 0.6 && b.s > g.s) return score(project(ctx, b.t, "Usei o projeto da conversa: " + short(ctx)), b.s, A, b.x);
    if (g.s >= CERTO && (g.s >= 0.75 || !G[1] || g.s - G[1].s >= PERTO)) return score(topic(g.t), g.s, G, g.x);
    if (weak || g.s < TALVEZ || general.known(ws) < (g.s < 0.42 ? 0.51 : 0.5)) return null;
    // Em dúvida: pergunta de volta em vez de chutar
    var opts = G.filter(function (x) { return x.s >= TALVEZ && x.s >= g.s - 0.2; }).slice(0, 3);
    return score({ id: "duvida", label: "em dúvida entre " + opts.map(function (o) { return o.t.nome; }).join(", "), html: opts.length > 1 ? "Fiquei em dúvida. Você quer saber sobre:" : "Acho que é isso, mas confirme para mim:",
      chips: opts.map(function (o) { return { text: cap(o.t.nome), send: o.t.ex[0] }; }).concat("Nenhum desses") }, g.s, G, g.x);
  }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function score(r, s, list, x) { r.score = s; r.rank = (list || []).filter(function (o) { return o.s > 0.05; }).slice(0, 3).map(function (o) { return { nome: o.t.nome, s: o.s }; }); r.example = x; return r; }

  function answer(text) {
    var fixes = [], ws = correct(tokens(text), fixes), flat = tokens(text).join(" "), r = null;
    var open = state.pending; state.turn++;
    // Respostas curtas dependem do que o bot acabou de dizer
    if (state.last && state.last.chips.length && /^(sim|s|quero|quero sim|pode ser|claro|isso|isso mesmo|ok|pode|aham|uhum|manda|bora)$/.test(flat)) {
      var c = state.last.chips[0]; r = answer(c.send || c); r.why = "Você aceitou a primeira sugestão"; r.fixes = fixes; return r;
    }
    if (/^(nao|n|nao quero|agora nao|nenhum|nenhum desses|nenhuma|nenhuma dessas)$/.test(flat)) {
      r = { id: "nao", label: "nenhuma das opções", html: "Sem problema. Me diga com outras palavras o que você procura, ou escreva para " + DADOS.MAIL + ".", chips: ["O que você sabe?", "Como entro em contato?"] };
    } else if (/^(nao (era|foi|e) (isso|bem isso)( que (eu )?(perguntei|quero|quis|queria).*)?|nao foi (isso|o) que (eu )?(perguntei|quis dizer|quis|queria)|voce (entendeu|respondeu|esta|ta) errado.*|entendeu errado|resposta errada|errado|errou)$/.test(flat)) {
      var alt = (state.last && state.last.alt || []).slice(0, 2);
      r = { id: "errei", label: "correção", html: alt.length ? "Desculpe, entendi errado. Seria um destes?" : "Desculpe, entendi errado. Pode dizer de outro jeito?", chips: alt.concat("O que você sabe?") };
    } else if (!ws.length) r = miss();
    else {
      // Duas perguntas na mesma mensagem: só separa se as duas partes forem claras
      var parts = plain(text).split(/[?!.;\n]+|,? e (?=qual|quais|onde|como|quanto|quem|o que|tem |ele |quero)/).map(function (x) { return correct(tokens(x), []); }).filter(function (x) { return x.length; });
      if (parts.length > 1 && parts.length < 4) {
        var save = JSON.stringify(state), list = parts.map(function (x) { return one(x, true); });
        var ids = {}, good = list.filter(function (x) { return x && x.id !== "saudacao" && !ids[x.id] && (ids[x.id] = 1); });
        if (good.length > 1) {
          r = good[good.length - 1];
          r = { id: good.map(function (g) { return g.id; }).join("+"), label: good.map(function (g) { return g.label; }).join(" + "), html: good.map(function (g) { return "<p>" + g.html + "</p>"; }).join(""), chips: r.chips, score: Math.min.apply(null, good.map(function (g) { return g.score; })), rank: r.rank, why: "Achei " + good.length + " perguntas na mesma mensagem" };
        } else { state = JSON.parse(save); if (good.length) r = one(parts[list.indexOf(good[0])], true); }
      }
      if (!r) r = one(ws);
      if (!r) { var G = general(ws); r = score(miss(), G[0] ? G[0].s : 0, G, G[0] && G[0].x); }
    }
    if (r.id !== "naosei") state.misses = 0;
    if (state.pending === open) state.pending = null; // a pergunta "de qual projeto?" só vale para a resposta seguinte
    r.fixes = fixes;
    r.chips = (r.chips || []).slice(0, 6);
    var G2 = general(ws);
    state.last = { chips: r.chips, alt: G2.slice(0, 3).filter(function (o) { return o.t.nome !== r.label && o.s > 0.15; }).map(function (o) { return { text: cap(o.t.nome), send: o.t.ex[0] }; }) };
    return r;
  }
  return {
    answer: answer, reset: reset,
    save: function () { return state; },
    see: function (id) { if (find(id)) state.project = id; return find(id); },
    chips: function (id) { return next(find(id)); }
  };
}
if (typeof module !== "undefined") module.exports = criarBot;
