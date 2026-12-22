// Stand in the Harvard Forest plot. Every trunk is where it was measured and as thick as it was measured.
(function () {
  const root = document.getElementById("woods-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const N = 45803;
  const GX = 141;
  const GY = 101;
  const WIDE = 700;
  const DEEP = 500;
  const EYE = 1.62;
  const names =
    "Norway spruce,alder,aspen,beech,birch,black ash,black birch,black cherry,black gum,black oak,chestnut,grey birch,hawthorn,hemlock,hornbeam,larch,maple,mountain ash,mountain laurel,oak,paper birch,pin cherry,pine,red maple,red oak,red pine,red spruce,serviceberry,shrub,spruce,striped maple,sugar maple,tree,white ash,white oak,white pine,winterberry,witch hazel,yellow birch".split(
      ","
    );
  const kinds = names.map((n) => (/spruce|hemlock/.test(n) ? 1 : /pine$/.test(n) ? 2 : /grey birch|paper birch/.test(n) ? 3 : 0));
  const view = $("view");
  const pen = view.getContext("2d");
  const map = $("map");
  const ink = map.getContext("2d");
  const me = { x: 262, y: 205, a: 0.6 };
  const him = { x: 0, y: 0, found: false };
  let fog = 60; // metres until 2% of the contrast is left
  let wood = null;
  let base = null;
  let queued = false;

  // Colours from the top of the picture to the bottom: the fog, and the snow without fog.
  const HAZE = [
    [0, [19, 36, 79]],
    [0.3, [39, 67, 121]],
    [0.52, [70, 101, 156]],
    [0.6, [76, 106, 157]],
    [0.78, [56, 82, 127]],
    [1, [33, 52, 89]],
  ];
  const SNOW = [
    [0.4, [146, 167, 204]],
    [0.57, [142, 163, 200]],
    [0.72, [116, 137, 176]],
    [1, [51, 71, 108]],
  ];
  function blend(stops, t) {
    let k = 1;
    while (k < stops.length - 1 && stops[k][0] < t) k++;
    const [a, u] = stops[k - 1];
    const [b, v] = stops[k];
    const q = Math.min(1, Math.max(0, (t - a) / (b - a)));
    return u.map((c, j) => c + (v[j] - c) * q);
  }

  const hash = (i, k) => {
    const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  function unpack(buffer) {
    const x = new Uint16Array(buffer, 0, N);
    const y = new Uint16Array(buffer, 2 * N, N);
    const z = new Uint16Array(buffer, 4 * N, GX * GY);
    const at = 4 * N + 2 * GX * GY;
    const d = new Uint8Array(buffer, at, N);
    const s = new Uint8Array(buffer, at + N, N);
    // Sort the trunks into squares of ten metres.
    const cells = Array.from({ length: 70 * 50 }, () => []);
    for (let i = 0; i < N; i++) cells[Math.min(49, Math.floor(y[i] / 500)) * 70 + Math.min(69, Math.floor(x[i] / 500))].push(i);
    return { x, y, z, d, s, cells };
  }
  const X = (i) => wood.x[i] / 50;
  const Y = (i) => wood.y[i] / 50;
  const R = (i) => wood.d[i] / 400;

  function ground(x, y) {
    const u = clamp(x / 5, 0, GX - 1.001);
    const v = clamp(y / 5, 0, GY - 1.001);
    const i = Math.floor(u);
    const j = Math.floor(v);
    const p = u - i;
    const q = v - j;
    const z = wood.z;
    const k = j * GX + i;
    return ((z[k] * (1 - p) + z[k + 1] * p) * (1 - q) + (z[k + GX] * (1 - p) + z[k + GX + 1] * p) * q) / 100;
  }

  function near(x, y, r, visit) {
    const a = clamp(Math.floor((x - r) / 10), 0, 69);
    const b = clamp(Math.floor((x + r) / 10), 0, 69);
    const c = clamp(Math.floor((y - r) / 10), 0, 49);
    const e = clamp(Math.floor((y + r) / 10), 0, 49);
    for (let j = c; j <= e; j++) for (let i = a; i <= b; i++) for (const k of wood.cells[j * 70 + i]) visit(k);
  }

  // The first trunk on a straight line, up to a distance.
  function first(x, y, angle, far) {
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    let best = far;
    let who = -1;
    for (let t = 0; t < best + 8; t += 8) {
      near(x + t * dx, y + t * dy, 5, (i) => {
        const u = X(i) - x;
        const v = Y(i) - y;
        const along = u * dx + v * dy;
        if (along <= 0 || along > best + 1) return;
        const off = u * dy - v * dx;
        const gap = R(i) ** 2 - off * off;
        if (gap <= 0) return;
        const d = along - Math.sqrt(gap);
        if (d > 0 && d < best) {
          best = d;
          who = i;
        }
      });
    }
    return { d: best, who };
  }
  const inside = (x, y) => x > 1 && y > 1 && x < WIDE - 1 && y < DEEP - 1;
  function free(x, y, room) {
    if (!inside(x, y)) return false;
    let ok = true;
    near(x, y, room + 0.6, (i) => {
      if (Math.hypot(X(i) - x, Y(i) - y) < R(i) + room) ok = false;
    });
    return ok;
  }
  const label = (i) => {
    const s = wood.s[i];
    const n = names[s & 127];
    const word = s > 127 ? `dead ${n}` : n;
    return `${/^[aeiou]/.test(word) ? "an" : "a"} ${word}, ${Math.round(wood.d[i] / 2)} cm thick`;
  };

  const atlas = new Image();
  const bare = [0, 1, 2, 3];
  const tall = (d, kind) => 1.4 + (kind === 2 ? 28 : kind === 1 ? 24 : 25) * (1 - Math.exp(-(kind === 1 ? 0.036 : 0.045) * d));

  function paint() {
    queued = false;
    if (!wood) return;
    const ratio = Math.min(1.6, window.devicePixelRatio || 1);
    const w = Math.round(view.clientWidth * ratio);
    const h = Math.round(view.clientHeight * ratio);
    if (view.width !== w || view.height !== h) {
      view.width = w;
      view.height = h;
    }
    const focal = Math.max(w * 0.72, h * 1.1);
    const skyline = h * 0.57;
    const cos = Math.cos(me.a);
    const sin = Math.sin(me.a);
    const beta = 3.912 / fog;
    const far = Math.min(170, 4.4 / beta);
    const eye = ground(me.x, me.y) + EYE;

    // The far end of everything: fog. Things further off are painted with more of it.
    const haze = pen.createLinearGradient(0, 0, 0, h);
    HAZE.forEach(([t, c]) => haze.addColorStop(t, `rgb(${c})`));
    pen.globalAlpha = 1;
    pen.fillStyle = haze;
    pen.fillRect(0, 0, w, h);

    const list = [];
    near(me.x + (cos * far) / 2, me.y + (sin * far) / 2, far * 0.75, (i) => {
      const u = X(i) - me.x;
      const v = Y(i) - me.y;
      const depth = u * cos + v * sin;
      if (depth < 0.45 || depth > far) return;
      const side = u * sin - v * cos;
      if (Math.abs(side) - 5 > (depth * w) / 2 / focal) return;
      list.push([depth, side, i]);
    });
    const manU = him.x - me.x;
    const manV = him.y - me.y;
    const manDepth = manU * cos + manV * sin;
    if (manDepth > 0.6 && manDepth < far) list.push([manDepth, manU * sin - manV * cos, -1]);
    list.sort((p, q) => q[0] - p[0]);

    const columns = Math.max(24, Math.round(w / 26));
    function floor(depth) {
      pen.beginPath();
      pen.moveTo(0, h + 2);
      for (let c = 0; c <= columns; c++) {
        const sx = (c / columns) * w;
        const side = ((sx - w / 2) / focal) * depth;
        const z = ground(me.x + depth * cos + side * sin, me.y + depth * sin - side * cos);
        pen.lineTo(sx, skyline + (focal * (eye - z)) / depth);
      }
      pen.lineTo(w, h + 2);
      pen.closePath();
      const clear = Math.exp(-beta * depth);
      const snow = pen.createLinearGradient(0, 0, 0, h);
      for (const t of [0.4, 0.52, 0.6, 0.78, 1]) {
        const lit = blend(SNOW, t);
        snow.addColorStop(t, `rgb(${blend(HAZE, t).map((c, k) => Math.round(c + (lit[k] - c) * clear))})`);
      }
      pen.globalAlpha = 1;
      pen.fillStyle = snow;
      pen.fill();
    }

    let next = far;
    for (const [depth, side, i] of list) {
      while (next > depth) {
        floor(next);
        next = next > 1.6 ? next / 1.075 : 0;
      }
      const clear = Math.exp(-beta * depth);
      const sx = w / 2 + (focal * side) / depth;
      const wx = me.x + depth * cos + side * sin;
      const wy = me.y + depth * sin - side * cos;
      const foot = skyline + (focal * (eye - ground(wx, wy))) / depth;
      const scale = focal / depth;
      if (i < 0) person(sx, foot, scale, clear, haze);
      else trunk(i, sx, foot, scale, clear, haze, h);
    }
    while (next > 1.3) {
      floor(next);
      next /= 1.075;
    }
    pen.globalAlpha = 1;
    if (him.found && manDepth > 0.6) {
      const sx = w / 2 + (focal * (manU * sin - manV * cos)) / manDepth;
      const top = skyline + (focal * (eye - ground(him.x, him.y) - 2.1)) / manDepth;
      pen.fillStyle = "#ffd9a8";
      pen.beginPath();
      pen.moveTo(sx, top);
      pen.lineTo(sx - 5 * ratio, top - 10 * ratio);
      pen.lineTo(sx + 5 * ratio, top - 10 * ratio);
      pen.fill();
    }
  }

  function trunk(i, sx, foot, scale, clear, haze, h) {
    const cm = wood.d[i] / 2;
    const kind = kinds[wood.s[i] & 127];
    const dead = wood.s[i] > 127;
    const wide = Math.max(0.7, (cm / 100) * scale);
    const high = tall(cm, kind) * scale * (dead ? 0.35 + 0.5 * hash(i, 5) : 1);
    const lean = (hash(i, 1) - 0.5) * (dead ? 0.16 : 0.05) * high;
    const bend = (hash(i, 2) - 0.5) * 0.02 * high;
    const top = foot - high;
    const tip = dead ? 0.45 : 0.12;
    const stem = () => {
      const flare = wide > 5 ? 1.32 : 1;
      const up = foot - 0.55 * scale;
      pen.beginPath();
      pen.moveTo(sx - (wide / 2) * flare, foot + wide * 0.12);
      pen.quadraticCurveTo(sx - wide / 2, foot - 0.12 * scale, sx - wide / 2, up);
      pen.quadraticCurveTo(sx - wide * 0.43 + lean * 0.4 + bend, foot - high * 0.5, sx + lean - (wide * tip) / 2, top);
      pen.lineTo(sx + lean + (wide * tip) / 2, top);
      pen.quadraticCurveTo(sx + wide * 0.43 + lean * 0.4 + bend, foot - high * 0.5, sx + wide / 2, up);
      pen.quadraticCurveTo(sx + wide / 2, foot - 0.12 * scale, sx + (wide / 2) * flare, foot + wide * 0.12);
      pen.quadraticCurveTo(sx, foot + wide * 0.34, sx - (wide / 2) * flare, foot + wide * 0.12);
      pen.closePath();
    };
    stem();
    pen.globalAlpha = 1;
    pen.fillStyle = haze;
    pen.fill();
    pen.globalAlpha = clear;
    pen.fillStyle = kind === 3 ? "#6f7f9f" : "#0a1120";
    pen.fill();
    if (wide > 7) {
      // Moonlight and blown snow on one side of the bark.
      pen.save();
      pen.clip();
      const edge = sx - wide / 2;
      const glow = pen.createLinearGradient(edge, 0, edge + wide, 0);
      glow.addColorStop(0, "rgb(150 172 214 / 38%)");
      glow.addColorStop(0.22, "rgb(110 132 178 / 14%)");
      glow.addColorStop(0.6, "rgb(60 80 120 / 0%)");
      pen.fillStyle = glow;
      pen.fillRect(edge - wide * 0.3, Math.max(0, top), wide * 1.6, foot - Math.max(0, top) + wide);
      const marks = kind === 3 ? 26 : 34;
      pen.fillStyle = kind === 3 ? "#111a2c" : "#a9bbdd";
      for (let k = 0; k < marks; k++) {
        const y = foot - hash(i, 10 + k) * Math.min(high, foot + 10);
        const long = (0.03 + 0.1 * hash(i, 40 + k)) * scale;
        if (kind === 3) pen.fillRect(edge + wide * hash(i, 70 + k) * 0.8, y, wide * (0.12 + 0.3 * hash(i, 90 + k)), Math.max(1, long * 0.16));
        else {
          const side = hash(i, 70 + k) ** 2;
          pen.globalAlpha = clear * 0.26 * hash(i, 110 + k) * (1 - 0.8 * side);
          pen.beginPath();
          pen.ellipse(edge + wide * side * 0.7, y, Math.min(wide * 0.03, 0.007 * scale), long * 0.5, 0, 0, 7);
          pen.fill();
        }
      }
      pen.restore();
    }
    if (dead || cm < 6 || high < 24) return;
    const pick =
      kind === 1
        ? 6 + Math.floor(hash(i, 3) * 3)
        : kind === 2
          ? 9 + Math.floor(hash(i, 3) * 3)
          : cm < 14
            ? 4 + Math.floor(hash(i, 3) * 2)
            : bare[Math.floor(hash(i, 3) * 4)];
    const wideCell = (high * 320) / 540;
    const crown = kind === 2 ? 0.52 : 0.8;
    if (foot - high * crown < 0 && foot - high * 0.2 < 0) return;
    pen.save();
    pen.globalAlpha = Math.min(1, clear * (kind === 1 ? 0.95 : 1));
    pen.transform(hash(i, 4) < 0.5 ? -1 : 1, 0, 0, 1, sx, 0);
    const tilt = (hash(i, 4) < 0.5 ? -1 : 1) * lean;
    pen.transform(1, 0, -tilt / high, 1, (tilt * foot) / high, 0);
    pen.drawImage(atlas, (pick % 4) * 320, Math.floor(pick / 4) * 540, 320, 540, -wideCell / 2, top, wideCell, high);
    pen.restore();
  }

  function person(sx, foot, scale, clear, haze) {
    const s = 1.76 * scale;
    const body = () => {
      pen.beginPath();
      pen.arc(sx, foot - 0.925 * s, 0.062 * s, 0, 7);
      pen.moveTo(sx - 0.055 * s, foot - 0.865 * s);
      [
        [-0.13, 0.81],
        [-0.158, 0.6],
        [-0.152, 0.44],
        [-0.115, 0.43],
        [-0.112, 0.34],
        [-0.095, 0],
        [-0.025, 0],
        [-0.004, 0.33],
        [0.022, 0],
        [0.092, 0],
        [0.112, 0.34],
        [0.118, 0.43],
        [0.152, 0.44],
        [0.158, 0.6],
        [0.13, 0.81],
        [0.055, 0.865],
      ].forEach(([u, v]) => pen.lineTo(sx + u * s, foot - v * s));
      pen.closePath();
    };
    body();
    pen.globalAlpha = 1;
    pen.fillStyle = haze;
    pen.fill();
    pen.globalAlpha = clear;
    pen.fillStyle = "#070b15";
    pen.fill();
  }

  function draw() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      paint();
      chart();
    });
  }

  function chart() {
    if (!wood) return;
    const style = getComputedStyle(root);
    const colour = (name) => style.getPropertyValue(name).trim();
    const ratio = window.devicePixelRatio || 1;
    const w = Math.round(map.clientWidth * ratio);
    const h = Math.round((w * DEEP) / WIDE);
    const key = `${w}${document.documentElement.dataset.theme}`;
    if (!base || base.key !== key) {
      map.width = w;
      map.height = h;
      const sheet = document.createElement("canvas");
      sheet.width = w;
      sheet.height = h;
      const c = sheet.getContext("2d");
      const k = w / WIDE;
      for (let i = 0; i < N; i++) {
        const kind = kinds[wood.s[i] & 127];
        c.fillStyle = wood.s[i] > 127 ? colour("--clay") : kind === 1 || kind === 2 ? colour("--accent") : colour("--muted");
        c.globalAlpha = 0.75;
        const r = Math.max(0.45 * ratio, R(i) * k * 2.6);
        c.fillRect(X(i) * k - r, h - Y(i) * k - r, 2 * r, 2 * r);
      }
      base = { key, sheet };
    }
    const k = w / WIDE;
    ink.clearRect(0, 0, w, h);
    ink.drawImage(base.sheet, 0, 0);
    const px = me.x * k;
    const py = h - me.y * k;
    const open = Math.atan(view.width / 2 / Math.max(view.width * 0.72, view.height * 1.1));
    ink.fillStyle = colour("--ink");
    ink.globalAlpha = 0.26;
    ink.beginPath();
    ink.moveTo(px, py);
    ink.arc(px, py, 60 * k, -me.a - open, -me.a + open);
    ink.fill();
    ink.globalAlpha = 1;
    ink.beginPath();
    ink.arc(px, py, 4 * ratio, 0, 7);
    ink.fill();
    ink.lineWidth = 1.5 * ratio;
    ink.strokeStyle = colour("--page");
    ink.stroke();
    if (him.found) {
      ink.fillStyle = colour("--clay");
      ink.beginPath();
      ink.arc(him.x * k, h - him.y * k, 4 * ratio, 0, 7);
      ink.fill();
      ink.stroke();
    }
  }

  // What is known about this place: the mean distance to a trunk, and the trunk straight ahead.
  function measure() {
    let sum = 0;
    let hits = 0;
    for (let k = 0; k < 360; k++) {
      const a = (k * Math.PI) / 180;
      const dx = Math.cos(a);
      const dy = Math.sin(a);
      const edge = Math.min(dx > 0 ? (WIDE - me.x) / dx : dx < 0 ? -me.x / dx : 1e9, dy > 0 ? (DEEP - me.y) / dy : dy < 0 ? -me.y / dy : 1e9);
      const f = first(me.x, me.y, a, edge);
      sum += f.d;
      if (f.who >= 0) hits += 1;
    }
    $("mean").textContent = `${Math.round(sum / Math.max(1, hits))} m`;
    ahead();
  }
  function ahead() {
    const f = first(me.x, me.y, me.a, 250);
    $("ahead").textContent = f.who < 0 ? "nothing for 250 m" : `${label(f.who)}, ${f.d < 10 ? f.d.toFixed(1) : Math.round(f.d)} m away`;
  }

  function hide() {
    him.found = false;
    for (let k = 0; k < 400; k++) {
      const a = Math.random() * 2 * Math.PI;
      const d = 22 + 40 * Math.random();
      him.x = me.x + d * Math.cos(a);
      him.y = me.y + d * Math.sin(a);
      if (free(him.x, him.y, 0.5)) return;
    }
  }
  function shown() {
    // How much of his width can be seen past the trunks.
    const u = him.x - me.x;
    const v = him.y - me.y;
    const d = Math.hypot(u, v);
    const block = new Map();
    let open = 0;
    for (let k = 0; k < 41; k++) {
      const off = ((k - 20) / 20) * 0.26;
      const f = first(me.x, me.y, Math.atan2(v + (off * u) / d, u - (off * v) / d), d - 0.1);
      if (f.who < 0) open += 1;
      else block.set(f.who, (block.get(f.who) || 0) + 1);
    }
    const most = [...block].sort((p, q) => q[1] - p[1])[0];
    return { d, open: open / 41, by: most ? most[0] : -1 };
  }
  function tell(text) {
    $("status").textContent = text;
  }
  const lines = ["Somebody else is in this wood, between 20 and 60 metres from you. Drag the picture to look around."];

  function reveal() {
    const s = shown();
    let turn = Math.atan2(him.y - me.y, him.x - me.x) - me.a;
    turn = Math.atan2(Math.sin(turn), Math.cos(turn));
    const side = Math.abs(turn) < 0.5 ? "in front of you" : Math.abs(turn) > 2.4 ? "behind you" : turn > 0 ? "to your left" : "to your right";
    const contrast = Math.exp((-3.912 / fog) * s.d);
    const share = contrast >= 0.095 ? `${Math.round(contrast * 100)}%` : `${(contrast * 100).toFixed(1)}%`;
    him.found = true;
    let text = `He was ${side}, ${Math.round(s.d)} m away. `;
    if (s.open < 0.1) text += `You could not see him. In between stands ${label(s.by)}.`;
    else {
      text += s.open > 0.9 ? "No trunk was in the way. " : `Some of him was behind ${label(s.by)}. `;
      text +=
        contrast < 0.02
          ? "The fog hid him."
          : contrast > 0.9
            ? "You could have seen him."
            : `The fog left ${share} of the contrast${contrast < 0.1 ? ", and you need about 2%" : ""}.`;
    }
    tell(text);
    glide(turn);
  }
  let moving = 0;
  function glide(turn) {
    cancelAnimationFrame(moving);
    const from = me.a;
    if (still.matches) {
      me.a = from + turn;
      ahead();
      return draw();
    }
    const start = performance.now();
    const long = 500 + 500 * Math.abs(turn);
    const step = (now) => {
      const t = clamp((now - start) / long, 0, 1);
      me.a = from + turn * t * t * (3 - 2 * t);
      paint();
      chart();
      if (t < 1) moving = requestAnimationFrame(step);
      else ahead();
    };
    moving = requestAnimationFrame(step);
  }

  function put(x, y, a) {
    cancelAnimationFrame(moving);
    me.x = x;
    me.y = y;
    if (a !== undefined) me.a = a;
    hide();
    tell(lines[0]);
    measure();
    draw();
  }
  function elsewhere() {
    for (let k = 0; k < 400; k++) {
      const x = 70 + Math.random() * (WIDE - 140);
      const y = 70 + Math.random() * (DEEP - 140);
      if (free(x, y, 1.2)) return put(x, y, Math.random() * 2 * Math.PI);
    }
  }

  // Walking. Trunks are in the way here too.
  let gait = 0;
  let last = 0;
  function walk(now) {
    if (!gait) return;
    const dt = Math.min(0.06, (now - (last || now)) / 1000);
    last = now;
    const s = 3 * dt * gait;
    const x = me.x + s * Math.cos(me.a);
    const y = me.y + s * Math.sin(me.a);
    if (free(x, y, 0.35)) {
      me.x = x;
      me.y = y;
    } else {
      for (const turn of [0.9, -0.9]) {
        const p = me.x + s * 0.6 * Math.cos(me.a + turn);
        const q = me.y + s * 0.6 * Math.sin(me.a + turn);
        if (free(p, q, 0.35)) {
          me.x = p;
          me.y = q;
          break;
        }
      }
    }
    paint();
    chart();
    requestAnimationFrame(walk);
  }
  function go(v) {
    if (gait === v) return;
    const was = gait;
    gait = v;
    last = 0;
    if (v && !was) requestAnimationFrame(walk);
    if (!v && was) measure();
  }

  function wire() {
    let drag = null;
    view.addEventListener("pointerdown", (e) => {
      cancelAnimationFrame(moving);
      drag = { x: e.clientX, a: me.a };
      view.setPointerCapture(e.pointerId);
    });
    view.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const focal = Math.max(view.clientWidth * 0.72, view.clientHeight * 1.1);
      me.a = drag.a + (e.clientX - drag.x) / focal;
      draw();
    });
    const drop = () => {
      if (drag) ahead();
      drag = null;
    };
    view.addEventListener("pointerup", drop);
    view.addEventListener("pointercancel", drop);
    view.addEventListener("keydown", (e) => {
      const turn = { ArrowLeft: 0.09, ArrowRight: -0.09 }[e.key];
      const pace = { ArrowUp: 1, ArrowDown: -1 }[e.key];
      if (turn) {
        me.a += turn;
        ahead();
        draw();
      } else if (pace) go(pace);
      else return;
      e.preventDefault();
    });
    view.addEventListener("keyup", (e) => /^Arrow(Up|Down)$/.test(e.key) && go(0));
    view.addEventListener("blur", () => go(0));
    const step = $("walk");
    step.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      step.setPointerCapture(e.pointerId);
      go(1);
    });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((n) => step.addEventListener(n, () => go(0)));
    step.addEventListener("keydown", (e) => (e.key === " " || e.key === "Enter") && (e.preventDefault(), go(1)));
    step.addEventListener("keyup", () => go(0));
    $("turn").addEventListener("click", () => glide(Math.PI));
    $("find").addEventListener("click", reveal);
    $("move").addEventListener("click", elsewhere);
    $("fog").addEventListener("input", (e) => {
      const v = Number(e.target.value);
      fog = v >= 100 ? 1e5 : 20 * 15 ** (v / 100);
      $("fogname").textContent = v >= 100 ? "none" : `you see ${Math.round(fog)} m`;
      draw();
    });
    map.addEventListener("click", (e) => {
      const box = map.getBoundingClientRect();
      const x = clamp(((e.clientX - box.left) / box.width) * WIDE, 3, WIDE - 3);
      const y = clamp((1 - (e.clientY - box.top) / box.height) * DEEP, 3, DEEP - 3);
      for (let r = 0; r < 6; r += 0.4) if (free(x + r, y, 0.5)) return put(x + r, y);
    });
    new ResizeObserver(draw).observe(view);
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  atlas.src = root.dataset.trees;
  Promise.all([
    fetch(root.dataset.src).then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.arrayBuffer();
    }),
    atlas.decode(),
  ])
    .then(([buffer]) => {
      wood = unpack(buffer);
      wire();
      $("fog").dispatchEvent(new Event("input"));
      const [x, y, a, u, v] = (root.dataset.start || "262 205 0.6 300 230").split(" ").map(Number);
      me.x = x;
      me.y = y;
      me.a = a;
      him.x = u;
      him.y = v;
      tell(lines[0]);
      measure();
      draw();
      root.woods = { me, him, paint, first, free, shown, X, Y, N, see: (m) => (fog = m) };
    })
    .catch(() => tell("The map of the wood could not be loaded."));
})();
