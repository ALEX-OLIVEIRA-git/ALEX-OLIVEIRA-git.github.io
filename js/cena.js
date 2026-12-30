// Cena 3D: os mesmos blocos formam o objeto de cada tela e se rearranjam conforme a página rola.
// Cada <div class="stage" data-shape="nome"> diz onde o objeto fica e qual desenho usar.
import {
  WebGLRenderer, Scene, PerspectiveCamera, InstancedMesh, MeshStandardMaterial, ShadowMaterial,
  PlaneGeometry, Mesh, DirectionalLight, Object3D, Color, PMREMGenerator, PCFShadowMap,
  DynamicDrawUsage, RoundedBoxGeometry, RoomEnvironment
} from "./three.min.js";

const C = { ink: "#160F2B", white: "#FFFFFF", coral: "#FF4B2B", yellow: "#FFC400", blue: "#2B59FF", green: "#0B7A4B", lilac: "#A98BFF", sky: "#6CC4FF", grey: "#C9C3DA" };

// ---------- Desenhos ----------
// put(x, y, z, cor) num espaço de blocos; o desenho é centralizado e ajustado ao tamanho do stage.
function shape(build) {
  const map = new Map();
  build((x, y, z, c) => map.set(x + "," + y + "," + z, [x, y, z, c]));
  const all = [...map.values()];
  // blocos cercados por todos os lados não aparecem
  const cells = all.filter(([x, y, z]) => ![[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]
    .every(d => map.has((x + d[0]) + "," + (y + d[1]) + "," + (z + d[2]))));
  const mid = i => (Math.max(...all.map(c => c[i])) + Math.min(...all.map(c => c[i]))) / 2;
  const span = i => Math.max(...all.map(c => c[i])) - Math.min(...all.map(c => c[i])) + 1;
  const m = [mid(0), mid(1), mid(2)], size = Math.max(span(0), span(1));
  return cells.map(([x, y, z, c]) => ({ x: (x - m[0]) / size, y: (y - m[1]) / size, z: (z - m[2]) / size, s: 1 / size, c: new Color(c) }));
}
const box = (put, x0, x1, y0, y1, z0, z1, c) => {
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) put(x, y, z, c);
};
const art = (put, rows, z0, z1, colors, ox = 0, oy = 0) => rows.forEach((row, r) => [...row].forEach((ch, x) => {
  if (colors[ch]) for (let z = z0; z <= z1; z++) put(x + ox, rows.length - 1 - r + oy, z, colors[ch]);
}));

