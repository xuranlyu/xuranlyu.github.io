// Two kinds of birds on one island. They eat the same food and differ only in how they move.
(function () {
  const root = document.getElementById("birds-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  // ---------------------------------------------------------------- the island and the birds on it
  // u_t = d (u_x - a u (ln m)_x)_x + u (m - u - v), and the same for v, with no way out at the two ends.
  // The movement can be written as d (m^a (u / m^a)_x)_x. That form is exact on the grid for u = m and a = 1.
  const n = 180;
  const h = 1 / n;
  const DT = 0.25;
  const FLOOR = 0.06;
  const hill = (x, at, wide) => Math.exp(-(((x - at) / wide) ** 2));
  const LANDS = {
    hills: (x) => 0.22 + hill(x, 0.3, 0.1) + 0.62 * hill(x, 0.72, 0.13),
    bread: (x) => 0.1 + 0.5 * hill(x, 0.25, 0.07) + hill(x, 0.75, 0.07),
    slope: (x) => 0.15 + 0.95 * x,
    many: (x) => 0.55 + 0.38 * Math.sin(6 * Math.PI * x + 0.6) * (0.5 + 0.5 * x),
  };
  const s = {
    land: "hills",
    m: new Float64Array(n),
    u: new Float64Array(n),
    v: new Float64Array(n),
    // Wandering and nose, for the blue birds and for the brown ones.
    blue: [0.01, 1],
    brown: [0.01, 0],
    solve: [],
    t: 0,
    log: [],
    flock: [],
    playing: false,
    quick: 1,
  };

  // One implicit step of the movement: a tridiagonal system, factored once.
  function solver([d, a]) {
    const w = Float64Array.from(s.m, (m) => m ** a);
    const k = (DT * d) / (h * h);
    const low = new Float64Array(n);
    const mid = new Float64Array(n).fill(1);
    const up = new Float64Array(n);
    for (let i = 0; i < n - 1; i++) {
      const face = k * Math.sqrt(w[i] * w[i + 1]);
      mid[i] += face / w[i];
      up[i] -= face / w[i + 1];
      mid[i + 1] += face / w[i + 1];
      low[i + 1] -= face / w[i];
    }
    const c = new Float64Array(n);
    const q = new Float64Array(n);
    q[0] = mid[0];
    for (let i = 1; i < n; i++) {
      c[i] = up[i - 1] / q[i - 1];
      q[i] = mid[i] - low[i] * c[i];
    }
    return (f) => {
      f[0] /= q[0];
      for (let i = 1; i < n; i++) f[i] = (f[i] - low[i] * f[i - 1]) / q[i];
      for (let i = n - 2; i >= 0; i--) f[i] -= c[i + 1] * f[i + 1];
    };
  }
  const learn = () => (s.solve = [solver(s.blue), solver(s.brown)]);
  function step() {
    const { m, u, v } = s;
    for (let i = 0; i < n; i++) {
      const g = 1 + DT * (m[i] - u[i] - v[i]);
      u[i] *= g;
      v[i] *= g;
    }
    s.solve[0](u);
    s.solve[1](v);
    s.t += DT;
  }
  const total = (f) => f.reduce((a, b) => a + b, 0) * h;
  // The number that can only go down when the blue birds have nose 1.
  const score = () => {
    let e = 0;
    for (let i = 0; i < n; i++) e += s.u[i] - s.m[i] - s.m[i] * Math.log(s.u[i] / s.m[i]) + s.v[i];
    return e * h;
  };
  function note() {
    s.log.push([s.t, total(s.u), total(s.v), score()]);
    if (s.log.length > 700) s.log = s.log.filter((_, i) => i % 2 === 0 || i === s.log.length - 1);
  }
  function start(share = 0.5) {
    for (let i = 0; i < n; i++) {
      s.u[i] = share * s.m[i];
      s.v[i] = (1 - share) * s.m[i];
    }
    s.t = 0;
    s.log = [];
    note();
    hatch();
    draw();
  }

  // ---------------------------------------------------------------- the birds that you see
  // Each of them moves by the rule of its kind, and their numbers follow the two densities.
  const CROWD = 260;
  let spare = NaN;
  function gauss() {
    if (!Number.isNaN(spare)) {
      const g = spare;
      spare = NaN;
      return g;
    }
    const r = Math.sqrt(-2 * Math.log(1 - Math.random()));
    const a = 2 * Math.PI * Math.random();
    spare = r * Math.sin(a);
    return r * Math.cos(a);
  }
  function place(f) {
    let r = Math.random() * f.reduce((a, b) => a + b, 0);
    for (let i = 0; i < n; i++) if ((r -= f[i]) <= 0) return (i + Math.random()) * h;
    return 0.5;
  }
  const wanted = (k) => Math.round((CROWD * total(k ? s.v : s.u)) / total(s.m));
  const egg = (k) => ({ k, x: place(k ? s.v : s.u), y: Math.random(), flap: Math.random() * 6 });
  function hatch() {
    s.flock = [0, 1].flatMap((k) => Array.from({ length: wanted(k) }, () => egg(k)));
  }
  function fly(steps) {
    const time = Math.min(steps * DT, 1.5);
    for (const b of s.flock) {
      const [d, a] = b.k ? s.brown : s.blue;
      const i = Math.max(1, Math.min(n - 2, Math.floor(b.x * n)));
      const push = (d * a * (Math.log(s.m[i + 1]) - Math.log(s.m[i - 1]))) / (2 * h);
      const go = push * time + Math.sqrt(2 * d * time) * gauss();
      b.x += Math.max(-0.12, Math.min(0.12, go));
      if (b.x < 0) b.x = -b.x;
      if (b.x > 1) b.x = 2 - b.x;
      b.x = Math.max(0.002, Math.min(0.998, b.x));
      b.y = Math.max(0, Math.min(1, b.y + 0.05 * gauss()));
      b.flap += 0.35;
    }
    for (const k of [0, 1]) {
      const mine = s.flock.filter((b) => b.k === k);
      const want = wanted(k);
      for (let i = mine.length; i < want; i++) s.flock.push(egg(k));
      for (let i = want; i < mine.length; i++) s.flock.splice(s.flock.indexOf(mine[i]), 1);
      // A few are replaced all the time, so that the picture stays true to the densities.
      if (want > 4) for (let i = 0; i < want / 60; i++) Object.assign(mine[Math.floor(Math.random() * Math.min(want, mine.length))] || {}, egg(k));
    }
  }

  // ---------------------------------------------------------------- pictures
  function ink() {
    const cs = getComputedStyle(document.documentElement);
    const get = (name) => cs.getPropertyValue(name).trim();
    return {
      ink: get("--ink"),
      muted: get("--muted"),
      line: get("--line"),
      blue: get("--accent"),
      brown: get("--clay"),
      good: get("--good"),
      font: getComputedStyle(document.body).fontFamily,
      dark: document.documentElement.dataset.theme === "dark",
    };
  }
  function sheet(canvas, tall) {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    canvas.style.height = tall + "px";
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(tall * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(tall * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, tall);
    return { ctx, w, tall };
  }
  const BEACH = 74;
  const TOP = 1.45;
  const view = { base: 0, unit: 1 };
  function draw() {
    const c = ink();
    const canvas = $("island");
    const { ctx, w, tall } = sheet(canvas, w0() < 520 ? 300 : 350);
    const base = tall - BEACH;
    const unit = (base - 14) / TOP;
    Object.assign(view, { base, unit });
    const X = (i) => ((i + 0.5) / n) * w;
    const Y = (v) => base - Math.min(v, TOP + 0.02) * unit;
    const area = (low, high, colour, alpha) => {
      ctx.beginPath();
      ctx.moveTo(0, Y(low(0)));
      ctx.lineTo(0, Y(high(0)));
      for (let i = 0; i < n; i++) ctx.lineTo(X(i), Y(high(i)));
      ctx.lineTo(w, Y(high(n - 1)));
      ctx.lineTo(w, Y(low(n - 1)));
      for (let i = n - 1; i >= 0; i--) ctx.lineTo(X(i), Y(low(i)));
      ctx.lineTo(0, Y(low(0)));
      ctx.closePath();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = colour;
      ctx.fill();
      ctx.globalAlpha = 1;
    };
    const { m, u, v } = s;
    // Food first, then the blue birds, and the brown ones on top of them.
    area(
      () => 0,
      (i) => m[i],
      c.good,
      c.dark ? 0.2 : 0.17
    );
    area(
      () => 0,
      (i) => u[i],
      c.blue,
      0.72
    );
    area(
      (i) => u[i],
      (i) => u[i] + v[i],
      c.brown,
      0.72
    );
    ctx.strokeStyle = c.good;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, Y(m[0]));
    for (let i = 0; i < n; i++) ctx.lineTo(X(i), Y(m[i]));
    ctx.lineTo(w, Y(m[n - 1]));
    ctx.stroke();
    ctx.strokeStyle = c.line;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, base + 0.5);
    ctx.lineTo(w, base + 0.5);
    ctx.stroke();
    // The same birds from above.
    const size = w < 520 ? 3.6 : 4.8;
    ctx.lineWidth = w < 520 ? 1.3 : 1.6;
    ctx.lineCap = "round";
    for (const k of [0, 1]) {
      ctx.strokeStyle = k ? c.brown : c.blue;
      ctx.beginPath();
      for (const b of s.flock) {
        if (b.k !== k) continue;
        const x = b.x * w;
        const y = base + 12 + b.y * (BEACH - 22);
        const up = size * (0.25 + 0.45 * (0.5 + 0.5 * Math.sin(b.flap)));
        ctx.moveTo(x - size, y - up);
        ctx.quadraticCurveTo(x - size * 0.4, y - up * 1.2, x, y);
        ctx.quadraticCurveTo(x + size * 0.4, y - up * 1.2, x + size, y - up);
      }
      ctx.stroke();
    }
    drawChart(c);
    words();
  }
  const w0 = () => $("island").clientWidth;

  function drawChart(c) {
    const { ctx, w, tall } = sheet($("chart"), 150);
    const [L, R, T, B] = [44, 8, 10, 24];
    const food = total(s.m);
    const span = Math.max(200, s.t);
    const top = Math.max(1.12, ...s.log.map((p) => Math.max(p[1], p[2]) / food));
    // Early years get more room, because most things happen there.
    const x = (t) => L + (Math.log1p(t / 40) / Math.log1p(span / 40)) * (w - L - R);
    const y = (v) => tall - B - (v / top) * (tall - T - B);
    ctx.font = `12px ${c.font}`;
    ctx.textBaseline = "middle";
    for (const [v, name] of [
      [0, "0"],
      [1, "food"],
    ]) {
      ctx.strokeStyle = v ? c.good : c.line;
      ctx.lineWidth = 1;
      ctx.setLineDash(v ? [5, 4] : []);
      ctx.beginPath();
      ctx.moveTo(L, y(v));
      ctx.lineTo(w - R, y(v));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = v ? c.good : c.muted;
      ctx.textAlign = "right";
      ctx.fillText(name, L - 8, y(v));
    }
    ctx.fillStyle = c.muted;
    ctx.textAlign = "center";
    ctx.fillText("time", (L + w - R) / 2, tall - 8);
    const line = (get, colour) => {
      ctx.strokeStyle = colour;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      s.log.forEach((p, i) => ctx[i ? "lineTo" : "moveTo"](x(p[0]), y(get(p) / food)));
      ctx.stroke();
    };
    line((p) => p[1], c.blue);
    line((p) => p[2], c.brown);
  }

  function words() {
    const [a, b, food] = [total(s.u), total(s.v), total(s.m)];
    const share = a / (a + b);
    const pct = (v) => (v > 0.995 && v < 1 ? "over 99%" : v < 0.005 ? (v < 1e-4 ? "0%" : "under 1%") : `${Math.round(100 * v)}%`);
    $("blue-share").textContent = pct(share);
    $("brown-share").textContent = pct(1 - share);
    $("birds").textContent = `${((100 * (a + b)) / food).toFixed(1)}%`;
    $("score").textContent = score().toFixed(4);
    const nose = (v) => (v === 0 ? "none" : v.toFixed(1));
    const roam = (d) => (d < 0.001 ? d.toFixed(4) : d < 0.1 ? d.toFixed(3) : d.toFixed(2));
    for (const k of ["blue", "brown"]) {
      $(`${k}-d-out`).textContent = roam(s[k][0]);
      $(`${k}-a-out`).textContent = nose(s[k][1]);
    }
    const same = Math.abs(s.blue[1] - s.brown[1]) < 0.01;
    const line =
      share > 0.97
        ? "The blue birds have the island."
        : share < 0.03
          ? "The brown birds have the island."
          : same && Math.abs(s.blue[1] - 1) < 0.01
            ? "Both have nose 1. Neither can push the other out."
            : s.t > 2500
              ? "Both of them are still there."
              : "The green line is the food. Where the birds are below it their number grows, and where they are above it they starve.";
    if ($("caption").textContent !== line) $("caption").textContent = line;
    root.querySelectorAll("[data-land]").forEach((q) => press(q, q.dataset.land === s.land));
    $("play").textContent = s.playing ? "Pause" : "Go on";
  }
  function press(b, on) {
    b.classList.toggle("is-on", on);
    b.setAttribute("aria-pressed", String(on));
  }

  // ---------------------------------------------------------------- the clock
  let frame = 0;
  let seen = true;
  function tick() {
    frame = 0;
    if (!s.playing || !seen) return;
    // Slowly at first, and faster when little happens.
    const steps = Math.min(40, 1 + Math.floor(s.t / 45));
    for (let i = 0; i < steps; i++) step();
    fly(Math.min(steps, 3));
    note();
    draw();
    if (s.t > 12000) s.playing = false;
    frame = requestAnimationFrame(tick);
  }
  function play(on = true) {
    if (on && s.t > 12000) start();
    s.playing = on;
    if (on && !frame) frame = requestAnimationFrame(tick);
    words();
  }
  function begin() {
    if (!calm.matches) return play();
    for (let k = 0; k < 400; k++) {
      for (let i = 0; i < 1 + k / 12; i++) step();
      note();
    }
    hatch();
    draw();
  }
  new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (seen && s.playing && !frame) frame = requestAnimationFrame(tick);
  }).observe(root);

  // ---------------------------------------------------------------- hands
  function land(name) {
    s.land = name;
    for (let i = 0; i < n; i++) s.m[i] = Math.max(FLOOR, LANDS[name]((i + 0.5) * h));
    learn();
    start();
  }
  root.querySelectorAll("[data-land]").forEach((b) =>
    b.addEventListener("click", () => {
      land(b.dataset.land);
      begin();
    })
  );
  // The slider for wandering is logarithmic, from 0.0001 to 1.
  for (const k of ["blue", "brown"]) {
    $(`${k}-d`).addEventListener("input", () => {
      s[k][0] = 10 ** Number($(`${k}-d`).value);
      learn();
      start();
      begin();
    });
    $(`${k}-a`).addEventListener("input", () => {
      s[k][1] = Number($(`${k}-a`).value);
      learn();
      start();
      begin();
    });
  }
  $("play").addEventListener("click", () => play(!s.playing));
  $("again").addEventListener("click", () => {
    start();
    begin();
  });
  // A few of one kind arrive on an island that belongs to the other.
  $("invade").addEventListener("click", () => {
    const [a, b] = [total(s.u), total(s.v)];
    const [rare, many] = a < b ? [s.u, s.v] : [s.v, s.u];
    for (let i = 0; i < n; i++) {
      rare[i] = 0.03 * s.m[i];
      many[i] *= 0.97;
    }
    s.t = 0;
    s.log = [];
    note();
    hatch();
    draw();
    begin();
  });
  // Draw the food with a finger.
  const canvas = $("island");
  let last = null;
  function hand(e) {
    const r = canvas.getBoundingClientRect();
    const x = Math.max(0, Math.min(n - 1, Math.floor(((e.clientX - r.left) / r.width) * n)));
    const v = Math.max(FLOOR, Math.min(1.35, (view.base - (e.clientY - r.top)) / view.unit));
    const [x0, v0] = last || [x, v];
    const reach = Math.max(1, Math.abs(x - x0));
    for (let i = 0; i <= reach; i++) {
      const at = Math.round(x0 + ((x - x0) * i) / reach);
      const to = v0 + ((v - v0) * i) / reach;
      for (let j = -9; j <= 9; j++) if (at + j >= 0 && at + j < n) s.m[at + j] += (to - s.m[at + j]) * 0.5 * Math.exp(-(j * j) / 22);
    }
    last = [x, v];
    s.land = "";
    learn();
    s.log = [];
    s.t = 0;
    note();
    if (!s.playing) draw();
  }
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    last = null;
    hand(e);
  });
  canvas.addEventListener("pointermove", (e) => e.buttons && hand(e));
  const free = () => {
    if (last) begin();
    last = null;
  };
  canvas.addEventListener("pointerup", free);
  canvas.addEventListener("pointercancel", free);

  new ResizeObserver(draw).observe(canvas);
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  land("hills");
  begin();
})();
