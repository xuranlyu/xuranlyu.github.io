// Four hundred guests, a roulette wheel and the account of the house.
// Roulette with 36 numbers and some zeros. Everything here is exact, up to rounding in the machine.
function makeWheel() {
  const PURSE = 127;
  // The chance to have w hits in n spins, for all w.
  function hits(n, p) {
    let a = [1];
    for (let i = 0; i < n; i++) {
      const b = new Array(a.length + 1).fill(0);
      a.forEach((v, w) => {
        b[w] += v * (1 - p);
        b[w + 1] += v * p;
      });
      a = b;
    }
    return a;
  }
  // A chip on k numbers each time: the share of guests who are ahead after n spins.
  function ahead(n, k, zeros) {
    return hits(n, k / (36 + zeros)).reduce((s, v, w) => s + (36 * w > n * k ? v : 0), 0);
  }
  // The boldest guest wants to get from the share x of his goal to all of it, on red, with chance p each time.
  function bold(x, p) {
    let f = 1,
      add = 0;
    for (let i = 0; i < 60 && x > 0 && x < 1; i++) {
      if (x <= 0.5) {
        f *= p;
        x *= 2;
      } else {
        add += f * p;
        f *= 1 - p;
        x = 2 * x - 1;
      }
    }
    return add + (x >= 1 ? f : 0);
  }
  // Steps of one unit from i until 0 or N.
  function steps(i, N, p) {
    const r = (1 - p) / p;
    return Math.abs(r - 1) < 1e-12 ? i / N : (Math.pow(r, i) - 1) / (Math.pow(r, N) - 1);
  }
  return { PURSE, hits, ahead, bold, steps };
}
if (typeof module !== "undefined") module.exports = makeWheel;

