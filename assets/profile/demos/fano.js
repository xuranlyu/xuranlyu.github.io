// A cubic surface with its straight lines, and the lattice polygons with one point inside.
(function () {
  const root = document.getElementById("fano-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const canvas = $("surface");
  const pinch = $("pinch");
  const BALL = 3;
  const TUBE = 0.03;

  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = (a) => {
    const n = Math.hypot(...a);
    return a.map((v) => v / n);
  };

  const state = { data: null, s: 1, a: [1, 1, 1, 1, 1], lines: [], chosen: -1, yaw: 0.43, pitch: 0.41, moving: 0 };

  // ---------------------------------------------------------------- the family of surfaces
  // Five planes X0, …, X4 with sum zero, and the surface where a0 X0³ + … + a4 X4³ = 0.
  // The slider moves in steps of a quarter and never stops exactly where a neck closes.
  const KNOTS = [
    [0, 1],
    [20.1, 2],
    [36.1, 2.25],
    [52.1, 8 / 3],
    [68.1, 3.5],
    [92.1, 8.5],
    [100, 10],
  ];
  function toS(u) {
    let i = 0;
    while (i < KNOTS.length - 2 && u > KNOTS[i + 1][0]) i++;
    const [[u0, s0], [u1, s1]] = [KNOTS[i], KNOTS[i + 1]];
    return s0 + ((s1 - s0) * (u - u0)) / (u1 - u0);
  }

  // Newton's method for a line x + t d on the surface: four equations, one for each power of t.
  function polish(line) {
    const { C, D } = state.data;
    let [x, d] = line;
    for (let round = 0; round < 4; round++) {
      const e1 = unit(cross(d, Math.abs(d[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0]));
      const e2 = cross(d, e1);
      const M = [0, 1, 2, 3].map(() => [0, 0, 0, 0, 0]);
      for (let i = 0; i < 5; i++) {
        const row = [D[0][i], D[1][i], D[2][i]];
        const [A, B, p, q] = [C[i] + dot(row, x), dot(row, d), dot(row, e1), dot(row, e2)];
        const a = state.a[i];
        [
          [A * A, 0, A * A * A],
          [2 * A * B, A * A, 3 * A * A * B],
          [B * B, 2 * A * B, 3 * A * B * B],
          [0, B * B, B * B * B],
        ].forEach(([u, v, f], k) => {
          M[k][0] += 3 * a * u * p;
          M[k][1] += 3 * a * u * q;
          M[k][2] += 3 * a * v * p;
          M[k][3] += 3 * a * v * q;
          M[k][4] -= a * f;
        });
      }
      const r = solve(M);
      if (!r || Math.hypot(...r) > 0.05) return line;
      x = x.map((v, i) => v + r[0] * e1[i] + r[1] * e2[i]);
      d = unit(d.map((v, i) => v + r[2] * e1[i] + r[3] * e2[i]));
      const along = dot(x, d);
      x = x.map((v, i) => v - along * d[i]);
      if (Math.hypot(...r) < 1e-10) break;
    }
    return [x, d];
  }
  function solve(M) {
    for (let c = 0; c < 4; c++) {
      let p = c;
      for (let r = c + 1; r < 4; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      if (Math.abs(M[p][c]) < 1e-12) return null;
      [M[c], M[p]] = [M[p], M[c]];
      for (let r = 0; r < 4; r++) {
        if (r === c) continue;
        const f = M[r][c] / M[c][c];
        for (let k = c; k < 5; k++) M[r][k] -= f * M[c][k];
      }
    }
    return M.map((row, i) => row[4] / row[i]);
  }

  function setSurface() {
    const { data } = state;
    const s = toS(Number(pinch.value));
    state.s = s;
    state.a = [...data.dl.map((d) => 1 + d * (s - 1)), s].map((b) => 1 / (b * b));
    let k = 0;
    while (k < data.s.length - 2 && data.s[k + 1] < s) k++;
    const t = Math.min(1, Math.max(0, (s - data.s[k]) / (data.s[k + 1] - data.s[k])));
    const near = data.lines[t < 0.5 ? k : k + 1];
    state.lines = near.map((l, i) => {
      if (!l) return null;
      const [p, q] = [data.lines[k][i] || l, data.lines[k + 1][i] || l];
      const m = p.map((v, j) => v + t * (q[j] - v));
      return polish([m.slice(0, 3), unit(m.slice(3))]);
    });
    if (state.chosen >= 0 && !state.lines[state.chosen]) state.chosen = -1;
  }

  // ---------------------------------------------------------------- the picture
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: true });
  const FRAGMENT = `#version 300 es
    precision highp float;
    uniform vec2 size; uniform mat3 turn; uniform float a[5]; uniform float C[5]; uniform vec3 D[5];
    uniform vec3 at[27]; uniform vec3 way[27]; uniform int kind[27]; uniform int smooth_;
    uniform vec3 front, back, plain, chosen, meets, faint;
    out vec4 colour;
    float cubic(vec4 c, float t) { return ((c.w * t + c.z) * t + c.y) * t + c.x; }
    float first(vec4 c, float lo, float hi) {
      float cut[4]; cut[0] = lo; cut[1] = hi; cut[2] = hi; cut[3] = hi;
      float A = 3.0 * c.w, B = 2.0 * c.z, disc = B * B - 4.0 * A * c.y;
      if (disc > 0.0) {
        float q = -0.5 * (B + (B < 0.0 ? -1.0 : 1.0) * sqrt(disc));
        float r1 = abs(A) > 1e-9 ? q / A : 1e9, r2 = abs(q) > 1e-12 ? c.y / q : 1e9;
        cut[1] = clamp(min(r1, r2), lo, hi); cut[2] = clamp(max(r1, r2), lo, hi);
      }
      for (int i = 0; i < 3; i++) {
        float p = cut[i], q = cut[i + 1], fp = cubic(c, p), fq = cubic(c, q);
        if (fp * fq > 0.0 || q <= p) continue;
        for (int k = 0; k < 24; k++) { float m = 0.5 * (p + q), fm = cubic(c, m); if (fp * fm <= 0.0) q = m; else { p = m; fp = fm; } }
        return 0.5 * (p + q);
      }
      return -1.0;
    }
    vec4 shot(vec2 pixel) {
      vec2 v = (2.0 * pixel - size) / min(size.x, size.y);
      vec3 eye = turn * vec3(0.0, 0.0, 11.0), dir = normalize(turn * vec3(v * ${(BALL * 1.02).toFixed(3)}, -10.6));
      float b = dot(eye, dir), h = b * b - dot(eye, eye) + ${(BALL * BALL).toFixed(1)};
      if (h < 0.0) return vec4(0.0);
      float lo = -b - sqrt(h), hi = -b + sqrt(h);
      vec4 c = vec4(0.0);
      for (int i = 0; i < 5; i++) { float A = C[i] + dot(D[i], eye), B = dot(D[i], dir); c += a[i] * vec4(A * A * A, 3.0 * A * A * B, 3.0 * A * B * B, B * B * B); }
      float t = first(c, lo, hi);
      vec3 light = normalize(turn * vec3(-0.45, 0.75, 0.75));
      vec3 n = vec3(0.0), base = vec3(0.0); float shine = 0.0;
      if (t > 0.0) {
        vec3 p = eye + t * dir;
        for (int i = 0; i < 5; i++) { float X = C[i] + dot(D[i], p); n += a[i] * X * X * D[i]; }
        n = normalize(n); bool out_ = dot(n, dir) < 0.0; if (!out_) n = -n;
        base = out_ ? front : back; shine = 0.16;
      } else t = 1e9;
      for (int i = 0; i < 27; i++) {
        if (kind[i] == 0) continue;
        float r = kind[i] > 1 ? ${(TUBE * 1.5).toFixed(3)} : ${TUBE.toFixed(3)};
        vec3 w = eye - at[i], u = dir - dot(dir, way[i]) * way[i], m = w - dot(w, way[i]) * way[i];
        float A = dot(u, u), B = dot(u, m), E = B * B - A * (dot(m, m) - r * r);
        if (E < 0.0) continue;
        float s = (-B - sqrt(E)) / A;
        if (s > lo && s < hi && s < t) { t = s; n = normalize(m + s * u); shine = 0.0; base = kind[i] == 3 ? chosen : kind[i] == 2 ? meets : kind[i] == 4 ? faint : plain; }
      }
      if (t > 1e8) return vec4(0.0);
      float l = max(dot(n, light), 0.0), s = pow(max(dot(reflect(dir, n), light), 0.0), 24.0);
      return vec4(base * (0.42 + 0.62 * l + 0.1 * max(-dot(n, dir), 0.0)) + shine * s, 1.0);
    }
    void main() {
      if (smooth_ == 0) { colour = shot(gl_FragCoord.xy); return; }
      vec4 sum = vec4(0.0);
      sum += shot(gl_FragCoord.xy + vec2(-0.125, -0.375)); sum += shot(gl_FragCoord.xy + vec2(0.375, -0.125));
      sum += shot(gl_FragCoord.xy + vec2(0.125, 0.375)); sum += shot(gl_FragCoord.xy + vec2(-0.375, 0.125));
      colour = sum / 4.0;
    }`;
  let program = null;
  const where = {};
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
    for (const n of ["size", "turn", "a", "C", "D", "at", "way", "kind", "smooth_", "front", "back", "plain", "chosen", "meets", "faint"])
      where[n] = gl.getUniformLocation(program, n);
    gl.bindVertexArray(gl.createVertexArray());
  }

  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  function rgb(hex) {
    const h = hex.length === 4 ? hex.replace(/[0-9a-f]/gi, "$&$&") : hex;
    return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  }
  // The columns are the directions right, up and towards the eye.
  function camera() {
    const [y, p] = [state.yaw, state.pitch];
    const eye = [Math.cos(p) * Math.sin(y), -Math.cos(p) * Math.cos(y), Math.sin(p)];
    const right = [Math.cos(y), Math.sin(y), 0];
    return [right, cross(eye, right), eye];
  }

  function draw() {
    if (!state.data || !gl) return;
    const dark = document.documentElement.dataset.theme === "dark";
    const dpr = Math.min(window.devicePixelRatio || 1, 2) * (state.moving ? 0.75 : 1);
    const [W, H] = [Math.round(canvas.clientWidth * dpr), Math.round(canvas.clientHeight * dpr)];
    if (canvas.width !== W || canvas.height !== H) [canvas.width, canvas.height] = [W, H];
    gl.viewport(0, 0, W, H);
    gl.useProgram(program);
    gl.uniform2f(where.size, W, H);
    gl.uniformMatrix3fv(where.turn, false, camera().flat());
    gl.uniform1fv(where.a, state.a);
    gl.uniform1fv(where.C, state.data.C);
    gl.uniform3fv(
      where.D,
      [0, 1, 2, 3, 4].flatMap((i) => state.data.D.map((r) => r[i]))
    );
    gl.uniform3fv(
      where.at,
      state.lines.flatMap((l) => (l ? l[0] : [0, 0, 0]))
    );
    gl.uniform3fv(
      where.way,
      state.lines.flatMap((l) => (l ? l[1] : [1, 0, 0]))
    );
    const c = state.chosen;
    gl.uniform1iv(
      where.kind,
      state.lines.map((l, i) => (!l ? 0 : c < 0 ? 1 : i === c ? 3 : state.data.meets[c].includes(i) ? 2 : 4))
    );
    gl.uniform1i(where.smooth_, state.moving ? 0 : 1);
    const paint = (name, colour) => gl.uniform3fv(where[name], colour);
    paint("front", dark ? [0.42, 0.6, 0.7] : [0.42, 0.58, 0.78]);
    paint("back", dark ? [0.66, 0.62, 0.52] : [0.86, 0.82, 0.72]);
    paint("plain", rgb(css("--clay")));
    paint("chosen", dark ? [1, 1, 1] : [0.07, 0.11, 0.18]);
    paint("meets", rgb(css("--clay")));
    paint("faint", dark ? [0.36, 0.45, 0.5] : [0.62, 0.7, 0.8]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  let frame = 0;
  let rest = 0;
  function redraw(moving) {
    if (moving) {
      state.moving = 1;
      clearTimeout(rest);
      rest = setTimeout(() => {
        state.moving = 0;
        redraw();
      }, 160);
    }
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  }

  function words() {
    const n = state.lines.filter(Boolean).length;
    $("count").textContent = n;
    $("lost").textContent = 27 - n;
    const c = state.chosen;
    $("meeting").textContent =
      c < 0 ? "tap a line" : `${state.data.meets[c].filter((i) => state.lines[i]).length} of the ${n - 1} others that you see`;
    const s = state.s;
    $("caption").textContent =
      s < 2
        ? "All 27 lines of this surface are real. They do not lie near it, they lie in it, from one end to the other."
        : s < 2.25
          ? "One neck has closed. The six lines that ran into it were pairs of lines, and all twelve have left for the complex numbers."
          : s < 8 / 3
            ? "Another neck has closed, and eight more lines are gone."
            : s < 3.5
              ? "Three lines are left. A smooth cubic surface never has fewer."
              : s < 8.5
                ? "The last neck has closed, and a piece of the surface floats alone. There is no line on it, because a line cannot stay in such a small place."
                : "The island has shrunk to a point and vanished. The three lines are still there.";
  }

  function update() {
    if (!state.data) return;
    setSurface();
    words();
    redraw(true);
  }

  // ---------------------------------------------------------------- hands
  let grab = null;
  canvas.addEventListener("pointerdown", (e) => {
    grab = { x: e.clientX, y: e.clientY, yaw: state.yaw, pitch: state.pitch, far: 0 };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!grab) return;
    const [dx, dy] = [e.clientX - grab.x, e.clientY - grab.y];
    grab.far = Math.max(grab.far, Math.hypot(dx, dy));
    if (grab.far < 5) return;
    state.yaw = grab.yaw - dx * 0.008;
    state.pitch = Math.max(-1.5, Math.min(1.5, grab.pitch + dy * 0.008));
    redraw(true);
  });
  canvas.addEventListener("pointerup", (e) => {
    if (grab && grab.far < 5) pick(e);
    grab = null;
  });
  canvas.addEventListener("pointercancel", () => (grab = null));
  canvas.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: [0.12, 0], ArrowRight: [-0.12, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] }[e.key];
    if (!step) return;
    e.preventDefault();
    state.yaw += step[0];
    state.pitch = Math.max(-1.5, Math.min(1.5, state.pitch + step[1]));
    redraw(true);
  });

  // The value of the surface along a ray changes sign where the ray meets it.
  function pick(e) {
    const r = canvas.getBoundingClientRect();
    const m = Math.min(r.width, r.height);
    const v = [(2 * (e.clientX - r.left) - r.width) / m, (r.height - 2 * (e.clientY - r.top)) / m];
    const [right, up, back] = camera();
    const eye = back.map((t) => 11 * t);
    const dir = unit([0, 1, 2].map((i) => right[i] * v[0] * BALL * 1.02 + up[i] * v[1] * BALL * 1.02 - 10.6 * back[i]));
    const f = (t) =>
      state.a.reduce((sum, a, i) => sum + a * (state.data.C[i] + state.data.D.reduce((q, row, j) => q + row[i] * (eye[j] + t * dir[j]), 0)) ** 3, 0);
    const b = dot(eye, dir);
    const h = b * b - dot(eye, eye) + BALL * BALL;
    if (h < 0) return choose(-1);
    const [lo, hi] = [-b - Math.sqrt(h), -b + Math.sqrt(h)];
    let wall = hi;
    let before = f(lo);
    for (let i = 1; i <= 400; i++) {
      const t = lo + ((hi - lo) * i) / 400;
      const now = f(t);
      if (now * before < 0) {
        wall = t;
        break;
      }
      before = now;
    }
    let best = -1;
    let least = e.pointerType === "touch" ? 0.2 : 0.11;
    state.lines.forEach((l, i) => {
      if (!l) return;
      const n = cross(dir, l[1]);
      const w = l[0].map((q, j) => q - eye[j]);
      const gap = Math.abs(dot(w, n)) / Math.hypot(...n);
      const t = dot(cross(w, l[1]), n) / dot(n, n);
      if (gap < least && t > lo && t < wall + 0.12) [best, least] = [i, gap];
    });
    choose(best === state.chosen ? -1 : best);
  }
  function choose(i) {
    state.chosen = i;
    words();
    redraw();
  }

  pinch.addEventListener("input", update);
  $("turn").addEventListener("input", () => {
    state.yaw = 0.43 + (Number($("turn").value) * Math.PI) / 180;
    redraw(true);
  });
  root.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => state.data && choose(b.dataset.pick === "none" ? -1 : 15)));
  new ResizeObserver(() => redraw()).observe(canvas);
  new MutationObserver(() => redraw()).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  fetch(root.dataset.src)
    .then((r) => r.json())
    .then((d) => {
      state.data = d;
      $("status").textContent = gl ? "" : "This browser cannot draw the surface, because it has no WebGL.";
      update();
    })
    .catch(() => ($("status").textContent = "The lines could not be loaded."));
})();

