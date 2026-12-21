// GW150914 from the public LIGO strain: raw data, whitened data, and a one-parameter Newtonian chirp.
(function () {
  const root = document.getElementById("chirp-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const views = Array.from(root.querySelectorAll("[data-view]"));
  const main = $("main");
  const fit = $("fit");
  const curve = $("curve");
  const base = root.dataset.base;
  const state = { view: "raw", lag: 0, mass: 24, data: null };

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

  // Draw one or more lines over a common time axis in seconds.
  function plot(canvas, series, { t0, t1, low, high, ticks, unit, labels }) {
    const { ctx, w, h } = setup(canvas);
    const c = colors();
    const P = { l: 12, r: 12, t: 26, b: 26 };
    const X = (t) => P.l + ((t - t0) / (t1 - t0)) * (w - P.l - P.r);
    const Y = (v) => h - P.b - ((v - low) / (high - low)) * (h - P.t - P.b);
    ctx.fillStyle = c.muted;
    ctx.textAlign = "center";
    ctx.lineWidth = 1;
    ticks.forEach((t) => {
      ctx.strokeStyle = c.line;
      ctx.beginPath();
      ctx.moveTo(X(t), P.t);
      ctx.lineTo(X(t), h - P.b);
      ctx.stroke();
      ctx.fillText(t === 0 ? "merger" : `${t} ${unit}`, Math.max(26, Math.min(X(t), w - 26)), h - 6);
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(P.l, 0, w - P.l - P.r, h - P.b + 2);
    ctx.clip();
    series.forEach(({ y, start, dt, color, width, dash }) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width || 1.6;
      ctx.setLineDash(dash || []);
      ctx.beginPath();
      y.forEach((v, i) => {
        const t = start + i * dt;
        if (t >= t0 - dt && t <= t1 + dt) ctx.lineTo(X(t), Y(v));
      });
      ctx.stroke();
    });
    ctx.restore();
    ctx.setLineDash([]);
    ctx.textAlign = "left";
    let x = P.l;
    labels.forEach(([text, color]) => {
      ctx.fillStyle = color;
      ctx.fillText(text, x, 13);
      x += ctx.measureText(text).width + 18;
    });
  }

  function correlation(a, b, lag) {
    const d = state.data;
    const first = Math.round((-120 - d.tw) * (d.fs / 1000));
    const last = Math.round((30 - d.tw) * (d.fs / 1000));
    let [n, sa, sb, saa, sbb, sab] = [0, 0, 0, 0, 0, 0];
    for (let i = first; i < last; i++) {
      const y = -b[i - lag];
      n++;
      sa += a[i];
      sb += y;
      saa += a[i] * a[i];
      sbb += y * y;
      sab += a[i] * y;
    }
    return (sab - (sa * sb) / n) / Math.sqrt((saa - (sa * sa) / n) * (sbb - (sb * sb) / n));
  }

  function drawMain() {
    const d = state.data;
    const c = colors();
    const lagMs = (1000 * state.lag) / d.fs;
    if (state.view === "raw") {
      const all = d.raw.H1.concat(d.raw.L1);
      plot(
        main,
        [
          { y: d.raw.H1, start: -1000, dt: 4000 / d.fs, color: c.accent, width: 1 },
          { y: d.raw.L1, start: -1000, dt: 4000 / d.fs, color: c.clay, width: 1 },
        ],
        {
          t0: -1000,
          t1: 1000,
          low: Math.min(...all),
          high: Math.max(...all),
          ticks: [-500, 0, 500],
          unit: "ms",
          labels: [
            ["Hanford", c.accent],
            ["Livingston", c.clay],
          ],
        }
      );
    } else
      plot(
        main,
        [
          { y: d.L1.map((v) => -v), start: d.tw + lagMs, dt: 1000 / d.fs, color: c.clay, width: 1.5 },
          { y: d.H1, start: d.tw, dt: 1000 / d.fs, color: c.accent, width: 1.7 },
        ],
        {
          t0: -200,
          t1: 60,
          low: -9.5,
          high: 9.5,
          ticks: [-150, -100, -50, 0, 50],
          unit: "ms",
          labels: [
            ["Hanford", c.accent],
            ["Livingston, flipped and moved", c.clay],
          ],
        }
      );
    $("lag-out").textContent = lagMs.toFixed(1);
    $("match").textContent = correlation(d.H1, d.L1, state.lag).toFixed(2);
    $("raw-note").hidden = state.view !== "raw";
    $("clean-note").hidden = state.view === "raw";
    $("lag-row").hidden = state.view === "raw";
    views.forEach((b) => {
      b.classList.toggle("is-on", b.dataset.view === state.view);
      b.setAttribute("aria-pressed", String(b.dataset.view === state.view));
    });
  }

  function drawFit() {
    const d = state.data;
    const c = colors();
    const k = d.grid.indexOf(state.mass);
    plot(
      fit,
      [
        { y: d.H1, start: d.tw, dt: 1000 / d.fs, color: c.accent, width: 1.3 },
        { y: d.fitH[k], start: 1000 * d.t0, dt: 4000 / d.fs, color: c.clay, width: 2.4 },
      ],
      {
        t0: -200,
        t1: 50,
        low: -9.5,
        high: 9.5,
        ticks: [-150, -100, -50, 0],
        unit: "ms",
        labels: [
          ["Hanford data", c.accent],
          ["Newtonian chirp", c.clay],
        ],
      }
    );
    const { ctx, w, h } = setup(curve);
    const P = { l: 34, r: 12, t: 24, b: 26 };
    const X = (m) => P.l + ((m - d.grid[0]) / (d.grid[d.grid.length - 1] - d.grid[0])) * (w - P.l - P.r);
    const Y = (s) => h - P.b - (s / 24) * (h - P.t - P.b);
    ctx.fillStyle = c.muted;
    [0, 10, 20].forEach((s) => {
      ctx.strokeStyle = s ? c.line : c.muted;
      ctx.beginPath();
      ctx.moveTo(P.l, Y(s));
      ctx.lineTo(w - P.r, Y(s));
      ctx.stroke();
      ctx.textAlign = "right";
      ctx.fillText(s, P.l - 6, Y(s) + 4);
    });
    ctx.textAlign = "center";
    [20, 30, 40, 50].forEach((m) => ctx.fillText(m + (m === 20 ? " suns" : ""), Math.max(X(m), P.l + 14), h - 6));
    ctx.textAlign = "left";
    ctx.fillText("Signal-to-noise ratio of the fit", P.l, 12);
    ctx.strokeStyle = c.clay;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    d.snr.forEach((s, i) => ctx.lineTo(X(d.grid[i]), Y(s)));
    ctx.stroke();
    ctx.fillStyle = c.clay;
    ctx.beginPath();
    ctx.arc(X(state.mass), Y(d.snr[k]), 5, 0, 2 * Math.PI);
    ctx.fill();
    $("mass-out").textContent = state.mass;
    $("snr").textContent = d.snr[k].toFixed(1);
    // Kepler: two equal masses whose waves have a frequency of 150 Hz at the peak.
    const total = 2 ** 1.2 * state.mass;
    const GM = 1.32712440018e20 * total;
    $("total").textContent = `${total.toFixed(0)} suns`;
    $("gap").textContent = `${(Math.cbrt(GM / (Math.PI * 150) ** 2) / 1000).toFixed(0)} km`;
    $("radii").textContent = `${((2 * GM) / 299792458 ** 2 / 1000).toFixed(0)} km`;
  }

  function draw() {
    if (!state.data) return;
    drawMain();
    drawFit();
  }

  fetch(base + "gw150914.json")
    .then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then((d) => {
      d.tw *= 1000;
      state.data = d;
      draw();
    })
    .catch(() => ($("status").textContent = "The LIGO data did not load. Reload the page to try again."));

  views.forEach((b) =>
    b.addEventListener("click", () => {
      state.view = b.dataset.view;
      draw();
    })
  );
  $("lag").addEventListener("input", () => {
    state.lag = Number($("lag").value);
    draw();
  });
  $("mass").addEventListener("input", () => {
    state.mass = Number($("mass").value);
    draw();
  });
  let sound = null;
  root.querySelectorAll("[data-rate]").forEach((b) =>
    b.addEventListener("click", () => {
      sound = sound || new Audio(base + "gw150914-hanford.wav");
      sound.preservesPitch = false;
      sound.playbackRate = Number(b.dataset.rate);
      sound.currentTime = 0;
      sound.play().catch(() => ($("status").textContent = "This browser would not play the sound."));
    })
  );
  window.addEventListener("resize", draw);
  document.fonts.ready.then(draw);
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();
