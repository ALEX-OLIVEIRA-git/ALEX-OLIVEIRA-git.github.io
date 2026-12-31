// Confere o que o chatbot entende. Rode com: node testes/bot.js
// Cada linha: [frase, resposta esperada]. Numa conversa, as frases são ditas em sequência.
const path = require("path"), fs = require("fs");
const raiz = path.join(__dirname, "..");
const PROJETOS = new Function(fs.readFileSync(path.join(raiz, "js/projetos.js"), "utf8") + "; return PROJETOS;")();
const criarBot = require("../js/bot-motor.js"), DADOS = require("../js/bot-dados.js");
const { frases, conversas } = JSON.parse(fs.readFileSync(path.join(__dirname, "frases.json"), "utf8"));
let ok = 0, total = 0;
const confere = (bot, frase, esperado, onde) => {
  const r = bot.answer(frase); total++;
  if ([].concat(esperado).includes(r.id)) ok++;
  else console.log(`ERRO ${onde}: "${frase}" → ${r.id} (${Math.round((r.score || 0) * 100)}%), esperado ${esperado}`);
  if (/undefined|null|NaN/.test(r.html)) { console.log(`TEXTO QUEBRADO: "${frase}" → ${r.html}`); process.exitCode = 1; }
};
for (const [f, e] of frases) confere(criarBot(DADOS, PROJETOS), f, e, "frase");
const soltas = ok;
conversas.forEach((c, i) => { const bot = criarBot(DADOS, PROJETOS); c.forEach(([f, e]) => confere(bot, f, e, "conversa " + (i + 1))); });
// Todo botão sugerido precisa levar a uma resposta de verdade
const vistos = new Set(), fila = DADOS.ASSUNTOS.map(t => t.ex[0]);
let botoes = 0;
while (fila.length) {
  const f = fila.shift(); if (vistos.has(f)) continue; vistos.add(f);
  const bot = criarBot(DADOS, PROJETOS), r = bot.answer(f);
  for (const c of r.chips) {
    const t = c.send || c, s = JSON.stringify(bot.save()), x = bot.answer(t); bot.reset(JSON.parse(s)); botoes++;
    if (["naosei", "duvida"].includes(x.id)) { console.log(`BOTÃO SEM RESPOSTA: "${f}" > "${t}" → ${x.id}`); process.exitCode = 1; }
    fila.push(t);
  }
}
console.log(`Frases soltas: ${soltas}/${frases.length}. Conversas: ${ok - soltas}/${total - frases.length}. Botões conferidos: ${botoes}.`);
if (ok < total) process.exitCode = 1;
