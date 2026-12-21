// Planets hidden in the velocity of the star HD 164922.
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

  const root = document.getElementById("star-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const steps = Array.from(root.querySelectorAll("[data-stage]"));
  const state = { stage: 0, P: 300, d: null, Q: [] };
  const [LOW, HIGH] = [2, 6000];

  // Everything fitted so far (one offset per telescope and the waves already removed), as an orthonormal set.
  function known(stage) {
    const { t, e, tel, stages } = state.d;
    const columns = [0, 1, 2].map((k) => tel.map((v) => (v === k ? 1 : 0)));
    stages.slice(0, stage).forEach(({ P }, n) => {
      for (let h = 1; h <= (n === 0 ? 2 : 1); h++) [Math.cos, Math.sin].forEach((g) => columns.push(t.map((ti) => g((2 * Math.PI * h * ti) / P))));
    });
    const Q = [];
    columns.forEach((column) => {
      const v = column.map((x, i) => x / e[i]);
      for (let pass = 0; pass < 2; pass++) Q.forEach((q) => remove(v, q));
      const size = Math.sqrt(dot(v, v));
      Q.push(v.map((x) => x / size));
    });
    return Q;
  }
  const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
  function remove(v, q) {
    const c = dot(v, q);
    for (let i = 0; i < v.length; i++) v[i] -= c * q[i];
  }

  // Project the velocities onto a cosine and a sine of period P, fitted together with what is already known.
  function wave(P) {
    const { t, e, stages } = state.d;
    const Q = (state.Q[state.stage] ||= known(state.stage));
    const y = stages[state.stage].y.map((v, i) => v / e[i]);
    const [C, S] = [Math.cos, Math.sin].map((g) => t.map((ti, i) => g((2 * Math.PI * ti) / P) / e[i]));
    const [c, s] = [C.slice(), S.slice()];
    Q.forEach((q) => [c, s, y].forEach((v) => remove(v, q)));
    const [cc, ss, cs, yc, ys] = [dot(c, c), dot(s, s), dot(c, s), dot(y, c), dot(y, s)];
    const det = cc * ss - cs * cs;
    const x1 = (yc * ss - ys * cs) / det;
    const x2 = (ys * cc - yc * cs) / det;
    // The dots: the velocities with the refitted known part taken off.
    const dots = y.map((v, i) => (v + x1 * (C[i] - c[i]) + x2 * (S[i] - s[i])) * e[i]);
    return { x1, x2, dots, K: Math.hypot(x1, x2), gain: x1 * yc + x2 * ys };
  }

  function spectrum() {
    const { ctx, w, h } = setup($("spectrum"));
    const c = colors();
    const s = state.d.stages[state.stage];
    const top = 1.12 * Math.max(s.power, s.ceil);
    const P = { l: 12, r: 12, t: 24, b: 26 };
    const X = (p) => P.l + (Math.log(p / LOW) / Math.log(HIGH / LOW)) * (w - P.l - P.r);
    const Y = (v) => h - P.b - (v / top) * (h - P.t - P.b);
    ctx.fillStyle = c.muted;
    ctx.textAlign = "center";
    [3, 10, 30, 100, 365, 1000, 3000].forEach((p) => {
      ctx.strokeStyle = c.line;
      ctx.beginPath();
      ctx.moveTo(X(p), P.t);
      ctx.lineTo(X(p), Y(0));
      ctx.stroke();
      ctx.fillText(p === 365 ? "1 year" : p === 3 ? "3 days" : p, Math.max(28, X(p)), h - 6);
    });
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    s.spec.forEach((v, i) => v !== null && ctx.lineTo(X(LOW * (HIGH / LOW) ** ((i + 0.5) / s.spec.length)), Y(v)));
    ctx.stroke();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = c.ink;
    ctx.beginPath();
    ctx.moveTo(P.l, Y(s.ceil));
    ctx.lineTo(w - P.r, Y(s.ceil));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = c.clay;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(X(state.P), P.t);
    ctx.lineTo(X(state.P), Y(0));
    ctx.stroke();
    ctx.textAlign = "left";
    ctx.fillStyle = c.accent;
    ctx.fillText("— how well a wave of each period fits", P.l, 12);
    if (w > 520) {
      ctx.fillStyle = c.ink;
      ctx.fillText("- - reached by chance once in 100 shuffles", P.l + 230, 12);
    }
  }

  function folded(m) {
    const { ctx, w, h } = setup($("fold"));
    const c = colors();
    const { t, e } = state.d;
    const y = m.dots;
    const span = state.stage === 0 ? 17 : 9;
    const P = { l: 40, r: 12, t: 24, b: 26 };
    const X = (q) => P.l + q * (w - P.l - P.r);
    const Y = (v) => (P.t + h - P.b) / 2 - (v / span) * ((h - P.t - P.b) / 2);
    ctx.fillStyle = c.muted;
    ctx.textAlign = "right";
    (span > 10 ? [-10, 0, 10] : [-5, 0, 5]).forEach((v) => {
      ctx.strokeStyle = v ? c.line : c.muted;
      ctx.beginPath();
      ctx.moveTo(P.l, Y(v));
      ctx.lineTo(w - P.r, Y(v));
      ctx.stroke();
      ctx.fillText(v, P.l - 6, Y(v) + 4);
    });
    const bins = Array.from({ length: 14 }, () => [0, 0]);
    ctx.fillStyle = c.accent;
    ctx.globalAlpha = 0.34;
    ctx.save();
    ctx.beginPath();
    ctx.rect(P.l, P.t - 4, w - P.l - P.r, h - P.t - P.b + 8);
    ctx.clip();
    t.forEach((ti, i) => {
      const q = (((ti / state.P) % 1) + 1) % 1;
      const b = bins[Math.floor(q * bins.length)];
      b[0] += 1 / e[i] ** 2;
      b[1] += y[i] / e[i] ** 2;
      ctx.beginPath();
      ctx.arc(X(q), Y(y[i]), 2.2, 0, 2 * Math.PI);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.strokeStyle = c.clay;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let k = 0; k <= 120; k++) ctx.lineTo(X(k / 120), Y(m.x1 * Math.cos((Math.PI * k) / 60) + m.x2 * Math.sin((Math.PI * k) / 60)));
    ctx.stroke();
    ctx.restore();
    ctx.globalAlpha = 1;
    bins.forEach(([a, b], k) => {
      if (!a) return;
      ctx.fillStyle = c.ink;
      ctx.beginPath();
      ctx.arc(X((k + 0.5) / bins.length), Y(b / a), 4.5, 0, 2 * Math.PI);
      ctx.fill();
    });
    ctx.fillStyle = c.muted;
    ctx.textAlign = "left";
    ctx.fillText("Speed of the star, metres per second", P.l, 12);
    ctx.textAlign = "center";
    ctx.fillText("start of the period", X(0) + 52, h - 6);
    ctx.fillText("end", X(1) - 12, h - 6);
  }

  function update() {
    if (!state.d) return;
    const s = state.d.stages[state.stage];
    const m = wave(state.P);
    $("period").value = Math.log(state.P);
    $("period-out").textContent = state.P < 100 ? state.P.toFixed(2) : state.P.toFixed(0);
    $("speed").textContent = m.K.toFixed(2) + " m/s";
    $("mass").textContent = ((m.K / 0.08945) * Math.cbrt(state.P / 365.25) * 0.87 ** (2 / 3)).toFixed(1) + " Earths";
    $("gain").textContent = m.gain.toFixed(0);
    $("ceiling").textContent = s.ceil.toFixed(0);
    pick(steps, steps[state.stage]);
    spectrum();
    folded(m);
  }

  fetch(root.dataset.base + "star.json")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => {
      state.d = d;
      $("status").textContent = "";
      update();
    })
    .catch(() => ($("status").textContent = "The star data did not load. Reload the page to try again."));
  $("period").addEventListener("input", () => {
    state.P = Math.exp(Number($("period").value));
    update();
  });
  $("loudest").addEventListener("click", () => {
    state.P = state.d.stages[state.stage].P;
    update();
  });
  steps.forEach((b, k) =>
    b.addEventListener("click", () => {
      state.stage = k;
      state.P = state.d.stages[k].P;
      update();
    })
  );
  onRedraw(update);
})();