// ------------------------------------------------------------------ polygons with one point inside
(function () {
  const root = document.getElementById("twelve");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const N = 3;
  const turn = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));

  // Corners of the smallest convex polygon around the points, counterclockwise.
  function hull(points) {
    const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const half = (list) => {
      const h = [];
      for (const q of list) {
        while (h.length > 1 && turn(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop();
        h.push(q);
      }
      return h.slice(0, -1);
    };
    return p.length < 3 ? p : [...half(p), ...half(p.reverse())];
  }
  const edges = (h) => h.map((p, i) => [p, h[(i + 1) % h.length]]);
  const inside = (h, q) => h.length > 2 && edges(h).every(([a, b]) => turn(a, b, q) > 0);
  const rim = (h) =>
    edges(h).flatMap(([a, b]) => {
      const g = gcd(b[0] - a[0], b[1] - a[1]);
      return Array.from({ length: g }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / g, a[1] + ((b[1] - a[1]) * i) / g]);
    });
  function within(h) {
    const list = [];
    for (let x = -N; x <= N; x++) for (let y = -N; y <= N; y++) if (inside(h, [x, y])) list.push([x, y]);
    return list;
  }
  const good = (h) => {
    const list = within(h);
    return list.length === 1 && !list[0][0] && !list[0][1];
  };
  // The points y with <x, y> at least -1 for all x of the polygon. Every edge gives one corner.
  const dual = (h) =>
    edges(h).map(([a, b]) => {
      const d = a[0] * b[1] - a[1] * b[0];
      return [(a[1] - b[1]) / d, (b[0] - a[0]) / d].map((v) => Math.round(v));
    });
  // Two polygons are the same if a change of the grid takes one to the other. Two neighbours on the rim
  // are a basis of the grid, so write all the others in this basis and take the smallest answer.
  function name(h) {
    const r = rim(h);
    let best = null;
    for (const list of [r, r.map(([x, y]) => [y, x]).reverse()])
      list.forEach((a, i) => {
        const b = list[(i + 1) % list.length];
        const d = a[0] * b[1] - a[1] * b[0];
        const text = list
          .map((_, k) => list[(i + k) % list.length])
          .map((p) => [(p[0] * b[1] - p[1] * b[0]) / d, (a[0] * p[1] - a[1] * p[0]) / d].map(Math.round).join())
          .join(";");
        if (best === null || text < best) best = text;
      });
    return best;
  }

  // All of them: start with the three largest and leave out corners.
  const all = new Map();
  const grow = (h) => {
    const queue = [h];
    while (queue.length) {
      const g = queue.pop();
      const key = name(g);
      if (all.has(key)) continue;
      all.set(key, g);
      for (const c of g) {
        const next = hull([...rim(g), [0, 0]].filter((p) => p[0] !== c[0] || p[1] !== c[1]));
        if (next.length > 2 && good(next) && !all.has(name(next))) queue.push(next);
      }
    }
  };
  grow([
    [-1, -1],
    [2, -1],
    [-1, 2],
  ]);
  grow([
    [-1, -1],
    [3, -1],
    [-1, 1],
  ]);
  grow([
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ]);
  const order = [...all.entries()].sort((a, b) => rim(a[1]).length - rim(b[1]).length || a[1].length - b[1].length || (a[0] < b[0] ? -1 : 1));
  root.dataset.classes = order.length;

  const known = {
    [name([
      [1, 0],
      [0, 1],
      [-1, -1],
    ])]: "It belongs to the projective plane.",
    [name([
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ])]: "It belongs to the product of two lines, the surface of a hyperboloid.",
    [name([
      [1, 0],
      [0, 1],
      [-1, 0],
      [-1, -1],
    ])]: "It belongs to the plane with one point blown up.",
    [name([
      [1, 0],
      [1, 1],
      [0, 1],
      [-1, 0],
      [0, -1],
    ])]: "It belongs to the plane with two points blown up.",
    [name([
      [1, 0],
      [1, 1],
      [0, 1],
      [-1, 0],
      [-1, -1],
      [0, -1],
    ])]: "It belongs to the plane with three points blown up. It is its own partner.",
    [name([
      [-1, -1],
      [2, -1],
      [-1, 2],
    ])]: "It belongs to the cubic surface xyz = w³. That surface has three sharp points, and its 27 lines have run together into three.",
  };

  let pins = [
    [1, 0],
    [0, 1],
    [-1, -1],
  ];
  const found = new Set();
  const place = ([x, y]) => [30 * (x + N) + 14, 30 * (N - y) + 14];
  const shape = (h, cls) => `<path class="${cls}" d="M${h.map((p) => place(p).join(" ")).join("L")}Z"/>`;
  const svg = $("board");
  const other = $("dual");

  function board(target, h, points, mine) {
    let s = "";
    if (h.length > 1) s += shape(h, "band");
    const extra = mine ? points.map(String) : [];
    for (let x = -N; x <= N; x++)
      for (let y = -N; y <= N; y++) {
        const [cx, cy] = place([x, y]);
        const zero = !x && !y;
        const on = h.length > 2 && rim(h).some((p) => p[0] === x && p[1] === y);
        const bad = !zero && inside(h, [x, y]);
        const cls = zero ? "zero" : bad ? "bad" : on ? "on" : extra.includes(`${x},${y}`) ? "on" : "";
        s += `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${zero || bad || cls ? 5 : 2.6}"/>`;
        if (mine && !zero) s += `<circle class="hit" data-x="${x}" data-y="${y}" cx="${cx}" cy="${cy}" r="15" tabindex="-1"/>`;
      }
    target.innerHTML = s;
  }

  function draw() {
    const h = hull(pins);
    board(svg, h, pins, true);
    const ok = h.length > 2 && good(h);
    const bad = within(h).filter((p) => p[0] || p[1]).length;
    if (ok) {
      let d = dual(h);
      const [b, c] = [rim(h).length, rim(d).length];
      // On a slanted grid the partner can be too long for the picture. Then show it straightened.
      if (d.flat().some((v) => Math.abs(v) > N)) d = all.get(name(d));
      board(other, d, [], false);
      const key = name(h);
      const isNew = !found.has(key);
      found.add(key);
      found.add(name(d));
      $("sum").textContent = `${b} + ${c} = ${b + c}`;
      $("tell").textContent =
        `${isNew ? "Found. " : ""}${b} points on the rim, ${c} on the rim of the partner. ${known[key] || "Its surface has sharp points."}`;
    } else {
      other.innerHTML = "";
      $("sum").textContent = "";
      $("tell").textContent =
        h.length < 3
          ? "Tap points to put pins there. A rubber band goes around them."
          : !inside(h, [0, 0])
            ? "The middle point has to be inside."
            : `${bad} more ${bad === 1 ? "point is" : "points are"} inside. Only the middle one may be.`;
    }
    $("found").textContent = `${found.size} of ${order.length}`;
    $("tray").innerHTML = order
      .map(([key, g]) => {
        const have = found.has(key);
        const q = g.map(([x, y]) => `${20 + 7 * x},${26 - 7 * y}`).join(" ");
        return `<button type="button" data-key="${key}" class="${have ? "have" : ""}" aria-label="${have ? `Polygon with ${rim(g).length} points on the rim` : "Not found yet"}" ${have ? "" : "disabled"}><svg viewBox="0 0 44 44" aria-hidden="true">${have ? `<polygon points="${q}"/><circle cx="20" cy="26" r="2"/>` : '<text x="22" y="28" text-anchor="middle">?</text>'}</svg></button>`;
      })
      .join("");
  }

  svg.addEventListener("click", (e) => {
    const c = e.target.closest(".hit");
    if (!c) return;
    const p = [Number(c.dataset.x), Number(c.dataset.y)];
    const same = (q) => q[0] === p[0] && q[1] === p[1];
    const corners = hull(pins);
    // Keep only the corners, so that taking one away changes the band.
    pins = pins.some(same) ? pins.filter((q) => !same(q)) : [...(pins.length > 2 ? corners : pins), p];
    draw();
  });
  $("tray").addEventListener("click", (e) => {
    const b = e.target.closest("button.have");
    if (!b) return;
    pins = all.get(b.dataset.key);
    draw();
  });
  $("clear").addEventListener("click", () => {
    pins = [];
    draw();
  });
  $("give").addEventListener("click", () => {
    const next = order.find(([key]) => !found.has(key)) || order[Math.floor(Math.random() * order.length)];
    pins = next[1];
    draw();
  });
  $("swap").addEventListener("click", () => {
    const h = hull(pins);
    if (h.length < 3 || !good(h)) return;
    const d = dual(h);
    pins = d.flat().some((v) => Math.abs(v) > N) ? all.get(name(d)) : d;
    draw();
  });
  draw();
})();
