// Walkers in a room with deadly walls. Whoever dies is replaced by a copy of somebody else.
(function () {
  const root = document.getElementById("immortal-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const TAU = 2 * Math.PI;

  // The room is a grid of 60 by 36 cells. A walker is a Brownian motion, watched every DT.
  const W = 60;
  const H = 36;
  const DT = 0.1;
  const SD = Math.sqrt(DT);
  const CROWD = [2, 5, 10, 20, 40, 100, 200, 500, 1000, 2000];
  const PACE = [1, 2, 4, 8, 16, 32, 64];

  let spare = 0;
  let has = false;
  function gauss() {
    has = !has;
    if (!has) return spare;
    const r = Math.sqrt(-2 * Math.log(1 - Math.random()));
    const a = TAU * Math.random();
    spare = r * Math.sin(a);
    return r * Math.cos(a);
  }

  const box = (w, x, y, a, b) => {
    for (let j = y; j < y + b; j++) for (let i = x; i < x + a; i++) w[j * W + i] = 0;
  };
  const ROOMS = {
    one: { at: [16, 11], cut: (w) => box(w, 6, 3, 48, 30) },
    two: {
      at: [9, 20],
      cut: (w) => {
        box(w, 3, 8, 21, 21);
        box(w, 24, 16, 5, 5);
        box(w, 29, 3, 28, 30);
      },
    },
    hall: { at: [6, 18], cut: (w) => box(w, 2, 13, 56, 10) },
    maze: {
      at: [6, 6],
      cut: (w) => {
        box(w, 2, 2, 56, 9);
        box(w, 48, 11, 10, 6);
        box(w, 2, 17, 56, 7);
        box(w, 2, 24, 14, 10);
        box(w, 22, 24, 36, 10);
      },
    },
  };

  const s = {
    room: "one",
    wall: new Uint8Array(W * H),
    at: [16, 11],
    N: 1000,
    pace: 4,
    x: [],
    y: [],
    who: [],
    t: 0,
    deaths: 0,
    count: 0, // log of the chance, from the deaths
    heat: null,
    heatLog: 0,
    plain: null,
    plainEnd: 0,
    log: [],
    marks: [],
    playing: false,
    kin: false,
    warm: false,
    tool: "drop",
  };
  const shut = (x, y) => x < 0 || y < 0 || x >= W || y >= H || s.wall[Math.floor(y) * W + Math.floor(x)] === 1;

  // Does the path from (x, y) to (a, b) touch a wall? Between two looks it can touch one and come back,
  // and for a straight wall the chance of that is known.
  function touches(x, y, a, b) {
    if (shut(a, b)) return true;
    const i = Math.floor(x);
    const j = Math.floor(y);
    let miss = 1;
    const near = (d, e) => {
      if (d * e < 0.6) miss *= e <= 0 ? 0 : 1 - Math.exp((-2 * d * e) / DT);
    };
    if (shut(i - 1, j)) near(x - i, a - i);
    if (shut(i + 1, j)) near(i + 1 - x, i + 1 - a);
    if (shut(i, j - 1)) near(y - j, b - j);
    if (shut(i, j + 1)) near(j + 1 - y, j + 1 - b);
    return miss < 1 && Math.random() > miss;
  }

  // ---------------------------------------------------------------- the heat equation on a grid twice as fine
  const FW = 2 * W;
  const FH = 2 * H;
  let next = new Float64Array(FW * FH);
  function heatStep() {
    const u = s.heat;
    const c = (0.5 * DT) / 0.25;
    for (let j = 0; j < FH; j++) {
      const row = (j >> 1) * W;
      const up = j > 0 ? ((j - 1) >> 1) * W : -1;
      const down = j < FH - 1 ? ((j + 1) >> 1) * W : -1;
      for (let i = 0, k = j * FW; i < FW; i++, k++) {
        const g = i >> 1;
        if (s.wall[row + g]) {
          next[k] = 0;
          continue;
        }
        const v = u[k];
        const l = i > 0 && !s.wall[row + ((i - 1) >> 1)] ? u[k - 1] : -v;
        const r = i < FW - 1 && !s.wall[row + ((i + 1) >> 1)] ? u[k + 1] : -v;
        const a = up >= 0 && !s.wall[up + g] ? u[k - FW] : -v;
        const b = down >= 0 && !s.wall[down + g] ? u[k + FW] : -v;
        next[k] = v + c * (l + r + a + b - 4 * v);
      }
    }
    [s.heat, next] = [next, s.heat];
  }

  // ---------------------------------------------------------------- one step for everybody
  const gone = new Uint8Array(2000);
  function step(show) {
    const { N, x, y, who } = s;
    const dead = [];
    for (let i = 0; i < N; i++) {
      const a = x[i] + SD * gauss();
      const b = y[i] + SD * gauss();
      gone[i] = 0;
      if (touches(x[i], y[i], a, b)) {
        gone[i] = 1;
        dead.push(i);
      }
      x[i] = a;
      y[i] = b;
    }
    if (dead.length === N) {
      // All in one step. Real Brownian motions never do this, so one of them is taken back.
      const i = dead.pop();
      gone[i] = 0;
      [x[i], y[i]] = s.at;
    }
    for (const i of dead) {
      let j;
      do j = Math.floor(Math.random() * N);
      while (gone[j]);
      if (show && s.marks.length < 60) s.marks.push([x[i], y[i], x[j], y[j], 1]);
      x[i] = x[j];
      y[i] = y[j];
      who[i] = who[j];
    }
    s.deaths += dead.length;
    s.count += Math.log1p(-dead.length / N);
    // The same experiment without copies.
    const p = s.plain;
    for (let i = 0; i < p.n; i++) {
      const a = p.x[i] + SD * gauss();
      const b = p.y[i] + SD * gauss();
      if (touches(p.x[i], p.y[i], a, b)) {
        p.n--;
        p.x[i] = p.x[p.n];
        p.y[i] = p.y[p.n];
        i--;
        if (!p.n) s.plainEnd = s.t + DT;
      } else {
        p.x[i] = a;
        p.y[i] = b;
      }
    }
    heatStep();
    s.t += DT;
  }

  function settle() {
    let sum = 0;
    for (const v of s.heat) sum += v;
    if (sum > 0) {
      s.heatLog += Math.log(sum);
      for (let k = 0; k < s.heat.length; k++) s.heat[k] /= sum;
    }
    s.log.push([s.t, s.count, s.heatLog, s.plain.n ? Math.log(s.plain.n / s.N) : NaN]);
    if (s.log.length > 900) s.log = s.log.filter((_, i) => i % 2 === 0 || i === s.log.length - 1);
  }

  function start() {
    const { N } = s;
    const [a, b] = s.at;
    s.x = new Float64Array(N).fill(a);
    s.y = new Float64Array(N).fill(b);
    s.who = Int32Array.from({ length: N }, (_, i) => i);
    s.plain = { n: N, x: new Float64Array(N).fill(a), y: new Float64Array(N).fill(b) };
    s.plainEnd = 0;
    s.heat = new Float64Array(FW * FH);
    // The start lies on a corner of four fine cells.
    for (const [i, j] of [
      [0, 0],
      [-1, 0],
      [0, -1],
      [-1, -1],
    ])
      s.heat[(Math.round(2 * b) + j) * FW + Math.round(2 * a) + i] = 0.25;
    s.t = s.deaths = s.count = s.heatLog = 0;
    s.log = [[0, 0, 0, 0]];
    s.marks = [];
    draw();
  }
  function room(name) {
    s.room = name;
    s.wall.fill(1);
    ROOMS[name].cut(s.wall);
    s.at = ROOMS[name].at.slice();
    start();
  }

  // ---------------------------------------------------------------- pictures
  function ink() {
    const cs = getComputedStyle(document.documentElement);
    const get = (n) => cs.getPropertyValue(n).trim();
    return {
      dark: document.documentElement.dataset.theme === "dark",
      ink: get("--ink"),
      muted: get("--muted"),
      line: get("--line"),
      accent: get("--accent"),
      clay: get("--clay"),
      page: get("--page"),
      font: getComputedStyle(document.body).fontFamily,
    };
  }
  function sheet(canvas, h) {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    canvas.style.height = h + "px";
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h };
  }
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  // Far apart for neighbours, and readable on both backgrounds.
  const hue = (i, dark) => `hsl(${(i * 137.508 + 215) % 360} ${dark ? 62 : 58}% ${(dark ? 66 : 44) + (i % 3) * 5}%)`;

  const glow = document.createElement("canvas");
  glow.width = FW;
  glow.height = FH;
  function draw() {
    const c = ink();
    const canvas = $("room");
    const unit = canvas.clientWidth / W;
    const { ctx, w, h } = sheet(canvas, unit * H);
    if (s.warm) {
      const g = glow.getContext("2d");
      const im = g.createImageData(FW, FH);
      const [r1, g1, b1] = rgb(c.clay);
      let top = 0;
      for (const v of s.heat) top = Math.max(top, v);
      for (let k = 0; k < s.heat.length; k++) {
        im.data[4 * k] = r1;
        im.data[4 * k + 1] = g1;
        im.data[4 * k + 2] = b1;
        im.data[4 * k + 3] = 150 * Math.max(0, s.heat[k] / top);
      }
      g.putImageData(im, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(glow, 0, 0, w, h);
    }
    // Walls, row by row, so that there are no seams.
    ctx.fillStyle = c.dark ? "#3b3935" : "#c9d0da";
    for (let j = 0; j < H; j++)
      for (let i = 0; i < W; i++) {
        if (!s.wall[j * W + i]) continue;
        let e = i;
        while (e < W && s.wall[j * W + e]) e++;
        ctx.fillRect(i * unit, j * unit, (e - i) * unit, unit + 0.6);
        i = e;
      }
    for (const m of s.marks) {
      ctx.globalAlpha = 0.55 * m[4];
      ctx.strokeStyle = c.muted;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(m[0] * unit, m[1] * unit);
      ctx.lineTo(m[2] * unit, m[3] * unit);
      ctx.stroke();
      ctx.globalAlpha = m[4];
      ctx.strokeStyle = c.clay;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(m[0] * unit, m[1] * unit, 3 + 5 * (1 - m[4]), 0, TAU);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const size = Math.max(1.5, Math.min(5, unit * (0.1 + 0.95 / Math.sqrt(1 + s.N / 30))));
    const groups = new Map();
    for (let i = 0; i < s.N; i++) {
      const key = s.kin ? s.who[i] : -1;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(i);
    }
    if (!s.kin && s.N >= 500) ctx.globalAlpha = 0.72;
    for (const [key, list] of groups) {
      ctx.fillStyle = key < 0 ? c.accent : hue(key, c.dark);
      ctx.beginPath();
      for (const i of list) {
        ctx.moveTo(s.x[i] * unit + size, s.y[i] * unit);
        ctx.arc(s.x[i] * unit, s.y[i] * unit, size, 0, TAU);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    drawChart(c);
    words();
  }

  const UP = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
  const raise = (n) => String(n).replace(/./g, (d) => UP[d]);
  function chance(l) {
    if (l > -1e-9) return "1";
    const d = l / Math.LN10;
    if (d > -2) return Math.exp(l).toFixed(d > -1 ? 2 : 3);
    let e = Math.floor(d);
    let m = (10 ** (d - e)).toFixed(1);
    if (m === "10.0") [m, e] = ["1.0", e + 1];
    return `${m} × 10${raise(e)}`;
  }

  function drawChart(c) {
    const { ctx, w, h } = sheet($("chart"), 200);
    const [L, R, T, B] = [46, 10, 12, 26];
    const last = s.log[s.log.length - 1];
    const span = Math.max(60, last[0]);
    const low = Math.min(-3.4, (Math.min(last[1], last[2]) / Math.LN10) * 1.04);
    const x = (t) => L + (t / span) * (w - L - R);
    const y = (l) => T + (l / Math.LN10 / low) * (h - T - B);
    ctx.font = `12px ${c.font}`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "right";
    ctx.lineWidth = 1;
    const every = [1, 2, 3, 5, 10, 20, 50, 100, 200, 500, 1000].find((k) => -low / k <= 5) || 5000;
    for (let e = 0; e >= low; e -= every) {
      const at = y(e * Math.LN10);
      ctx.strokeStyle = c.line;
      ctx.beginPath();
      ctx.moveTo(L, at);
      ctx.lineTo(w - R, at);
      ctx.stroke();
      ctx.fillStyle = c.muted;
      ctx.fillText(e ? "10" + raise(e) : "1", L - 8, at);
    }
    ctx.textAlign = "center";
    ctx.fillText("time", (L + w - R) / 2, h - 9);
    const line = (k, colour, width, dash) => {
      ctx.strokeStyle = colour;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.beginPath();
      let on = false;
      for (const p of s.log) {
        if (!Number.isFinite(p[k])) break;
        if (on) ctx.lineTo(x(p[0]), y(p[k]));
        else ctx.moveTo(x(p[0]), y(p[k]));
        on = true;
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };
    line(1, c.accent, 2.6, []);
    line(2, c.ink, 1.2, [5, 4]);
    line(3, c.clay, 2.2, []);
    if (!s.plain.n) {
      const end = s.log.filter((p) => Number.isFinite(p[3])).pop();
      ctx.fillStyle = c.clay;
      ctx.beginPath();
      ctx.arc(x(end[0]), y(end[3]), 4, 0, TAU);
      ctx.fill();
      ctx.textAlign = x(end[0]) > w - 150 ? "right" : "left";
      ctx.fillText("nobody left", x(end[0]) + (ctx.textAlign === "left" ? 9 : -9), y(end[3]) - 9);
    }
  }

  function words() {
    const kin = new Set(s.who).size;
    $("deaths").textContent = (s.deaths / s.N).toFixed(s.deaths / s.N < 100 ? 1 : 0);
    $("count").textContent = chance(s.count);
    $("exact").textContent = chance(s.heatLog);
    $("plain").textContent = s.plain.n ? `${s.plain.n.toLocaleString("en-US")} of ${s.N.toLocaleString("en-US")}` : "nobody";
    $("kin").textContent = kin.toLocaleString("en-US");
    $("people-out").textContent = s.N.toLocaleString("en-US");
    $("pace-out").textContent = s.pace + "×";
    const say = $("caption");
    const line =
      kin === 1 && s.N > 1
        ? "One ancestor is left. Everybody in the room comes from the same walker."
        : s.kin
          ? "Everybody started with a colour of their own. A copy keeps the colour of its original."
          : s.warm
            ? "The brown shade is the solution of the heat equation. The walkers do not know about it."
            : s.pace > 4 || s.N > 1000
              ? "Slow down to 4× or less to see who dies, and where the copy starts."
              : "A ring shows where somebody died, and a thin line goes to the new place.";
    if (say.textContent !== line) say.textContent = line;
    root.querySelectorAll("[data-room]").forEach((b) => press(b, b.dataset.room === s.room));
    root.querySelectorAll("[data-tool]").forEach((b) => press(b, b.dataset.tool === s.tool));
    press($("warm"), s.warm);
    press($("family"), s.kin);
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
    for (let k = 0; k < s.pace; k++) step(s.pace <= 4 && s.N <= 1000);
    s.marks = s.marks.filter((m) => (m[4] -= 0.045) > 0);
    settle();
    draw();
    frame = requestAnimationFrame(tick);
  }
  function play(on = true) {
    s.playing = on;
    if (on && !frame) frame = requestAnimationFrame(tick);
    words();
  }
  // Without motion, jump ahead and show a still picture.
  function begin() {
    if (!calm.matches) return play();
    for (let k = 0; k < 40; k++) {
      for (let i = 0; i < 12 * Math.sqrt(s.pace); i++) step(false);
      settle();
    }
    draw();
  }
  new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (seen && s.playing && !frame) frame = requestAnimationFrame(tick);
  }).observe(root);

  // ---------------------------------------------------------------- hands
  root.querySelectorAll("[data-room]").forEach((b) =>
    b.addEventListener("click", () => {
      room(b.dataset.room);
      begin();
    })
  );
  root.querySelectorAll("[data-tool]").forEach((b) =>
    b.addEventListener("click", () => {
      s.tool = b.dataset.tool;
      words();
    })
  );
  $("warm").addEventListener("click", () => {
    s.warm = !s.warm;
    draw();
  });
  $("family").addEventListener("click", () => {
    s.kin = !s.kin;
    draw();
  });
  $("play").addEventListener("click", () => play(!s.playing));
  $("again").addEventListener("click", () => {
    start();
    begin();
  });
  $("people").addEventListener("input", () => {
    s.N = CROWD[Number($("people").value)];
    start();
    begin();
  });
  $("pace").addEventListener("input", () => {
    s.pace = PACE[Number($("pace").value)];
    words();
  });
  const canvas = $("room");
  function hand(e) {
    const r = canvas.getBoundingClientRect();
    const x = Math.max(1, Math.min(W - 1, ((e.clientX - r.left) / r.width) * W));
    const y = Math.max(1, Math.min(H - 1, ((e.clientY - r.top) / r.height) * H));
    if (s.tool === "drop") {
      if (e.type !== "pointerdown") return;
      const p = [Math.floor(x) + 0.5, Math.floor(y) + 0.5];
      if (shut(...p)) return;
      s.at = p;
      start();
      begin();
      return;
    }
    const before = s.wall.slice();
    for (let j = Math.round(y) - 1; j <= Math.round(y); j++)
      for (let i = Math.round(x) - 1; i <= Math.round(x); i++) {
        const edge = i < 1 || j < 1 || i >= W - 1 || j >= H - 1;
        if (i >= 0 && j >= 0 && i < W && j < H) s.wall[j * W + i] = s.tool === "build" || edge ? 1 : 0;
      }
    // Somebody has to stay alive, or there is nobody to copy.
    let safe = 0;
    for (let i = 0; i < s.N; i++) if (!shut(s.x[i], s.y[i])) safe++;
    if (!safe) s.wall.set(before);
    s.room = "";
    if (!s.playing) draw();
  }
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    hand(e);
  });
  canvas.addEventListener("pointermove", (e) => e.buttons && hand(e));

  new ResizeObserver(draw).observe(canvas);
  new MutationObserver(() => {
    draw();
    lines();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  room("one");
  begin();

  // ---------------------------------------------------------------- the family tree between two barriers
  const lab = document.getElementById("line-lab");
  let tree = null;
  function grow() {
    const N = Number(lab.querySelector("input").value);
    const dt = 0.0008;
    const sd = Math.sqrt(dt);
    const steps = Math.round((0.36 * N + 0.5) / dt);
    const x = [new Float32Array(N).fill(0.5)];
    const from = [];
    for (let k = 0; k < steps; k++) {
      const a = x[k];
      const b = new Float32Array(N);
      const f = Uint8Array.from({ length: N }, (_, i) => i);
      const dead = [];
      for (let i = 0; i < N; i++) {
        b[i] = a[i] + sd * gauss();
        const p = Math.exp((-2 * a[i] * Math.max(b[i], 0)) / dt) + Math.exp((-2 * (1 - a[i]) * Math.max(1 - b[i], 0)) / dt);
        if (Math.random() < p) dead.push(i);
      }
      if (dead.length === N) b[dead.pop()] = 0.5;
      for (const i of dead) {
        let j;
        do j = Math.floor(Math.random() * N);
        while (dead.includes(j));
        b[i] = b[j];
        f[i] = j;
      }
      x.push(b);
      from.push(f);
    }
    // Go back in time from everybody who is alive at the end.
    let alive = new Set(Array.from({ length: N }, (_, i) => i));
    const line = [alive];
    for (let k = steps - 1; k >= 0; k--) {
      const back = new Set();
      for (const i of alive) back.add(from[k][i]);
      alive = back;
      line.push(alive);
    }
    line.reverse();
    tree = { N, x, from, line, steps };
    lines();
  }
  function lines() {
    if (!tree) return;
    const c = ink();
    const { N, x, from, line, steps } = tree;
    const { ctx, w, h } = sheet(lab.querySelector("canvas"), 300);
    const X = (k) => 1 + (k / steps) * (w - 2);
    const Y = (v) => h - 14 - v * (h - 28);
    const [rest, kin, one] = [new Path2D(), new Path2D(), new Path2D()];
    const jump = Math.max(1, Math.floor(steps / (w * 2.2)));
    let split = 0;
    for (let k = 0; k <= steps; k++) if (line[k].size === 1) split = k;
    for (let i = 0; i < N; i++) {
      let pen = null;
      for (let k = 0; k < steps; k++) {
        const path = line[k].has(i) ? (line[k].size === 1 ? one : kin) : rest;
        const died = from[k][i] !== i;
        if (path !== pen) path.moveTo(X(k), Y(x[k][i]));
        pen = path;
        if (died) {
          path.lineTo(X(k + 1), Y(x[k][i] < 0.5 ? 0 : 1));
          pen = null;
        } else if (k % jump === 0 || (line[k + 1].has(i) ? (line[k + 1].size === 1 ? one : kin) : rest) !== path)
          path.lineTo(X(k + 1), Y(x[k + 1][i]));
      }
    }
    ctx.lineJoin = "round";
    ctx.strokeStyle = c.muted;
    ctx.globalAlpha = N > 12 ? 0.28 : 0.38;
    ctx.lineWidth = 0.8;
    ctx.stroke(rest);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 1.3;
    ctx.stroke(kin);
    ctx.strokeStyle = c.clay;
    ctx.lineWidth = 2.2;
    ctx.stroke(one);
    ctx.strokeStyle = c.ink;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([6, 4]);
    for (const v of [0, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, Y(v));
      ctx.lineTo(w, Y(v));
      ctx.stroke();
    }
    ctx.setLineDash([]);
    lab.querySelector("output").textContent = N;
    const deaths = from.reduce((sum, f) => sum + f.reduce((m, j, i) => m + (j !== i ? 1 : 0), 0), 0);
    lab.querySelector(".demo-caption").textContent = split
      ? `${N} walkers and ${deaths} deaths. The brown line is the common ancestor of everybody who is alive at the right end. At ${Math.round((100 * split) / steps)}% of the time it splits into the blue lines, and grey is everybody whose family has died out.`
      : `${N} walkers and ${deaths} deaths. This time two families are still alive at the right end. Wait longer, and one of them goes.`;
  }
  lab.querySelector("button").addEventListener("click", grow);
  lab.querySelector("input").addEventListener("input", grow);
  new ResizeObserver(lines).observe(lab.querySelector("canvas"));
  grow();
})();