// ==================================================================== the page
(function () {
  if (typeof document === "undefined") return;
  const root = document.getElementById("casino-demo");
  if (!root) return;
  const Q = makeWheel();
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let seed = (Math.random() * 2 ** 32) >>> 0;
  function rnd() {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // ---------------------------------------------------------------- colours and canvases
  function ink() {
    const cs = getComputedStyle(document.documentElement);
    const get = (n) => cs.getPropertyValue(n).trim();
    const dark = document.documentElement.dataset.theme === "dark";
    return {
      dark,
      ink: get("--ink"),
      muted: get("--muted"),
      line: get("--line"),
      accent: get("--accent"),
      clay: get("--clay"),
      gold: get("--gold"),
      page: get("--page"),
      floor: dark ? "#2c2a28" : "#eef1f3",
      level: dark ? "#8b867d" : "#aab4bd",
      wood: dark ? "#6d5a3c" : "#c9ad7c",
      red: dark ? "#c4563f" : "#b0402c",
      black: dark ? "#111010" : "#26303b",
      green: dark ? "#4f8f6a" : "#3f7d5a",
      font: getComputedStyle(document.body).fontFamily,
    };
  }
  let C = ink();
  const rgb = (c) => {
    if (c[0] !== "#") return c.match(/\d+/g).map(Number);
    const h = c.replace("#", "");
    const f = h.length === 3 ? h.replace(/./g, "$&$&") : h;
    return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16));
  };
  const mix = (a, b, t) => {
    const [x, y] = [rgb(a), rgb(b)];
    return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(" ")})`;
  };
  function sheet(canvas) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h };
  }

  // ---------------------------------------------------------------- looking at things from the side
  // A parallel view: turn by yaw, tilt by pitch. Far things are drawn first.
  function camera(view, box, w, h, mid, pad) {
    const [cx, cy, cz] = mid;
    const co = Math.cos(view.yaw);
    const si = Math.sin(view.yaw);
    const sp = Math.sin(view.pitch);
    const cp = Math.cos(view.pitch);
    const flat = (x, y, z) => [(x - cx) * co - (y - cy) * si, -((x - cx) * si + (y - cy) * co) * sp - (z - cz) * cp];
    let [x0, x1, y0, y1] = [1e9, -1e9, 1e9, -1e9];
    for (const x of [box[0], box[3]])
      for (const y of [box[1], box[4]])
        for (const z of [box[2], box[5]]) {
          const [a, b] = flat(x, y, z);
          x0 = Math.min(x0, a);
          x1 = Math.max(x1, a);
          y0 = Math.min(y0, b);
          y1 = Math.max(y1, b);
        }
    const k = Math.min((w - pad[1] - pad[3]) / (x1 - x0), (h - pad[0] - pad[2]) / (y1 - y0));
    const ox = pad[3] + (w - pad[1] - pad[3]) / 2 - (k * (x0 + x1)) / 2;
    const oy = pad[0] + (h - pad[0] - pad[2]) / 2 - (k * (y0 + y1)) / 2;
    const at = (x, y, z) => {
      const [a, b] = flat(x, y, z);
      return [ox + k * a, oy + k * b];
    };
    return { at, k, co, si, sp, cp, depth: (x, y) => (x - cx) * si + (y - cy) * co };
  }
  function poly(ctx, pts, fill, stroke) {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke || fill;
    ctx.lineWidth = stroke ? 0.8 : 0.6;
    ctx.stroke();
  }
  // A box on the floor. The two sides that face away are left out.
  function brick(ctx, cam, [x0, y0, x1, y1, z0, z1], top, sx, sy) {
    const { at, co, si } = cam;
    if (Math.abs(si) > 1e-3) {
      const x = si > 0 ? x0 : x1;
      poly(ctx, [at(x, y0, z0), at(x, y1, z0), at(x, y1, z1), at(x, y0, z1)], sx);
    }
    if (Math.abs(co) > 1e-3) {
      const y = co > 0 ? y0 : y1;
      poly(ctx, [at(x0, y, z0), at(x1, y, z0), at(x1, y, z1), at(x0, y, z1)], sy);
    }
    poly(ctx, [at(x0, y0, z1), at(x1, y0, z1), at(x1, y1, z1), at(x0, y1, z1)], top);
  }
  const shades = {};
  function shade(c) {
    return shades[c] || (shades[c] = [c, mix(c, "#000000", 0.32), mix(c, "#000000", 0.18)]);
  }
  // Drag to turn, with a finger too. Up and down still scrolls the page on a phone.
  function turnable(canvas, view, redraw) {
    let from = null;
    canvas.style.touchAction = "pan-y";
    canvas.style.cursor = "grab";
    canvas.addEventListener("pointerdown", (e) => {
      from = [e.clientX, e.clientY, view.yaw, view.pitch];
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!from) return;
      view.yaw = from[2] - (e.clientX - from[0]) / 170;
      if (e.pointerType === "mouse") view.pitch = Math.min(1.45, Math.max(0.35, from[3] + (e.clientY - from[1]) / 220));
      redraw();
    });
    const end = () => {
      from = null;
      canvas.style.cursor = "grab";
    };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);
    canvas.tabIndex = 0;
    canvas.addEventListener("keydown", (e) => {
      const d = { ArrowLeft: [0.12, 0], ArrowRight: [-0.12, 0], ArrowUp: [0, 0.08], ArrowDown: [0, -0.08] }[e.key];
      if (!d) return;
      e.preventDefault();
      view.yaw += d[0];
      view.pitch = Math.min(1.45, Math.max(0.35, view.pitch + d[1]));
      redraw();
    });
  }
  // Text that lies on something flat.
  function letter(ctx, cam, text, x, y, z, size, color) {
    const [ox, oy] = cam.at(x, y, z);
    const [ax, ay] = cam.at(x + 1, y, z);
    const [bx, by] = cam.at(x, y - 1, z);
    ctx.save();
    ctx.transform(ax - ox, ay - oy, bx - ox, by - oy, ox, oy);
    ctx.font = `600 ${size}px ${C.font}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }

  // ---------------------------------------------------------------- wheels
  const EURO = "0 32 15 19 4 21 2 25 17 34 6 27 13 36 11 30 8 23 10 5 24 16 33 1 20 14 31 9 22 18 29 7 28 12 35 3 26".split(" ");
  const US = "0 28 9 26 30 11 7 20 32 17 5 22 34 15 3 24 36 13 1 00 27 10 25 29 12 8 19 31 18 6 21 33 16 4 23 35 14 2".split(" ");
  const ORDER = [EURO.slice(1), EURO, US, ["000", ...US]];
  const REDS = new Set("1 3 5 7 9 12 14 16 18 19 21 23 25 27 30 32 34 36".split(" "));
  const kind = (n) => (n[0] === "0" ? "green" : REDS.has(n) ? "red" : "black");
  const HIT = { red: (n) => REDS.has(n), dozen: (n) => n[0] !== "0" && Number(n) <= 12, one: (n) => n === "17", double: (n) => REDS.has(n) };
  const COVER = { red: 18, dozen: 12, one: 1, double: 18 };

  // ---------------------------------------------------------------- the guests
  // Four hundred of them, five deep around the wheel.
  const SIDE = 25;
  const GUESTS = [];
  for (let y = 0; y < SIDE; y++) for (let x = 0; x < SIDE; x++) if (x < 5 || x >= 20 || y < 5 || y >= 20) GUESTS.push([x, y]);
  const N = GUESTS.length;
  const OWNER = GUESTS.findIndex(([x, y]) => x === 12 && y === 4);
  const PURSE = Q.PURSE;

  const s = { bet: "red", zeros: 1, one: 0, close: 35, yaw: -0.42, pitch: 0.86, seen: true };
  let E = null; // this evening
  let house = null; // many evenings, seen from the house
  let exact = []; // the chance to be ahead after each spin

  // What a guest puts on the table next, if his last stake was h.
  function next(x, h, won) {
    if (s.bet !== "double") return Math.min(1, x);
    const want = won ? 1 : 2 * h;
    return want <= x ? want : Math.min(1, x);
  }
  // The guests who double, worked out exactly: chips from 0 to 400 and seven possible stakes.
  function doublers(n, zeros) {
    const p = 18 / (36 + zeros);
    const M = 260;
    let a = new Float64Array(M * 7);
    a[PURSE * 7] = 1;
    const out = [0];
    for (let t = 0; t < n; t++) {
      const b = new Float64Array(M * 7);
      for (let x = 0; x < M; x++)
        for (let j = 0; j < 7; j++) {
          const v = a[x * 7 + j];
          if (!v) continue;
          const h = 2 ** j;
          if (x < h) {
            b[x * 7] += v;
            continue;
          }
          b[Math.min(M - 1, x + h) * 7] += v * p;
          b[(x - h) * 7 + (2 * h <= x - h && j < 6 ? j + 1 : 0)] += v * (1 - p);
        }
      a = b;
      let up = 0;
      for (let x = PURSE + 1; x < M; x++) for (let j = 0; j < 7; j++) up += a[x * 7 + j];
      out.push(up);
    }
    return out;
  }
  function settle() {
    const k = COVER[s.bet];
    exact = s.bet === "double" ? doublers(s.close, s.zeros) : Array.from({ length: s.close + 1 }, (_, n) => (n ? Q.ahead(n, k, s.zeros) : 0));
    house = { ends: [], low: 0, scale: 0 };
    evenings(1e9, 60);
    const mean = house.ends.reduce((a, b) => a + b, 0) / house.ends.length;
    const sd = Math.sqrt(house.ends.reduce((a, b) => a + (b - mean) ** 2, 0) / house.ends.length);
    const want = Math.abs(mean) + 4 * sd;
    const ten = 10 ** Math.floor(Math.log10(want));
    house.scale = [1, 2, 3, 5, 10].map((m) => m * ten).find((v) => v >= want);
    house.past = [];
    open();
  }
  // Whole evenings without a picture, only for the books of the house.
  function evenings(until, most) {
    const total = 36 + s.zeros;
    const k = COVER[s.bet];
    const crowd = s.one ? 1 : N;
    while (house.ends.length < most && (until === 1e9 || performance.now() < until)) {
      let sum = 0;
      for (let g = 0; g < crowd; g++) {
        let x = PURSE;
        if (s.bet === "double") {
          let h = 1;
          for (let t = 0; t < s.close && h; t++) {
            const won = rnd() * total < k;
            x += won ? h : -h;
            h = next(x, h, won);
          }
        } else {
          let w = 0;
          for (let t = 0; t < s.close; t++) if (rnd() * total < k) w++;
          x += (36 / k) * w - s.close;
        }
        sum += PURSE - x;
      }
      const end = s.one ? sum * N : sum;
      house.ends.push(end);
      if (end < 0) house.low++;
    }
    return house.ends.length < most;
  }
  function open() {
    if (E && E.done && house.past) {
      house.past.push(E.books);
      if (house.past.length > 14) house.past.shift();
    }
    E = {
      n: 0,
      x: new Int32Array(N).fill(PURSE),
      h: new Int32Array(N).fill(1),
      z: new Float64Array(N).fill(PURSE),
      books: [0],
      from: null,
      to: null,
      u: 1,
      done: false,
    };
  }
  function spin() {
    const order = ORDER[s.zeros];
    const hit = HIT[s.bet];
    const pay = 36 / COVER[s.bet] - 1;
    const shared = (rnd() * order.length) | 0;
    let sum = 0;
    for (let g = 0; g < N; g++) {
      const q = s.one || g === OWNER ? shared : (rnd() * order.length) | 0;
      const h = E.h[g];
      const won = hit(order[q]);
      E.x[g] += won ? h * pay : -h;
      E.h[g] = next(E.x[g], h, won);
      sum += PURSE - E.x[g];
    }
    E.n++;
    E.from = E.to;
    E.to = shared;
    E.u = 0;
    E.books.push(sum);
  }

  // ---------------------------------------------------------------- the picture
  const HIGH = 4.4 / PURSE;
  const view = s;
  let turn = 0;
  function ring(cam, r, z, a0, a1, n) {
    const out = [];
    for (let i = 0; i <= n; i++) {
      const a = a0 + ((a1 - a0) * i) / n;
      out.push(cam.at(12.5 + r * Math.cos(a), 12.5 + r * Math.sin(a), z));
    }
    return out;
  }
  function drawWheel(ctx, cam) {
    const order = ORDER[s.zeros];
    const n = order.length;
    const full = Math.PI * 2;
    const wood = shade(C.wood);
    const low = ring(cam, 6.5, 0, 0, full, 72);
    const high = ring(cam, 6.5, 3, 0, full, 72);
    for (let i = 0; i < 72; i++) {
      const a = ((i + 0.5) / 72) * full;
      if (Math.cos(a) * cam.si + Math.sin(a) * cam.co < 0.02)
        poly(ctx, [low[i], low[i + 1], high[i + 1], high[i]], mix(C.wood, "#000000", 0.24 + 0.16 * Math.cos(a - 2)));
    }
    poly(ctx, high, wood[0], wood[2]);
    poly(ctx, ring(cam, 5.7, 2.75, 0, full, 72), wood[2]);
    const w = full / n;
    for (let i = 0; i < n; i++) {
      const a = turn + i * w;
      const c = C[kind(order[i])];
      poly(
        ctx,
        [...ring(cam, 4.95, 2.6, a - w / 2, a + w / 2, 3), ...ring(cam, 3.5, 2.6, a + w / 2, a - w / 2, 3)],
        c,
        C.dark ? "#ffffff33" : "#ffffff88"
      );
    }
    poly(ctx, ring(cam, 3.5, 2.62, 0, full, 60), wood[0], wood[2]);
    if (E.to !== null && E.to < n) {
      const settled = E.u >= 0.93;
      if (settled) letter(ctx, cam, order[E.to], 12.5, 12.5, 2.7, 3, C[kind(order[E.to])]);
      const u = Math.min(1, E.u / 0.9);
      const back = 1 - (1 - u) ** 2.2;
      const start = E.from === null || E.from >= n ? 0 : E.from;
      let gap = ((E.to - start) * w) % full;
      if (gap > 0) gap -= full;
      if (E.long) gap -= full * E.long;
      const a = turn + E.to * w - gap * (1 - back);
      const lift = E.long ? Math.min(1, 6 * u) * Math.min(1, 3.2 * (1 - u)) : Math.sin(Math.PI * u) * 0.7;
      const r = 4.15 + 1.2 * lift;
      const [bx, by] = cam.at(12.5 + r * Math.cos(a), 12.5 + r * Math.sin(a), 2.95);
      ctx.beginPath();
      ctx.arc(bx, by, Math.max(2.4, cam.k * 0.3), 0, 7);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#17263a99";
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
  }
  function drawFloor() {
    const { ctx, w, h } = sheet($("floor"));
    if (!w) return;
    const cam = camera(view, [0, 0, 0, SIDE, SIDE, 5.6], w, h, [12.5, 12.5, 0], [w < 480 ? 20 : 34, 6, 10, 6]);
    poly(ctx, [cam.at(-0.6, -0.6, 0), cam.at(SIDE + 0.6, -0.6, 0), cam.at(SIDE + 0.6, SIDE + 0.6, 0), cam.at(-0.6, SIDE + 0.6, 0)], C.floor, C.line);
    const up = shade(C.accent);
    const down = shade(C.clay);
    const level = shade(C.level);
    const own = shade(C.ink);
    const list = GUESTS.map(([x, y], g) => [cam.depth(x + 0.5, y + 0.5), g]);
    list.push([cam.depth(12.5, 12.5), -1]);
    list.sort((a, b) => b[0] - a[0]);
    for (const [, g] of list) {
      if (g < 0) {
        drawWheel(ctx, cam);
        continue;
      }
      const [x, y] = GUESTS[g];
      const v = E.z[g];
      const c = v > PURSE + 0.4 ? up : v < PURSE - 0.4 ? down : level;
      const z = Math.max(0.05, v * HIGH);
      brick(ctx, cam, [x + 0.13, y + 0.13, x + 0.87, y + 0.87, 0, z], g === OWNER ? own[0] : c[0], c[1], c[2]);
    }
  }
  const sign = (v, d = 0) =>
    Math.abs(v) < 0.5 * 10 ** -d
      ? "0"
      : (v > 0 ? "+" : "−") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  function drawBooks() {
    const { ctx, w, h } = sheet($("books"));
    if (!w) return;
    const small = w < 480;
    const L = house.scale;
    const [x0, x1] = [small ? 54 : 58, Math.round(w * (small ? 0.62 : 0.7))];
    const [y0, y1] = [10, h - 26];
    const X = (n) => x0 + ((x1 - x0) * n) / s.close;
    const Y = (v) => (y0 + y1) / 2 - ((y1 - y0) / 2) * Math.max(-1, Math.min(1, v / L));
    ctx.font = `12px ${C.font}`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "right";
    for (const v of [-L, 0, L]) {
      ctx.strokeStyle = C.line;
      ctx.lineWidth = 1;
      ctx.setLineDash(v ? [] : [4, 4]);
      ctx.beginPath();
      ctx.moveTo(x0, Y(v));
      ctx.lineTo(w - 6, Y(v));
      ctx.stroke();
      ctx.fillStyle = C.muted;
      ctx.fillText(sign(v), x0 - 8, Y(v) + (v > 0 ? 3 : v < 0 ? -3 : 0));
    }
    ctx.setLineDash([]);
    const path = (b, c, width, alpha) => {
      ctx.strokeStyle = c;
      ctx.lineWidth = width;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      b.forEach((v, n) => ctx.lineTo(X(n), Y(v)));
      ctx.stroke();
      ctx.globalAlpha = 1;
    };
    house.past.forEach((b) => path(b, C.gold, 1, 0.3));
    path(E.books, C.gold, 2.6, 1);
    const last = E.books.length - 1;
    ctx.fillStyle = C.gold;
    ctx.beginPath();
    ctx.arc(X(last), Y(E.books[last]), 3.6, 0, 7);
    ctx.fill();
    ctx.fillStyle = C.muted;
    ctx.textAlign = "left";
    ctx.fillText("open", x0, h - 9);
    ctx.textAlign = "right";
    ctx.fillText(small ? "closing" : "closing time", x1, h - 9);
    // How the evenings end.
    const bins = 40;
    const count = new Array(bins).fill(0);
    for (const v of house.ends) {
      const b = Math.floor(((v / L + 1) / 2) * bins);
      if (b >= 0 && b < bins) count[b]++;
    }
    const most = Math.max(...count);
    const bx = x1 + 14;
    const step = (y1 - y0) / bins;
    count.forEach((c, b) => {
      if (!c) return;
      ctx.fillStyle = b < bins / 2 ? C.clay : C.gold;
      ctx.fillRect(bx, y1 - (b + 1) * step + 0.5, Math.max(1.5, ((w - 8 - bx) * c) / most), Math.max(1, step - 1));
    });
    ctx.fillStyle = C.muted;
    ctx.textAlign = "left";
    ctx.fillText(small ? "many evenings" : `${house.ends.length.toLocaleString("en-US")} evenings`, bx, h - 9);
  }
  function tell() {
    let up = 0;
    for (let g = 0; g < N; g++) if (E.x[g] > PURSE) up++;
    const sum = E.books[E.books.length - 1];
    const order = ORDER[s.zeros];
    const name = E.to === null ? "" : order[E.to];
    const who = kind(name || "0");
    $("caption").textContent =
      E.n === 0 ? "The casino opens." : `Spin ${E.n} of ${s.close}. ${name}${who === "green" ? "" : ", " + who}. ${up} of 400 guests are ahead.`;
    $("ahead").textContent = E.n ? `${Math.round((100 * up) / N)}%` : "–";
    $("exact").textContent = E.n ? `${(100 * exact[E.n]).toFixed(1)}%` : "–";
    $("house").textContent = sign(sum);
    const m = house.ends.length;
    const bad = (100 * house.low) / m;
    $("lost").textContent = house.low === 0 ? `0 of ${m.toLocaleString("en-US")}` : `${bad < 10 ? bad.toFixed(1) : Math.round(bad)}%`;
  }

  // ---------------------------------------------------------------- the clockwork
  let frame = 0;
  let clock = 0;
  let rest = 1;
  function pace() {
    E.long = 0;
    if (E.n === 1) return ((E.long = 2), 2.4);
    if (E.n === 2) return ((E.long = 1), 1.4);
    if (E.n === 3) return 0.7;
    return Math.min(0.32, 14 / s.close);
  }
  function tick(time) {
    frame = 0;
    const dt = Math.min(0.06, (time - clock) / 1000);
    clock = time;
    const busy = evenings(performance.now() + 6, 2000);
    let moving = false;
    if (calm.matches) {
      while (E.n < s.close) spin();
      E.z.set(E.x);
      E.u = 1;
      E.done = true;
    } else {
      turn -= dt * 0.5;
      if (E.u < 1) {
        E.u = Math.min(1, E.u + dt / E.len);
        // The chips move when the ball has come to rest.
        const f = E.long ? (E.u > 0.9 ? 0.25 : 0) : 0.3;
        if (f) for (let g = 0; g < N; g++) E.z[g] += (E.x[g] - E.z[g]) * f;
      } else if (E.n < s.close) {
        rest -= dt;
        if (E.n > 0 || rest <= 0) {
          for (let g = 0; g < N; g++) E.z[g] = E.x[g];
          spin();
          E.len = pace();
        }
        if (E.n === s.close) rest = 3.4;
      } else {
        for (let g = 0; g < N; g++) E.z[g] += (E.x[g] - E.z[g]) * 0.3;
        E.done = true;
        rest -= dt;
        if (rest <= 0) {
          open();
          rest = 0.6;
        }
      }
      moving = true;
    }
    drawFloor();
    if (E.u >= 1 || !E.long || E.u > 0.9) tell();
    drawBooks();
    if ((moving || busy) && s.seen) wake();
  }
  function wake() {
    if (frame || !s.seen) return;
    frame = requestAnimationFrame((t) => {
      if (t - clock > 200) clock = t - 16;
      tick(t);
    });
  }

  // ---------------------------------------------------------------- controls
  function group(attr, key, read) {
    const all = root.querySelectorAll(`[data-${attr}]`);
    all.forEach((b) =>
      b.addEventListener("click", () => {
        all.forEach((o) => {
          o.classList.toggle("is-on", o === b);
          o.setAttribute("aria-pressed", o === b);
        });
        s[key] = read(b.dataset[attr]);
        E = null;
        rest = 0.6;
        settle();
        wake();
      })
    );
  }
  group("bet", "bet", String);
  group("zero", "zeros", Number);
  group("wheel", "one", Number);
  $("close").addEventListener("input", (e) => {
    s.close = Number(e.target.value);
    $("close-out").textContent = s.close;
    E = null;
    rest = 0.6;
    settle();
    wake();
  });
  s.close = Number($("close").value);
  settle();
  turnable($("floor"), view, () => (drawFloor(), wake()));
  new IntersectionObserver((es) => {
    s.seen = es[es.length - 1].isIntersecting;
    if (s.seen) wake();
  }).observe(root);
  wake();

  // ==================================================================== two things to turn, further down
  const views = [];
  function scene(id, look, draw) {
    const canvas = document.getElementById(id);
    if (!canvas) return;
    const go = () => {
      const a = sheet(canvas);
      if (a.w) draw(a, look);
    };
    turnable(canvas, look, go);
    views.push(go);
    go();
  }
  const label = (ctx, text, [x, y], color) => {
    ctx.font = `12px ${C.font}`;
    ctx.fillStyle = color || C.muted;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
  };
  // One number, one chip each time: the chips that are left, spin by spin.
  scene("casino-land", { yaw: 0.62, pitch: 0.6 }, ({ ctx, w, h }, look) => {
    const every = 3;
    const cols = 32;
    const wide = 4;
    const LOW = -104;
    const rows = 56;
    const cam = camera(look, [0, 0, 0, cols, rows * 0.7, 6], w, h, [cols / 2, rows * 0.35, 0], [6, 34, 30, 34]);
    const { at } = cam;
    const Yy = (v) => ((v - LOW) / wide) * 0.7;
    poly(ctx, [at(0, 0, 0), at(cols, 0, 0), at(cols, rows * 0.7, 0), at(0, rows * 0.7, 0)], C.floor, C.line);
    ctx.strokeStyle = C.muted;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(...at(0, Yy(0), 0));
    ctx.lineTo(...at(cols, Yy(0), 0));
    ctx.stroke();
    ctx.setLineDash([]);
    const list = [];
    for (let i = 0; i < cols; i++) {
      const n = 11 + every * i;
      Q.hits(n, 1 / 37)
        .slice(0, 9)
        .forEach((v, k) => {
          const x = 36 * k - n;
          if (v < 0.002 || x > 118) return;
          const y = Yy(x);
          const c = shade(x > 0 ? C.accent : x < 0 ? C.clay : C.level);
          list.push([cam.depth(i + 0.5, y), () => brick(ctx, cam, [i + 0.08, y - 0.42, i + 0.92, y + 0.42, 0, v * 16], c[0], c[1], c[2])]);
        });
    }
    list.sort((a, b) => b[0] - a[0]);
    list.forEach(([, d]) => d());
    const ex = cam.co > 0 ? -2.2 : rows * 0.7 + 2.2;
    for (const n of [11, 35, 71, 104]) label(ctx, String(n), at((n - 11) / every + 0.5, ex, 0));
    label(ctx, "spins", at((53 - 11) / every + 0.5, ex * 1, 0), C.ink);
    const ey = cam.si > 0 ? -2 : cols + 2;
    for (const v of [-100, -50, 0, 50, 100]) label(ctx, sign(v), at(ey, Yy(v), 0));
  });
  // The best chance to get from x to 1, for every wheel.
  scene("casino-surface", { yaw: 0.72, pitch: 0.5 }, ({ ctx, w, h }, look) => {
    const n = 32;
    const m = 24;
    const top = 17;
    const P = (j) => 0.08 + (0.84 * j) / m;
    const cam = camera(look, [0, 0, 0, n, n, top], w, h, [n / 2, n / 2, 0], [10, 36, 44, 36]);
    const { at } = cam;
    const Y = (j) => (j / m) * n;
    const z = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => Q.bold(i / n, P(j)) * top));
    poly(ctx, [at(0, 0, 0), at(n, 0, 0), at(n, n, 0), at(0, n, 0)], C.floor, C.line);
    const list = [];
    for (let i = 0; i < n; i++)
      for (let j = 0; j < m; j++) {
        const mid = (z[i][j] + z[i + 1][j] + z[i][j + 1] + z[i + 1][j + 1]) / 4 / top;
        const lean = mid - (i + 0.5) / n;
        const c = mix(C.floor, lean > 0 ? C.accent : C.clay, Math.min(0.85, 0.16 + 1.5 * Math.abs(lean)));
        list.push([
          cam.depth(i + 0.5, Y(j + 0.5)),
          () =>
            poly(
              ctx,
              [at(i, Y(j), z[i][j]), at(i + 1, Y(j), z[i + 1][j]), at(i + 1, Y(j + 1), z[i + 1][j + 1]), at(i, Y(j + 1), z[i][j + 1])],
              c,
              C.dark ? "#ffffff22" : "#17263a26"
            ),
        ]);
      }
    list.sort((a, b) => b[0] - a[0]);
    list.forEach(([, d]) => d());
    const curve = (p, c, width) => {
      const y = ((p - 0.08) / 0.84) * n;
      ctx.strokeStyle = c;
      ctx.lineWidth = width;
      ctx.beginPath();
      for (let i = 0; i <= 256; i++) ctx.lineTo(...at((i / 256) * n, y, Q.bold(i / 256, p) * top));
      ctx.stroke();
    };
    curve(18 / 37, C.gold, 3);
    curve(0.25, C.ink, 1.8);
    curve(0.75, C.ink, 1.8);
    const ex = cam.co > 0 ? -1.8 : n + 1.8;
    label(ctx, "0", at(0, ex, 0));
    label(ctx, "1", at(n, ex, 0));
    label(ctx, "what he starts with", at(n / 2, cam.co > 0 ? -9 : n + 9, 0), C.ink);
    const ey = cam.si > 0 ? -2 : n + 2;
    for (const p of [0.25, 0.5, 0.75]) label(ctx, `${100 * p}%`, at(ey, ((p - 0.08) / 0.84) * n, 0));
    label(ctx, "red", at(ey, n * 1.02, 0), C.ink);
  });

  // ==================================================================== a purse of 100 chips that should become 200
  const game = document.getElementById("casino-game");
  let drawGame = () => {};
  if (game) {
    const g = (role) => game.querySelector(`[data-role="${role}"]`);
    const p = 18 / 37;
    const best = Array.from({ length: 201 }, (_, i) => Q.bold(i / 200, p));
    let x, line, cost, wasted, bets, run;
    const range = g("stake");
    const most = () => Math.min(x, 200 - x);
    function fresh() {
      x = 100;
      line = [best[100]];
      cost = [best[100]];
      wasted = 0;
      bets = 0;
      run = 0;
      range.max = 100;
      range.value = 10;
      show();
    }
    function bet(h) {
      const m = best[x] - p * best[x + h] - (1 - p) * best[x - h];
      wasted += Math.max(0, m);
      x += rnd() < p ? h : -h;
      bets++;
      line.push(best[x]);
      cost.push(best[100] - wasted);
    }
    function show(h) {
      const over = x === 0 || x === 200;
      if (!over) range.max = most();
      g("stake-out").textContent = range.value;
      g("purse").textContent = x;
      g("best").textContent = `${(100 * best[x]).toFixed(1)}%`;
      g("wasted").textContent = `${(100 * wasted).toFixed(1)}%`;
      g("luck").textContent = `${sign(100 * (best[x] - best[100] + wasted), 1)}%`;
      ["bet", "bold", "timid"].forEach((r) => (g(r).disabled = over || (run && r !== "timid")));
      range.disabled = over || !!run;
      g("timid").textContent = run ? "Stop" : "One chip at a time";
      g("say").textContent = over
        ? x
          ? `He has 200 chips after ${bets.toLocaleString("en-US")} ${bets === 1 ? "bet" : "bets"}.`
          : `Nothing left after ${bets.toLocaleString("en-US")} ${bets === 1 ? "bet" : "bets"}.`
        : bets
          ? `Bet ${bets.toLocaleString("en-US")}. ${x} chips.`
          : "100 chips. The aim is 200.";
      drawGame();
    }
    drawGame = () => {
      const { ctx, w, h } = sheet(g("line"));
      if (!w) return;
      const [x0, x1, y0, y1] = [44, w - 10, 12, h - 28];
      const n = Math.max(12, line.length - 1);
      const X = (i) => x0 + ((x1 - x0) * i) / n;
      const low = Math.min(0, Math.floor(4 * cost[cost.length - 1]) / 4);
      const Y = (v) => y1 - ((y1 - y0) * (v - low)) / (1 - low);
      ctx.font = `12px ${C.font}`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "right";
      for (let v = low; v <= 1; v += 0.25) {
        ctx.strokeStyle = C.line;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x0, Y(v));
        ctx.lineTo(x1, Y(v));
        ctx.stroke();
        ctx.fillStyle = C.muted;
        ctx.fillText(`${v < 0 ? "−" : ""}${100 * Math.abs(v)}%`, x0 - 8, Y(v));
      }
      const every = Math.max(1, Math.ceil(line.length / 900));
      const path = (a, c, width) => {
        ctx.strokeStyle = c;
        ctx.lineWidth = width;
        ctx.beginPath();
        a.forEach((v, i) => (i % every && i !== a.length - 1 ? 0 : ctx.lineTo(X(i), Y(v))));
        ctx.stroke();
        const i = a.length - 1;
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(X(i), Y(a[i]), 4, 0, 7);
        ctx.fill();
      };
      path(cost, C.clay, 2);
      path(line, C.ink, 2.4);
      ctx.fillStyle = C.muted;
      ctx.textAlign = "center";
      ctx.fillText("bets", (x0 + x1) / 2, h - 9);
    };
    range.addEventListener("input", () => (g("stake-out").textContent = range.value));
    g("bet").addEventListener("click", () => {
      bet(Math.min(most(), Number(range.value)));
      show();
    });
    g("bold").addEventListener("click", () => {
      bet(most());
      show();
    });
    function hurry() {
      if (!run) return;
      for (let i = 0; i < 12 && x > 0 && x < 200; i++) bet(1);
      if (x === 0 || x === 200) run = 0;
      show();
      if (run) run = requestAnimationFrame(hurry);
    }
    g("timid").addEventListener("click", () => {
      if (run) {
        cancelAnimationFrame(run);
        run = 0;
        return show();
      }
      if (calm.matches) {
        while (x > 0 && x < 200) bet(1);
        return show();
      }
      run = 1;
      hurry();
    });
    g("fresh").addEventListener("click", () => {
      if (run) cancelAnimationFrame(run);
      fresh();
    });
    fresh();
  }

  function again() {
    C = ink();
    for (const k in shades) delete shades[k];
    drawFloor();
    drawBooks();
    drawGame();
    views.forEach((v) => v());
  }
  new MutationObserver(again).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  addEventListener("resize", again);
})();
