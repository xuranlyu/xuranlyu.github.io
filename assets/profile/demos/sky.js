// The oldest light in the universe, as a sum of spherical harmonics. WMAP seven-year data.
(function () {
  function colors() {
    const cs = getComputedStyle(document.documentElement);
    const get = (name) => cs.getPropertyValue(name).trim();
    const dark = document.documentElement.dataset.theme === "dark";
    return {
      dark,
      ink: get("--ink"),
      muted: get("--muted"),
      accent: get("--accent"),
      line: get("--line"),
      page: get("--page"),
      panel: get("--panel"),
      clay: dark ? "#eda888" : "#ac5734",
      font: getComputedStyle(document.body).fontFamily,
    };
  }

  function setup(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = Number(canvas.dataset.h || (canvas.dataset.h = canvas.getAttribute("height")));
    canvas.style.height = h + "px";
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.font = "12px " + colors().font;
    return { ctx, w, h };
  }

  function pick(buttons, active) {
    buttons.forEach((b) => {
      b.classList.toggle("is-on", b === active);
      b.setAttribute("aria-pressed", String(b === active));
    });
  }

  function onRedraw(draw) {
    window.addEventListener("resize", draw);
    document.fonts.ready.then(draw);
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  const root = document.getElementById("sky-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const canvas = $("globe");
  const views = Array.from(root.querySelectorAll("[data-view]"));
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: false });
  const [NX, NY] = [256, 128];
  const state = { view: "waves", L: 8, yaw: 0.6, pitch: 0.35, d: null };

  // Normalised Legendre functions, so that Y_lm = P[l][m](theta) exp(i m phi).
  function legendre(L, theta) {
    const [c, s] = [Math.cos(theta), Math.sin(theta)];
    const P = Array.from({ length: L + 1 }, () => new Float64Array(L + 1));
    P[0][0] = Math.sqrt(1 / (4 * Math.PI));
    for (let m = 1; m <= L; m++) P[m][m] = -Math.sqrt((2 * m + 1) / (2 * m)) * s * P[m - 1][m - 1];
    for (let m = 0; m < L; m++) P[m + 1][m] = Math.sqrt(2 * m + 3) * c * P[m][m];
    for (let m = 0; m <= L; m++)
      for (let l = m + 2; l <= L; l++) {
        const a = Math.sqrt((4 * l * l - 1) / (l * l - m * m));
        const b = Math.sqrt(((l - 1) ** 2 - m * m) / (4 * (l - 1) ** 2 - 1));
        P[l][m] = a * (c * P[l - 1][m] - b * P[l - 2][m]);
      }
    return P;
  }

  // Sum the harmonics up to degree L on the texture grid.
  function rebuild(L) {
    const { alm } = state.d;
    const map = new Float32Array(NX * NY);
    for (let j = 0; j < NY; j++) {
      const P = state.P[j];
      for (let m = 0; m <= L; m++) {
        let [re, im] = [0, 0];
        for (let l = m; l <= L; l++) {
          re += alm[l][m][0] * P[l][m];
          im += alm[l][m][1] * P[l][m];
        }
        const two = m ? 2 : 1;
        for (let i = 0; i < NX; i++) {
          const k = (m * i) % NX;
          map[j * NX + i] += two * (re * state.cos[k] - im * state.sin[k]);
        }
      }
    }
    return map;
  }

  function shade(v) {
    const s = Math.min(1, Math.abs(v)) ** 0.85;
    const [a, b] = [[243, 238, 228], v > 0 ? [178, 62, 24] : [24, 84, 160]];
    return a.map((x, i) => x + (b[i] - x) * s);
  }

  function texture() {
    const { d, view } = state;
    const px = new Uint8Array(4 * NX * NY);
    const map = view === "waves" ? rebuild(state.L) : null;
    for (let k = 0; k < NX * NY; k++) {
      const value = map ? map[k] : 2 * d.raw[k];
      const rgb = view === "covered" && !d.mask[k] ? [128, 124, 118] : shade(value / 160);
      px.set([...rgb, 255], 4 * k);
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, NX, NY, 0, gl.RGBA, gl.UNSIGNED_BYTE, px);
  }

  function globe() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const [w, h] = [Math.round(canvas.clientWidth * dpr), Math.round(canvas.clientHeight * dpr)];
    if (canvas.width !== w || canvas.height !== h) [canvas.width, canvas.height] = [w, h];
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(state.U.half, w / Math.min(w, h), h / Math.min(w, h));
    gl.uniform2f(state.U.turn, state.yaw, state.pitch);
    gl.uniform1f(state.U.pixel, 2 / Math.min(w, h));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function power() {
    const { ctx, w, h } = setup($("power"));
    const c = colors();
    const D = state.d.power;
    const L = state.d.L;
    const P = { l: 44, r: 10, t: 24, b: 26 };
    const X = (l) => P.l + ((l - 1) / L) * (w - P.l - P.r);
    const Y = (v) => h - P.b - (Math.max(0, v) / 2400) * (h - P.t - P.b);
    ctx.fillStyle = c.muted;
    [0, 1000, 2000].forEach((v) => {
      ctx.strokeStyle = v ? c.line : c.muted;
      ctx.beginPath();
      ctx.moveTo(P.l, Y(v));
      ctx.lineTo(w - P.r, Y(v));
      ctx.stroke();
      ctx.textAlign = "right";
      ctx.fillText(v, P.l - 6, Y(v) + 4);
    });
    ctx.textAlign = "center";
    [2, 10, 20, 30, 40].forEach((l) => ctx.fillText((l === 2 ? "ℓ = " : "") + l, X(l + 0.5), h - 6));
    ctx.textAlign = "left";
    ctx.fillText("Strength at each degree ℓ, in µK²", P.l, 12);
    for (let l = 2; l <= L; l++) {
      const on = state.view === "waves" && l <= state.L;
      ctx.fillStyle = on ? c.clay : c.muted;
      ctx.globalAlpha = on ? 0.9 : 0.35;
      ctx.fillRect(X(l) + 0.8, Y(Math.min(D[l], 2350)), (w - P.l - P.r) / L - 1.6, Y(0) - Y(Math.min(D[l], 2350)));
    }
    ctx.globalAlpha = 1;
  }

  function update() {
    if (!state.d) return;
    if (gl) {
      texture();
      globe();
    }
    power();
    $("L-out").textContent = state.L;
    $("patch").textContent = state.L ? (180 / state.L).toFixed(state.L > 18 ? 1 : 0) + "°" : "whole sky";
    $("numbers").textContent = ((state.L + 1) ** 2).toLocaleString("en-US");
    $("eigen").textContent = (state.L * (state.L + 1)).toLocaleString("en-US");
    $("L").disabled = state.view !== "waves";
    pick(views, root.querySelector(`[data-view="${state.view}"]`));
  }

  if (gl) {
    const program = gl.createProgram();
    [
      [
        gl.VERTEX_SHADER,
        "attribute vec2 p; uniform vec2 half_; varying vec2 q; void main() { q = p * half_ * 1.04; gl_Position = vec4(p, 0.0, 1.0); }",
      ],
      [
        gl.FRAGMENT_SHADER,
        `precision highp float; varying vec2 q; uniform vec2 turn; uniform float pixel; uniform sampler2D map;
        void main() {
          float r = length(q); if (r > 1.0) discard;
          vec3 v = vec3(q, sqrt(1.0 - r * r));
          float a = cos(turn.y), b = sin(turn.y);
          vec3 u = vec3(v.x, a * v.y + b * v.z, a * v.z - b * v.y);
          float lon = atan(u.x, u.z) + turn.x, lat = acos(clamp(u.y, -1.0, 1.0));
          vec3 col = texture2D(map, vec2(lon / 6.2831853, lat / 3.1415927), -10.0).rgb;
          float edge = clamp((1.0 - r) / (2.0 * pixel), 0.0, 1.0);
          gl_FragColor = vec4(col * (0.62 + 0.38 * v.z), edge);
        }`,
      ],
    ].forEach(([type, text]) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, text);
      gl.compileShader(s);
      gl.attachShader(program, s);
    });
    gl.linkProgram(program);
    gl.useProgram(program);
    state.U = {
      half: gl.getUniformLocation(program, "half_"),
      turn: gl.getUniformLocation(program, "turn"),
      pixel: gl.getUniformLocation(program, "pixel"),
    };
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, "p");
    const at = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  }

  fetch(root.dataset.base + "sky.json")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => {
      d.raw = new Int8Array(Uint8Array.from(atob(d.raw), (c) => c.charCodeAt(0)).buffer);
      d.mask = Uint8Array.from(atob(d.mask), (c) => c.charCodeAt(0));
      state.d = d;
      state.P = Array.from({ length: NY }, (_, j) => legendre(d.L, ((j + 0.5) * Math.PI) / NY));
      // The texture samples sit at phi = 2 pi (i + 1/2) / NX; the half step is absorbed in the coefficients.
      d.alm = d.alm.map((row) =>
        row.map(([re, im], m) => {
          const t = (m * Math.PI) / NX;
          return [re * Math.cos(t) - im * Math.sin(t), re * Math.sin(t) + im * Math.cos(t)];
        })
      );
      state.cos = Float64Array.from({ length: NX }, (_, i) => Math.cos((2 * Math.PI * i) / NX));
      state.sin = Float64Array.from({ length: NX }, (_, i) => Math.sin((2 * Math.PI * i) / NX));
      $("status").textContent = gl ? "" : "This browser cannot draw the globe.";
      root.rebuild = rebuild;
      update();
    })
    .catch(() => ($("status").textContent = "The sky map did not load. Reload the page to try again."));

  $("L").addEventListener("input", () => {
    state.L = Number($("L").value);
    update();
  });
  views.forEach((b) =>
    b.addEventListener("click", () => {
      state.view = b.dataset.view;
      update();
    })
  );
  let last = null;
  const turn = (a, b) => {
    state.yaw -= a;
    state.pitch = Math.max(-1.5, Math.min(1.5, state.pitch + b));
    if (gl && state.d) globe();
  };
  canvas.addEventListener("pointerdown", (ev) => {
    last = [ev.clientX, ev.clientY];
    canvas.setPointerCapture(ev.pointerId);
  });
  canvas.addEventListener("pointermove", (ev) => {
    if (!last) return;
    turn((ev.clientX - last[0]) * 0.006, (ev.clientY - last[1]) * 0.006);
    last = [ev.clientX, ev.clientY];
  });
  canvas.addEventListener("lostpointercapture", () => (last = null));
  canvas.addEventListener("keydown", (ev) => {
    const step = { ArrowLeft: [0.12, 0], ArrowRight: [-0.12, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] }[ev.key];
    if (!step) return;
    ev.preventDefault();
    turn(...step);
  });
  onRedraw(update);
})();
