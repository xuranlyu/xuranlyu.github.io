// Laplace-Beltrami eigenmodes of the human cortical surface, drawn with plain WebGL.
(function () {
  const root = document.getElementById("cortex-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const canvas = $("main");
  const base = root.dataset.base;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: false });
  if (!gl) {
    $("status").textContent = "This browser cannot draw 3D graphics. The picture below shows six of the modes.";
    return;
  }
  const state = { k: 1, yaw: -Math.PI / 2, pitch: 0.12, waving: false, start: 0, info: null, count: 0, fields: null, frame: 0 };

  const VERTEX = `
    attribute vec3 position; attribute vec3 normal; attribute float value; attribute float cortex;
    uniform mat3 turn; uniform vec2 scale; uniform float swing;
    varying vec3 n; varying float v; varying float c;
    void main() {
      vec3 p = turn * position;
      n = turn * normal; v = value * swing; c = cortex;
      gl_Position = vec4(p.x * scale.x, p.y * scale.y, -p.z * 0.4, 1.0);
    }`;
  const FRAGMENT = `
    precision mediump float;
    varying vec3 n; varying float v; varying float c;
    void main() {
      vec3 up = vec3(0.10, 0.36, 0.66), down = vec3(0.72, 0.31, 0.11), zero = vec3(0.95, 0.93, 0.89);
      float s = pow(min(abs(v), 1.0), 0.8);
      vec3 col = mix(zero, v > 0.0 ? up : down, s);
      col = mix(vec3(0.55, 0.53, 0.50), col, step(0.5, c));
      vec3 m = normalize(n);
      float key = max(dot(m, normalize(vec3(-0.45, 0.65, 0.7))), 0.0);
      float fill = max(dot(m, normalize(vec3(0.8, 0.1, 0.5))), 0.0);
      float shine = pow(max(dot(m, normalize(vec3(-0.25, 0.4, 1.0))), 0.0), 40.0);
      gl_FragColor = vec4(col * (0.30 + 0.72 * key + 0.20 * fill) + 0.10 * shine, 1.0);
    }`;
  function shader(type, text) {
    const s = gl.createShader(type);
    gl.shaderSource(s, text);
    gl.compileShader(s);
    return s;
  }
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  gl.useProgram(program);
  const uniform = (name) => gl.getUniformLocation(program, name);
  const U = { turn: uniform("turn"), scale: uniform("scale"), swing: uniform("swing") };

  function attribute(name, data, size, type, normalized) {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, size, type, normalized, 0, 0);
    return buffer;
  }

  function load(bytes, info) {
    const n = info.vertices;
    const m = info.triangles;
    const P = new Int16Array(bytes, 0, 3 * n);
    const T = new Uint16Array(bytes, 6 * n, 3 * m);
    state.fields = new Int8Array(bytes, 6 * n + 6 * m, n * info.modes.length);
    const cortex = new Uint8Array(bytes, 6 * n + 6 * m + n * info.modes.length, n);
    const xyz = Float32Array.from(P, (v) => v / 32000);
    const normal = new Float32Array(3 * n);
    for (let t = 0; t < 3 * m; t += 3) {
      const [a, b, c] = [3 * T[t], 3 * T[t + 1], 3 * T[t + 2]];
      const e = [xyz[b] - xyz[a], xyz[b + 1] - xyz[a + 1], xyz[b + 2] - xyz[a + 2]];
      const f = [xyz[c] - xyz[a], xyz[c + 1] - xyz[a + 1], xyz[c + 2] - xyz[a + 2]];
      const g = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
      [a, b, c].forEach((i) => g.forEach((v, q) => (normal[i + q] += v)));
    }
    for (let i = 0; i < 3 * n; i += 3) {
      const r = Math.hypot(normal[i], normal[i + 1], normal[i + 2]) || 1;
      for (let q = 0; q < 3; q++) normal[i + q] /= r;
    }
    attribute("position", xyz, 3, gl.FLOAT, false);
    attribute("normal", normal, 3, gl.FLOAT, false);
    attribute("cortex", cortex, 1, gl.UNSIGNED_BYTE, false);
    state.values = attribute("value", state.fields.subarray(0, n), 1, gl.BYTE, true);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, T, gl.STATIC_DRAW);
    state.count = 3 * m;
    state.info = info;
    $("mode").max = info.modes.length;
  }

  function draw() {
    if (!state.info) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.DEPTH_TEST);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    // Anatomical axes: x to the right, y to the front, z up. Screen axes: x right, y up, z to the viewer.
    const [cy, sy, cp, sp] = [Math.cos(state.yaw), Math.sin(state.yaw), Math.cos(state.pitch), Math.sin(state.pitch)];
    const right = [cy, sy, 0];
    const up = [sp * sy, -sp * cy, cp];
    const out = [cp * sy, -cp * cy, -sp];
    const rows = [right, up, out.map((v, i) => (i === 2 ? sp : v))];
    gl.uniformMatrix3fv(
      U.turn,
      false,
      [0, 1, 2].flatMap((c) => rows.map((r) => r[c]))
    );
    // Shrink a little when the long axis of the brain points up the screen.
    const s = (1.22 - 0.27 * Math.abs(sp * cy)) * Math.min(1, w / h);
    gl.uniform2f(U.scale, (s * h) / w, s);
    const t = (performance.now() - state.start) / 1000;
    const speed = 1.6 * Math.sqrt(state.info.lam[state.k] / state.info.lam[0]);
    gl.uniform1f(U.swing, state.waving ? Math.cos(Math.min(speed, 9) * t) : 1);
    gl.drawElements(gl.TRIANGLES, state.count, gl.UNSIGNED_SHORT, 0);
  }

  function choose(k) {
    state.k = k;
    const { modes, lam, vertices } = state.info;
    gl.bindBuffer(gl.ARRAY_BUFFER, state.values);
    gl.bufferData(gl.ARRAY_BUFFER, state.fields.subarray(k * vertices, (k + 1) * vertices), gl.STATIC_DRAW);
    $("mode-out").textContent = modes[k];
    $("lambda").textContent = lam[k].toExponential(2) + " per mm²";
    $("wave").textContent = ((2 * Math.PI) / Math.sqrt(lam[k]) / 10).toFixed(1) + " cm";
    $("weyl").textContent = ((51053 * lam[k]) / (4 * Math.PI)).toFixed(1);
    canvas.setAttribute("aria-label", `Left half of the human cortex, eigenmode ${modes[k]}. Drag or use the arrow keys to turn it.`);
    draw();
  }

  function loop() {
    cancelAnimationFrame(state.frame);
    draw();
    if (state.waving) state.frame = requestAnimationFrame(loop);
  }

  Promise.all([
    fetch(base + "cortex.json").then((r) => r.json()),
    fetch(base + "cortex.bin").then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))),
  ])
    .then(([info, bytes]) => {
      load(bytes, info);
      $("status").textContent = "";
      choose(state.k);
    })
    .catch(() => ($("status").textContent = "The brain surface did not load. Reload the page to try again."));

  $("mode").addEventListener("input", () => state.info && choose(Number($("mode").value) - 1));
  $("wave-button").addEventListener("click", () => {
    state.waving = !state.waving;
    state.start = performance.now();
    $("wave-button").textContent = state.waving ? "Stop" : "Let it vibrate";
    $("wave-button").setAttribute("aria-pressed", String(state.waving));
    loop();
  });
  if (calm) $("wave-button").title = "Starts an animation";
  root.querySelectorAll("[data-yaw]").forEach((b) =>
    b.addEventListener("click", () => {
      state.yaw = Number(b.dataset.yaw) * Math.PI;
      state.pitch = Number(b.dataset.pitch) * Math.PI;
      draw();
    })
  );
  let last = null;
  canvas.addEventListener("pointerdown", (ev) => {
    last = [ev.clientX, ev.clientY];
    canvas.setPointerCapture(ev.pointerId);
  });
  canvas.addEventListener("pointermove", (ev) => {
    if (!last) return;
    state.yaw -= (ev.clientX - last[0]) * 0.009;
    state.pitch = Math.max(-1.55, Math.min(1.55, state.pitch + (ev.clientY - last[1]) * 0.009));
    last = [ev.clientX, ev.clientY];
    if (!state.waving) draw();
  });
  canvas.addEventListener("lostpointercapture", () => (last = null));
  canvas.addEventListener("keydown", (ev) => {
    const step = { ArrowLeft: [0.12, 0], ArrowRight: [-0.12, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] }[ev.key];
    if (!step) return;
    ev.preventDefault();
    state.yaw += step[0];
    state.pitch = Math.max(-1.55, Math.min(1.55, state.pitch + step[1]));
    draw();
  });
  window.addEventListener("resize", draw);
})();