const SHAPES = {
  bubble: put => {
    art(put, [
      "..###########..",
      ".#############.",
      "###############",
      "###############",
      "###############",
      "###############",
      "###############",
      "###############",
      ".#############.",
      "..###########..",
      "..####.........",
      "..###..........",
      "..#............"], 0, 3, { "#": C.coral });
    for (const x of [2, 6, 10]) box(put, x, x + 2, 6, 8, 4, 4, C.white);
  },
  code: put => art(put, [
    "....##.....@@.##....",
    "...##......@@..##...",
    "..##......@@....##..",
    ".##.......@@.....##.",
    "##.......@@.......##",
    "##.......@@.......##",
    ".##.....@@.......##.",
    "..##....@@......##..",
    "...##..@@......##...",
    "....##.@@.....##...."], 0, 3, { "#": C.coral, "@": C.yellow }),
  camera: put => {
    box(put, 0, 15, 0, 9, 0, 4, C.ink);
    box(put, 0, 15, 7, 7, 0, 4, C.white);
    box(put, 5, 10, 10, 11, 0, 4, C.ink);
    box(put, 1, 3, 10, 10, 1, 3, C.coral);
    box(put, 13, 14, 8, 8, 5, 5, C.white);
    for (let x = 0; x < 16; x++) for (let y = 0; y < 10; y++) {
      const d = Math.hypot(x - 7.5, y - 4.5);
      if (d < 4.2) for (let z = 5; z <= 6; z++) put(x, y, z, d > 3 ? C.white : C.blue);
      if (d < 3 && d < 1.2) put(x, y, 7, C.sky);
    }
  },
  page: put => {
    art(put, [
      "#########...",
      "#########@..",
      "#########@@.",
      "############", "############", "############", "############", "############",
      "############", "############", "############", "############", "############", "############", "############"], 0, 2, { "#": C.white, "@": C.grey });
    [[12, 2, 5, C.coral], [9, 2, 9, C.ink], [7, 2, 7, C.ink], [5, 2, 9, C.ink], [3, 2, 6, C.coral]].forEach(([y, a, b, c]) => box(put, a, b, y, y, 3, 3, c));
  },
  bars: put => {
    [[0, 4, C.sky], [4, 7, C.lilac], [8, 10, C.yellow], [12, 14, C.coral]].forEach(([x, h, c]) => box(put, x, x + 2, 1, h, 0, 2, c));
    box(put, -1, 15, 0, 0, -1, 3, C.white);
  },
  coin: put => {
    const S = ["..##..", ".#####", "##....", ".####.", "....##", "#####.", "..##.."];
    for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) {
      const d = Math.hypot(x - 7.5, y - 7.5);
      if (d < 8) for (let z = 0; z <= 2; z++) put(x, y, z, C.yellow);
      if (d < 8 && d > 6.6) put(x, y, 3, "#FF9D00");
    }
    art(put, S, 3, 3, { "#": C.green }, 5, 4);
    box(put, 7, 8, 3, 3, 3, 3, C.green); box(put, 7, 8, 11, 11, 3, 3, C.green);
  },
  calendar: put => {
    box(put, 0, 14, 0, 11, 0, 2, C.white);
    box(put, 0, 14, 11, 13, 0, 2, C.ink);
    for (const x of [3, 11]) box(put, x, x, 12, 15, 3, 3, C.yellow);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
      const on = i === 2 && j === 1, x = 1 + i * 3 + (i > 1 ? 1 : 0), y = 1 + j * 3;
      box(put, x, x + 1, y, y + 1, 3, on ? 4 : 3, on ? C.blue : C.grey);
    }
  },
  robot: put => {
    box(put, 0, 14, 0, 10, 0, 6, C.lilac);
    box(put, 1, 13, 1, 9, 7, 7, C.ink);
    for (const x of [3, 9]) box(put, x, x + 2, 5, 7, 8, 8, C.yellow);
    box(put, 4, 10, 2, 2, 8, 8, C.white); put(3, 3, 8, C.white); put(11, 3, 8, C.white);
    box(put, 7, 7, 11, 12, 3, 3, C.ink); box(put, 6, 8, 13, 14, 2, 4, C.coral);
    box(put, -1, -1, 3, 7, 2, 4, C.coral); box(put, 15, 15, 3, 7, 2, 4, C.coral);
  },
  envelope: put => {
    box(put, 0, 16, 0, 11, 0, 2, C.white);
    for (let x = 0; x <= 16; x++) {
      const y = 11 - Math.round((8 - Math.abs(x - 8)) * 0.8);
      put(x, y, 3, C.coral); if (y < 11) put(x, y + 1, 3, C.coral);
    }
    box(put, 7, 9, 4, 6, 4, 4, C.ink);
  }
};

const stages = [...document.querySelectorAll(".stage")];
const canvas = document.getElementById("cena");
const still = matchMedia("(prefers-reduced-motion: reduce)");

