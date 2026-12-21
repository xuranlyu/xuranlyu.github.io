// The black hole in M87: public Event Horizon Telescope measurements and their inverse Fourier transform.
(function () {
  const root = document.getElementById("hole-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const plane = $("plane");
  const dirty = $("dirty");
  const base = root.dataset.base;
  const UAS = Math.PI / 180 / 3600 / 1e6;
  const FIELD = 120; // microarcseconds across
  const NP = 72;
  const sites = Array.from(root.querySelectorAll("[data-site]"));
  const state = { on: new Set(sites.map((b) => b.dataset.site)), part: 1, data: null };

  function colors() {
    const cs = getComputedStyle(document.documentElement);
    const get = (name) => cs.getPropertyValue(name).trim();
    const dark = document.documentElement.dataset.theme === "dark";
    return {
      ink: get("--ink"),
      muted: get("--muted"),
      accent: get("--accent"),
      line: get("--line"),
      clay: dark ? "#eda888" : "#ac5734",
      font: getComputedStyle(document.body).fontFamily,
    };
  }

  function setup(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    canvas.style.height = w + "px";
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(w * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, w);
    ctx.font = "12px " + colors().font;
    return { ctx, w };
  }

  // Black, red, orange, white.
  function heat(t) {
    const s = Math.max(0, Math.min(1, t));
    return [Math.min(255, 510 * s), Math.max(0, Math.min(255, 510 * s - 128)), Math.max(0, 510 * s - 255)];
  }

  const used = () => state.data.vis.filter((r) => r[0] <= state.part && state.on.has(state.data.site[r[1]]) && state.on.has(state.data.site[r[2]]));

  function drawPlane(rows) {
    const { ctx, w } = setup(plane);
    const c = colors();
    const R = 9.2;
    const X = (u) => w / 2 - (u / R) * (w / 2 - 8);
    const Y = (v) => w / 2 - (v / R) * (w / 2 - 8);
    ctx.strokeStyle = c.line;
    ctx.lineWidth = 1;
    [2, 4, 6, 8].forEach((r) => {
      ctx.beginPath();
      ctx.arc(w / 2, w / 2, (r / R) * (w / 2 - 8), 0, 2 * Math.PI);
      ctx.stroke();
    });
    const dot = Math.max(1.8, w / 150);
    const mark = (r, color, alpha) => {
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      [1, -1].forEach((s) => {
        ctx.beginPath();
        ctx.arc(X(s * r[3]), Y(s * r[4]), dot, 0, 2 * Math.PI);
        ctx.fill();
      });
    };
    state.data.vis.forEach((r) => mark(r, c.muted, 0.16));
    rows.forEach((r) => mark(r, c.accent, 0.95));
    ctx.globalAlpha = 1;
  }

  function drawDirty(rows) {
    const { ctx, w } = setup(dirty);
    const I = new Float64Array(NP * NP);
    const step = FIELD / NP;
    const at = (i) => (NP / 2 - 0.5 - i) * step * UAS * 1e9;
    // Separable phases keep this quick: exp(-2 pi i (u l + v m)) = a(l) b(m).
    rows.forEach(([, , , u, v, re, im]) => {
      const cl = new Float64Array(NP);
      const sl = new Float64Array(NP);
      const cm = new Float64Array(NP);
      const sm = new Float64Array(NP);
      for (let i = 0; i < NP; i++) {
        const p = -2 * Math.PI * u * at(i);
        const q = -2 * Math.PI * v * at(i);
        [cl[i], sl[i], cm[i], sm[i]] = [Math.cos(p), Math.sin(p), Math.cos(q), Math.sin(q)];
      }
      for (let j = 0, k = 0; j < NP; j++) {
        const a = re * cm[j] - im * sm[j];
        const b = re * sm[j] + im * cm[j];
        for (let i = 0; i < NP; i++, k++) I[k] += a * cl[i] - b * sl[i];
      }
    });
    let top = 1e-12;
    I.forEach((v) => (top = Math.max(top, v)));
    const small = document.createElement("canvas");
    small.width = small.height = NP;
    const g = small.getContext("2d");
    const pixels = g.createImageData(NP, NP);
    I.forEach((v, k) => {
      const [r, gg, b] = rows.length ? heat(v / top) : [0, 0, 0];
      pixels.data.set([r, gg, b, 255], 4 * k);
    });
    g.putImageData(pixels, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(small, 0, 0, w, w);
  }

  function draw() {
    if (!state.data) return;
    const rows = used();
    drawPlane(rows);
    drawDirty(rows);
    const far = rows.reduce((m, r) => Math.max(m, Math.hypot(r[3], r[4])), 0);
    $("count").textContent = `${rows.length} of ${state.data.vis.length}`;
    $("detail").textContent = far ? `${(1 / (far * 1e9) / UAS).toFixed(0)} microarcseconds` : "–";
    $("time-out").textContent = (state.part * state.data.hours).toFixed(1);
  }

  fetch(base + "m87.json")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => {
      state.data = d;
      $("status").textContent = "";
      draw();
    })
    .catch(() => ($("status").textContent = "The telescope data did not load. Reload the page to try again."));

  sites.forEach((b) =>
    b.addEventListener("click", () => {
      const key = b.dataset.site;
      if (state.on.has(key)) state.on.delete(key);
      else state.on.add(key);
      b.classList.toggle("is-on", state.on.has(key));
      b.setAttribute("aria-pressed", String(state.on.has(key)));
      draw();
    })
  );
  $("time").addEventListener("input", () => {
    state.part = Number($("time").value) / 100;
    draw();
  });
  window.addEventListener("resize", draw);
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();
