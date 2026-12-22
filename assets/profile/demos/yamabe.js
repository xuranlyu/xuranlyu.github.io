// A ring times a sphere: change its size from point to point until the scalar curvature is the same everywhere.
(function () {
  const root = document.getElementById("yamabe-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const canvas = $("chain");
  const M = 256;
  const TAU = 2 * Math.PI;
  const BALL = 6 * Math.pow(2 * Math.PI * Math.PI, 2 / 3);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  // The metric is u⁴ (dt² + round sphere), with t running once around a ring of length L. Its radius is u².
  const state = { L: 9, u: new Float64Array(M).fill(1), run: 0, shape: "bumps" };

  // ---------------------------------------------------------------- curvature and cost
  function measure() {
    const { u } = state;
    // The tube and the necklaces are computed from their own equation below, and their curvature is 6 by construction.
    const exact = state.shape === "tube" || Number(state.shape) > 0;
    const h = state.L / M;
    const S = new Float64Array(M);
    let volume = 0;
    let total = 0;
    for (let i = 0; i < M; i++) {
      const bend = (u[(i + 1) % M] - 2 * u[i] + u[(i + M - 1) % M]) / (h * h);
      S[i] = exact ? 6 : (-8 * bend + 2 * u[i]) / u[i] ** 5;
      const v = u[i] ** 6 * h * 4 * Math.PI;
      volume += v;
      total += S[i] * v;
    }
    return { S, volume, mean: total / volume, cost: total / Math.cbrt(volume) };
  }
  // Blow the space up or down until its mean curvature is 6, as on the unit sphere of dimension three.
  function scale() {
    const c = Math.pow(measure().mean / 6, 1 / 4);
    for (let i = 0; i < M; i++) state.u[i] *= c;
  }

  // ---------------------------------------------------------------- the exact solutions
  // With R = u², the equation has the first integral R'² = R² - R⁴ - 4ER.
  function bead(E) {
    let [a, b] = [0, 3 ** -0.5];
    const g = (R) => R - R ** 3 - 4 * E;
    for (let i = 0; i < 60; i++) {
      const c = (a + b) / 2;
      if (g(c) < 0) a = c;
      else b = c;
    }
    const neck = b;
    [a, b] = [3 ** -0.5, 1];
    for (let i = 0; i < 60; i++) {
      const c = (a + b) / 2;
      if (g(c) > 0) a = c;
      else b = c;
    }
    const belly = a;
    const n = 1500;
    const R = [];
    const t = [0];
    for (let i = 0; i < n; i++) {
      const r = (neck + belly) / 2 - ((belly - neck) / 2) * Math.cos(((i + 0.5) * Math.PI) / n);
      R.push((neck + belly) / 2 - ((belly - neck) / 2) * Math.cos((i * Math.PI) / n));
      t.push(t[i] + Math.PI / n / Math.sqrt(r * (r + neck + belly)));
    }
    R.push(belly);
    return { R, t, period: 2 * t[n] };
  }
  const TOP = (3 ** -0.5 - 3 ** -1.5) / 4;
  function beads(k, L = state.L) {
    let [lo, hi] = [-34, 0];
    for (let i = 0; i < 46; i++) {
      const c = (lo + hi) / 2;
      if (bead(TOP * Math.exp(c)).period > L / k) lo = c;
      else hi = c;
    }
    const { R, t } = bead(TOP * Math.exp(lo));
    const half = t[t.length - 1];
    return Float64Array.from({ length: M }, (_, i) => {
      const x = (((i + 0.5) / M) * k) % 1;
      const s = half * 2 * Math.min(x, 1 - x);
      let [a, b] = [0, t.length - 1];
      while (b - a > 1) {
        const c = (a + b) >> 1;
        if (t[c] > s) b = c;
        else a = c;
      }
      return Math.sqrt(R[a] + ((R[b] - R[a]) * (s - t[a])) / (t[b] - t[a]));
    });
  }
  const most = () => Math.max(0, Math.ceil(state.L / TAU - 1e-9) - 1);
  const costOf = {
    tube: (L) => 2 * Math.pow(4 * Math.PI * L, 2 / 3),
    beads: (k, L) => {
      const u = beads(k, L);
      let v = 0;
      for (const x of u) v += x ** 6;
      return 6 * Math.pow((v * 4 * Math.PI * L) / M, 2 / 3);
    },
  };

  // ---------------------------------------------------------------- evening out
  // The Yamabe flow: every place shrinks if its curvature is above the mean and grows if it is below.
  function flow(dt) {
    const { u, L } = state;
    const h = L / M;
    const { mean } = measure();
    const a = new Float64Array(M);
    const b = new Float64Array(M);
    const d = new Float64Array(M);
    for (let i = 0; i < M; i++) {
      const w = dt / u[i] ** 4;
      a[i] = (-2 * w) / (h * h);
      b[i] = 1 + (4 * w) / (h * h) + w / 2;
      d[i] = u[i] * (1 + (dt * mean) / 4);
    }
    // A ring of equations, solved as a line with one correction.
    const g = -b[0];
    const line = (right) => {
      const x = new Float64Array(M);
      const c = new Float64Array(M);
      let q = b[0] - g;
      x[0] = right[0] / q;
      for (let i = 1; i < M; i++) {
        c[i] = a[i - 1] / q;
        q = (i === M - 1 ? b[i] - (a[i] * a[0]) / g : b[i]) - a[i] * c[i];
        x[i] = (right[i] - a[i] * x[i - 1]) / q;
      }
      for (let i = M - 2; i >= 0; i--) x[i] -= c[i + 1] * x[i + 1];
      return x;
    };
    const e = new Float64Array(M);
    e[0] = g;
    e[M - 1] = a[M - 1];
    const [x, z] = [line(d), line(e)];
    const f = (x[0] + (a[0] * x[M - 1]) / g) / (1 + z[0] + (a[0] * z[M - 1]) / g);
    for (let i = 0; i < M; i++) u[i] = x[i] - f * z[i];
    scale();
  }
  function spread() {
    const { S } = measure();
    return [Math.min(...S), Math.max(...S)];
  }
  function stop() {
    cancelAnimationFrame(state.run);
    state.run = 0;
    $("go").textContent = "Even it out";
  }
  function even() {
    if (state.run) return stop();
    state.shape = "";
    if (calm.matches) {
      for (let i = 0; i < 12000; i++) flow(0.02);
      return show();
    }
    $("go").textContent = "Stop";
    // Slowly at first, so that you can see it, and then faster and faster.
    let dt = 0.0008;
    const step = () => {
      for (let i = 0; i < 3; i++) flow(dt);
      dt = Math.min(0.03, dt * 1.018);
      show();
      const [lo, hi] = spread();
      if (hi - lo < 0.02) return stop();
      state.run = requestAnimationFrame(step);
    };
    state.run = requestAnimationFrame(step);
  }

  // A picture in space needs |dR/ds| ≤ 1. That is a bound on the slope of log u.
  function gentle(rounds = 3) {
    const v = state.u.map(Math.log);
    const most_ = (0.47 * state.L) / M;
    for (let round = 0; round < 2; round++) {
      for (let i = 0; i < M; i++) v[(i + 1) % M] = Math.min(v[(i + 1) % M], v[i] + most_);
      for (let i = M - 1; i >= 0; i--) v[i] = Math.min(v[i], v[(i + 1) % M] + most_);
    }
    for (let round = 0; round < rounds; round++) {
      const w = v.slice();
      for (let i = 0; i < M; i++) v[i] = 0.25 * w[(i + M - 1) % M] + 0.5 * w[i] + 0.25 * w[(i + 1) % M];
    }
    state.u = Float64Array.from(v, Math.exp);
    scale();
  }

  function shape(name) {
    stop();
    state.shape = name;
    if (name === "tube") state.u.fill(3 ** -0.25);
    else if (name === "bumps") {
      const p = (i) => (TAU * i) / M;
      for (let i = 0; i < M; i++)
        state.u[i] = Math.exp(0.2 * Math.cos(p(i) + 2.4) + 0.12 * Math.cos(2 * p(i) + 0.6) + 0.055 * Math.cos(3 * p(i) - 1.1));
      gentle(30);
    } else state.u = beads(Number(name));
    show();
  }

  // ---------------------------------------------------------------- the picture
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: true });
  const COLS = 1024;
  let program = null;
  const where = {};
  let texture = null;
  const FRAGMENT = `#version 300 es
    precision highp float; precision highp sampler2D;
    uniform sampler2D data; uniform vec2 size; uniform float unit, left, wide; uniform vec3 low, mid, high; uniform float ghost;
    out vec4 colour;
    void main() {
      vec2 p = vec2(gl_FragCoord.x - left, gl_FragCoord.y - 0.5 * size.y) / unit;
      float turns = floor(p.x / wide), x = fract(p.x / wide) * ${COLS.toFixed(1)} - 0.5;
      ivec2 i = ivec2(int(floor(x) + ${COLS.toFixed(1)}) % ${COLS}, 0), j = ivec2((i.x + 1) % ${COLS}, 0);
      vec4 d = mix(texelFetch(data, i, 0), texelFetch(data, j, 0), fract(x));
      float R = d.x, y = p.y / max(R, 1e-6), inside = clamp((R - abs(p.y)) * unit / sqrt(1.0 + d.y * d.y) + 0.5, 0.0, 1.0);
      if (inside <= 0.0) discard;
      y = clamp(y, -1.0, 1.0);
      vec3 n = normalize(vec3(-d.y, y, sqrt(max(1.0 - y * y, 0.0))));
      vec3 c = d.z < 0.0 ? mix(mid, low, min(-d.z, 1.0)) : mix(mid, high, min(d.z, 1.0));
      vec3 light = normalize(vec3(-0.4, 0.72, 0.62));
      float l = max(dot(n, light), 0.0), s = pow(max(dot(reflect(vec3(0.0, 0.0, -1.0), n), light), 0.0), 26.0);
      float near = min(abs(p.x), abs(p.x - wide)) * unit, a = turns == 0.0 ? 1.0 : ghost * max(0.0, 1.0 - near / (0.6 * left + 1.0));
      colour = vec4(c * (0.40 + 0.68 * l) + 0.30 * s, 1.0) * inside * a;
    }`;
  if (gl) {
    program = gl.createProgram();
    [
      [
        gl.VERTEX_SHADER,
        `#version 300 es\n void main() { gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0); }`,
      ],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ].forEach(([type, text]) => {
      const part = gl.createShader(type);
      gl.shaderSource(part, text);
      gl.compileShader(part);
      if (!gl.getShaderParameter(part, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(part));
      gl.attachShader(program, part);
    });
    gl.linkProgram(program);
    for (const n of ["data", "size", "unit", "left", "wide", "low", "mid", "high", "ghost"]) where[n] = gl.getUniformLocation(program, n);
    gl.bindVertexArray(gl.createVertexArray());
    texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    for (const [k, v] of [
      [gl.TEXTURE_MIN_FILTER, gl.NEAREST],
      [gl.TEXTURE_MAG_FILTER, gl.NEAREST],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ])
      gl.texParameteri(gl.TEXTURE_2D, k, v);
  } else $("status").textContent = "This browser cannot draw the picture, because it has no WebGL.";

  // Where each point of the ring lies along the axis of the picture.
  let axis = [0];
  function profile() {
    const { u, L } = state;
    const h = L / M;
    axis = [0];
    const R = Array.from(u, (v) => v * v);
    for (let i = 0; i < M; i++) {
      const r = R[(i + 1) % M] - R[i];
      const s = ((R[i] + R[(i + 1) % M]) / 2) * h;
      axis.push(axis[i] + Math.sqrt(Math.max(s * s - r * r, 1e-10)));
    }
    return R;
  }
  let view = { unit: 1, left: 0 };
  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

  function draw() {
    const R = profile();
    const wide = axis[M];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const [w, h] = [canvas.clientWidth, canvas.clientHeight];
    const unit = Math.min((0.84 * w) / wide, (0.44 * h) / Math.max(...R));
    view = { unit, left: (w - wide * unit) / 2 };
    if (!gl) return;
    const [W, H] = [Math.round(w * dpr), Math.round(h * dpr)];
    if (canvas.width !== W || canvas.height !== H) [canvas.width, canvas.height] = [W, H];
    const { S } = measure();
    const out = new Float32Array(4 * COLS);
    const step = (i) => axis[i + 1] - axis[i];
    const steep = R.map((_, i) => {
      const [before, after] = [(i + M - 1) % M, i];
      const [a, b] = [(R[i] - R[before]) / step(before), (R[(i + 1) % M] - R[i]) / step(after)];
      // Where one side is much steeper, take the gentler one, so that the cubic does not overshoot.
      return a * b <= 0 ? (a + b) / 2 : (2 * a * b) / (a + b);
    });
    let k = 0;
    for (let c = 0; c < COLS; c++) {
      const x = ((c + 0.5) / COLS) * wide;
      while (k < M - 1 && axis[k + 1] < x) k++;
      const f = (x - axis[k]) / (axis[k + 1] - axis[k]);
      const n = (k + 1) % M;
      const s = S[k] + f * (S[n] - S[k]);
      const gap = axis[k + 1] - axis[k];
      // A cubic through both ends with their slopes, so that no edges show.
      const [p, q] = [steep[k] * gap, steep[n] * gap];
      const jump = R[n] - R[k];
      const r = R[k] + f * (p + f * (3 * jump - 2 * p - q + f * (p + q - 2 * jump)));
      const slope = steep[k] + f * (steep[n] - steep[k]);
      out.set([r, Math.max(-12, Math.min(12, slope)), Math.tanh((s - 6) / 5), 0], 4 * c);
    }
    gl.viewport(0, 0, W, H);
    gl.useProgram(program);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, COLS, 1, 0, gl.RGBA, gl.FLOAT, out);
    gl.uniform1i(where.data, 0);
    gl.uniform2f(where.size, W, H);
    gl.uniform1f(where.unit, unit * dpr);
    gl.uniform1f(where.left, view.left * dpr);
    gl.uniform1f(where.wide, wide);
    gl.uniform1f(where.ghost, 0.32);
    const dark = document.documentElement.dataset.theme === "dark";
    gl.uniform3fv(where.low, dark ? [0.36, 0.6, 0.76] : [0.2, 0.42, 0.7]);
    gl.uniform3fv(where.mid, dark ? [0.86, 0.84, 0.79] : [0.93, 0.91, 0.87]);
    gl.uniform3fv(where.high, rgb(css("--clay")));
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // ---------------------------------------------------------------- the price list
  let prices = { L: 0, list: [] };
  function priceList() {
    if (prices.L !== state.L) {
      const list = [["tube", costOf.tube(state.L)]];
      for (let k = 1; k <= most(); k++) list.push([`${k} bead${k > 1 ? "s" : ""}`, costOf.beads(k, state.L)]);
      prices = { L: state.L, list };
    }
    return prices.list;
  }
  function drawPrices(cost) {
    const svg = $("prices");
    const w = Math.max(280, svg.clientWidth || 700);
    const H = 118;
    const [lo, hi] = [20, 104];
    const x = (v) => 8 + ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (w - 16);
    let s = `<path class="axis" d="M8 58H${w - 8}"/>`;
    s += `<path class="ball" d="M${x(BALL)} 26V72"/><text class="ball" x="${x(BALL)}" y="18" text-anchor="middle">one ball, 43.8</text>`;
    const right = [];
    priceList().forEach(([name, v]) => {
      // Names that would run into each other go one line down.
      const at = x(v);
      const half = name.length * 3.6 + 5;
      const row = right.findIndex((r) => r < at - half);
      const line = row < 0 ? right.length : row;
      right[line] = at + half;
      s += `<path class="tick" d="M${at} 51V65"/><text x="${Math.min(w - half, Math.max(half, at))}" y="${80 + 15 * Math.min(line, 2)}" text-anchor="middle">${name}</text>`;
    });
    s += `<circle cx="${x(cost)}" cy="58" r="6.5"/>`;
    svg.setAttribute("viewBox", `0 0 ${w} ${H}`);
    svg.style.height = H + "px";
    svg.innerHTML = s;
  }

  function show() {
    draw();
    const { cost } = measure();
    const [lo, hi] = spread();
    drawPrices(cost);
    const n = (v) => v.toFixed(1).replace("-", "−");
    const same = hi - lo < 0.06;
    $("curvature").textContent = same ? "6.0 everywhere" : `from ${n(lo)} to ${n(hi)}`;
    $("cost").textContent = cost.toFixed(2);
    $("many").textContent = most() + 1;
    $("length-out").textContent = state.L.toFixed(1);
    root.querySelectorAll("[data-shape]").forEach((b) => {
      const k = Number(b.dataset.shape);
      if (k) b.disabled = k > most();
      const on = b.dataset.shape === state.shape;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    $("caption").textContent = same
      ? "One colour, so the curvature is the same at every point. This is a solution of the Yamabe equation."
      : "Blue means less curvature than the average, brown means more. Push the shape in or pull it out, and then even it out.";
  }

  // ---------------------------------------------------------------- hands
  let grab = null;
  canvas.addEventListener("pointerdown", (e) => {
    stop();
    canvas.setPointerCapture(e.pointerId);
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left - view.left) / view.unit;
    const wide = axis[M];
    const p = ((x % wide) + wide) % wide;
    let i = 0;
    while (i < M - 1 && axis[i + 1] < p) i++;
    grab = { i, y: e.clientY, side: e.clientY - r.top < r.height / 2 ? 1 : -1 };
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!grab) return;
    const pull = Math.max(-0.12, Math.min(0.12, (grab.y - e.clientY) * grab.side * 0.009));
    grab.y = e.clientY;
    state.shape = "";
    for (let i = 0; i < M; i++) {
      const far = Math.min(Math.abs(i - grab.i), M - Math.abs(i - grab.i)) * (state.L / M);
      state.u[i] *= Math.exp(pull * Math.exp(-(far * far) / 0.5));
    }
    gentle();
    show();
  });
  const free = () => (grab = null);
  canvas.addEventListener("pointerup", free);
  canvas.addEventListener("pointercancel", free);

  $("length").addEventListener("input", () => {
    state.L = Number($("length").value);
    const k = Number(state.shape);
    if (k) shape(k > most() ? "tube" : state.shape);
    else if (state.shape === "tube") shape("tube");
    else {
      gentle();
      show();
    }
  });
  root.querySelectorAll("[data-shape]").forEach((b) => b.addEventListener("click", () => shape(b.dataset.shape)));
  $("go").addEventListener("click", even);
  new ResizeObserver(show).observe(canvas);
  new MutationObserver(show).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  shape("bumps");
})();