let renderer = null;
try { renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" }); }
catch (e) { canvas.remove(); } // sem WebGL a página funciona só com texto e imagens
if (renderer && stages.length) start();

function start() {
  const scene = new Scene();
  const FOV = 24, camera = new PerspectiveCamera(FOV, 1, 10, 20000);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.62;
  const sun = new DirectionalLight("#ffffff", 2.1);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.002;
  scene.add(sun, sun.target);
  const floor = new Mesh(new PlaneGeometry(1, 1), new ShadowMaterial({ opacity: 0.3, color: "#160F2B" }));
  floor.receiveShadow = true;
  scene.add(floor);

  // Cada desenho vira uma lista de N posições, com a mesma quantidade de blocos
  const valid = n => (SHAPES[n] ? n : "code");
  const names = stages.map(s => valid(s.dataset.shape));
  const built = {};
  // Todos os desenhos ficam prontos, porque a lista "Mais projetos" troca de objeto a qualquer momento
  for (const n in SHAPES) built[n] = shape(SHAPES[n]);
  const N = Math.max(...Object.values(built).map(c => c.length));
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sets = {};
  for (const n in built) {
    const cells = built[n].slice();
    for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
    sets[n] = Array.from({ length: N }, (_, i) => cells[i % cells.length]);
  }
  const wild = Array.from({ length: N }, () => ({ x: rnd() - 0.5, y: rnd() - 0.5, z: rnd() - 0.2, d: rnd() * 0.45, a: rnd() * 6.28 }));

  const mesh = new InstancedMesh(new RoundedBoxGeometry(0.97, 0.97, 0.97, 2, 0.14), new MeshStandardMaterial({ roughness: 0.38 }), N);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.setColorAt(0, new Color());
  scene.add(mesh);

  let W = 0, H = 0, rects = [];
  function measure() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, W < 700 ? 1.75 : 2));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.position.z = H / 2 / Math.tan(FOV * Math.PI / 360); // 1 unidade = 1 pixel em z = 0
    camera.updateProjectionMatrix();
    rects = stages.map(s => { const r = s.getBoundingClientRect(); 
      // Dentro de .pin o objeto acompanha a rolagem entre o começo e o fim da coluna
      const c = s.closest(".pin")?.getBoundingClientRect() || r, half = r.height / 2;
      return { x: r.left + r.width / 2, y0: c.top + scrollY + half, y1: Math.max(c.top + half, c.bottom - half) + scrollY, w: r.width };
    });
    wake();
  }

  const o = new Object3D(), col = new Color();
  const ease = t => t * t * (3 - 2 * t), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, px: -9999, py: -9999 };
  const t0 = performance.now();
  let shown = scrollY, last = "", sleeping = false;

  // Troca de objeto pedida pela lista "Mais projetos"
  const swaps = stages.map(() => null);
  stages.forEach((s, k) => s.addEventListener("objeto", e => {
    const to = valid(e.detail), w = swaps[k];
    if (to === (w ? w.to : names[k])) return;
    const now = performance.now();
    if (w && now - w.t < 900) { w.next = to; return; } // termina a troca atual antes da próxima
    swaps[k] = { from: names[k], to, t: now };
    wake();
  }));
  function swapping(k, now) {
    const w = swaps[k];
    if (!w) return null;
    const m = still.matches ? 1 : (now - w.t) / 900;
    if (m < 1) return { from: w.from, to: w.to, m };
    names[k] = w.to;
    swaps[k] = w.next && w.next !== w.to ? { from: w.to, to: w.next, t: now } : null;
    return null;
  }

  // Em que desenho estamos? O foco de um stage é a rolagem que o deixa no centro da tela.
  function where(y) {
    const max = document.documentElement.scrollHeight - H;
    const from = rects.map(r => clamp(r.y0 - H / 2, 0, max)), to = rects.map(r => clamp(r.y1 - H / 2, 0, max));
    let i = 0;
    while (i < rects.length - 2 && y > from[i + 1]) i++;
    const t = clamp((y - to[i]) / Math.max(1, from[i + 1] - to[i]), 0, 1);
    return { i, t: clamp((t - 0.28) / 0.44, 0, 1) };
  }
  const place = r => clamp(scrollY + H / 2, r.y0, r.y1);

  function frame(now) {
    const time = (now - t0) / 1000, calm = still.matches;
    shown += (scrollY - shown) * (calm ? 1 : 0.16);
    mouse.x += (mouse.tx - mouse.x) * 0.07; mouse.y += (mouse.ty - mouse.y) * 0.07;
    const { i, t } = where(shown);
    let A = sets[names[i]], B = sets[names[i + 1]], mix = t, birth = 1, loose = 1.1;
    if (!calm && i === 0 && t === 0) {
      // Abertura: os blocos chegam, formam a conversa e alternam com o código
      birth = clamp(time / 1.5, 0, 1);
      const c = Math.max(0, time - 3.2) % 9;
      const loop = time < 3.2 ? 0 : c < 1.6 ? c / 1.6 : c < 4.6 ? 1 : c < 6.2 ? 1 - (c - 4.6) / 1.6 : 0;
      B = sets.code; mix = loop;
      loose = 0.3; // ao lado do nome os blocos se soltam pouco, para não passar por cima das letras
    }
    else {
      const w = swapping(i, now);
      if (w && t === 0) { A = sets[w.from]; B = sets[w.to]; mix = w.m; }
      else { A = sets[names[i]]; B = sets[names[i + 1]]; }
    }
    // Objetos muito distantes não atravessam o texto: um some rolando e o próximo já espera no lugar
    const a = rects[i], b = rects[i + 1], far = b.y0 - a.y1 > H * 1.7;
    if (far && t > 0) mix = t < 0.5 ? 0 : 1;
    const e = far ? (t < 0.5 ? 0 : 1) : ease(t), size = a.w + (b.w - a.w) * e;
    const cx = a.x + (b.x - a.x) * e - W / 2;
    const cy = H / 2 - (place(a) + (place(b) - place(a)) * e - scrollY);
    const float = calm ? 0 : Math.sin(time * 0.9) * size * 0.018;
    const key = [calm, i, t, size, cx, cy, names[i]].join();
    const off = Math.abs(cy) > H / 2 + size * 1.2;
    if (!(calm && key === last) && !(off && last === "off")) {
      last = off ? "off" : key;
      const ry = -0.42 + mouse.x * 0.45 + (calm ? 0 : Math.sin(time * 0.5) * 0.08), rx = 0.2 + mouse.y * 0.3;
      const sy = Math.sin(ry), kY = Math.cos(ry), sx = Math.sin(rx), kX = Math.cos(rx);
      const S = size * 0.86;
      for (let n = 0; n < N; n++) {
        const p = A[n], q = B[n], w = wild[n];
        const k = ease(clamp((mix * 1.45 - w.d), 0, 1)), burst = Math.sin(k * Math.PI);
        const in_ = ease(clamp(birth * 1.45 - w.d, 0, 1)), out = 1 - in_;
        const x = (p.x + (q.x - p.x) * k + w.x * burst * loose + w.x * out * 0.2) * S;
        const y = (p.y + (q.y - p.y) * k + w.y * burst * loose + w.y * out * 0.2) * S;
        const z = (p.z + (q.z - p.z) * k + w.z * burst * loose * 0.8 + w.z * out * 0.5) * S;
        const x1 = x * kY + z * sy, z1 = z * kY - x * sy, y1 = y * kX - z1 * sx, z2 = z1 * kX + y * sx;
        let X = cx + x1, Y = cy + float + y1, Z = z2 + S * 0.32;
        // o cursor empurra os blocos
        const dx = X - mouse.px, dy = Y - mouse.py, d = Math.hypot(dx, dy), R = size * 0.24;
        if (d < R && !calm) { const f = (1 - d / R) ** 2 * size * 0.16; X += dx / (d || 1) * f; Y += dy / (d || 1) * f; Z += f * 1.4; }
        o.position.set(X, Y, Z);
        const spin = burst * w.a + out * w.a;
        o.rotation.set(rx + spin, ry + spin, 0, "XYZ");
        o.scale.setScalar(Math.max(0.001, (p.s + (q.s - p.s) * k) * S * (1 - burst * 0.25) * in_));
        o.updateMatrix(); mesh.setMatrixAt(n, o.matrix);
        mesh.setColorAt(n, col.lerpColors(p.c, q.c, k));
      }
      mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
      sun.position.set(cx - size * 0.9, cy + size * 1.3, size * 2.4);
      sun.target.position.set(cx, cy, 0);
      const s = sun.shadow.camera, r = size * 1.25;
      s.left = s.bottom = -r; s.right = s.top = r; s.near = 1; s.far = size * 6; s.updateProjectionMatrix();
      floor.position.set(cx, cy, -size * 0.12); floor.scale.setScalar(size * 4);
      renderer.render(scene, camera);
    }
    if ((calm && !swaps.some(Boolean)) || document.hidden) sleeping = true; else requestAnimationFrame(frame);
  }
  function wake() { if (sleeping) { sleeping = false; requestAnimationFrame(frame); } }

  addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    mouse.tx = e.clientX / W * 2 - 1; mouse.ty = e.clientY / H * 2 - 1;
    mouse.px = e.clientX - W / 2; mouse.py = H / 2 - e.clientY;
  }, { passive: true });
  addEventListener("scroll", wake, { passive: true });
  document.addEventListener("visibilitychange", wake);
  still.addEventListener("change", wake);
  new ResizeObserver(measure).observe(document.body);
  addEventListener("resize", measure);
  measure();
  requestAnimationFrame(frame);
}
