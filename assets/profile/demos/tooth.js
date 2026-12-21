// Filtered back projection of a real X-ray scan of a tooth, live in the browser.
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

  const root = document.getElementById("tooth-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const modes = Array.from(root.querySelectorAll("[data-filter]"));
  const N = 256;
  const state = { views: 12, filter: true, d: null };

  function unpack(text) {
    const bytes = Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
    return new Int16Array(bytes.buffer);
  }

  // Convolve one view with the band-limited ramp filter: multiply its Fourier transform by |f|.
  function sharpen(row, w) {
    const out = new Float32Array(w);
    for (let i = 0; i < w; i++) {
      let s = 0.25 * row[i];
      for (let j = (i + 1) % 2; j < w; j += 2) s -= row[j] / (Math.PI * (i - j)) ** 2;
      out[i] = s;
    }
    return out;
  }

  const chosen = () => Array.from({ length: state.views }, (_, k) => Math.floor((k * state.d.angles) / state.views));

  function reconstruct() {
    const { width, centre, step } = state.d;
    const image = new Float32Array(N * N);
    const size = 300 / N;
    chosen().forEach((v) => {
      const row = state.filter ? state.sharp[v] : state.rows[v];
      const a = (v * step * Math.PI) / 180;
      const [c, s] = [size * Math.cos(a), size * Math.sin(a)];
      for (let j = 0, k = 0; j < N; j++) {
        let p = centre + (N / 2 - 0.5 - j) * s - (N / 2 - 0.5) * c;
        for (let i = 0; i < N; i++, k++, p += c) {
          const q = p | 0;
          if (q >= 0 && q < width - 1) image[k] += row[q] + (p - q) * (row[q + 1] - row[q]);
        }
      }
    });
    return image;
  }

  function paint(canvas, values, w, h, low, high, light) {
    const small = document.createElement("canvas");
    small.width = w;
    small.height = h;
    const g = small.getContext("2d");
    const px = g.createImageData(w, h);
    values.forEach((v, k) => {
      const t = Math.max(0, Math.min(1, (v - low) / (high - low))) * (light ? light(k) : 1);
      px.data.set([255 * Math.min(1, 1.06 * t), 255 * t, 255 * Math.min(1, 0.02 + 0.92 * t), 255], 4 * k);
    });
    g.putImageData(px, 0, 0);
    canvas.dataset.h = Math.round(canvas.clientWidth);
    const { ctx, w: W, h: H } = setup(canvas);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(small, 0, 0, W, H);
  }

  function draw() {
    if (!state.d) return;
    const image = reconstruct();
    const sorted = Float32Array.from(image).sort();
    const low = state.filter ? 0 : sorted[Math.floor(0.02 * sorted.length)];
    paint($("slice"), image, N, N, low, sorted[Math.floor(0.997 * sorted.length)]);
    const { width, angles } = state.d;
    const used = new Set(chosen());
    paint($("views"), state.flat, width, angles, 0, 1.75, (k) => (used.has(Math.floor(k / width)) ? 1 : 0.22));
    $("count-out").textContent = state.views;
    pick(modes, modes[state.filter ? 0 : 1]);
  }

  fetch(root.dataset.base + "tooth.json")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => {
      const raw = unpack(d.data);
      state.flat = Float32Array.from(raw, (v) => v / d.scale);
      state.rows = Array.from({ length: d.angles }, (_, v) => state.flat.subarray(v * d.width, (v + 1) * d.width));
      state.sharp = state.rows.map((row) => sharpen(row, d.width));
      state.d = d;
      $("status").textContent = "";
      draw();
    })
    .catch(() => ($("status").textContent = "The scan did not load. Reload the page to try again."));
  $("count").addEventListener("input", () => {
    state.views = Number($("count").value);
    draw();
  });
  modes.forEach((b) =>
    b.addEventListener("click", () => {
      state.filter = b.dataset.filter === "on";
      draw();
    })
  );
  onRedraw(draw);
})();
