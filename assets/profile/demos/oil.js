// The probability density hidden in crude oil option prices.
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

  const root = document.getElementById("oil-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const state = { a: 0, level: 65, d: null };
  const [LOW, HIGH] = [45, 150];

  function Phi(x) {
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const p = 0.31938153 * t - 0.356563782 * t ** 2 + 1.781477937 * t ** 3 - 1.821255978 * t ** 4 + 1.330274429 * t ** 5;
    const tail = (Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI)) * p;
    return x >= 0 ? 1 - tail : tail;
  }
  const spread = () => state.d.vol * Math.sqrt(state.d.days / 365);
  const score = (x) => (Math.log(x / state.d.F) + spread() ** 2 / 2) / spread();
  const bell = (x) => Math.exp(-(score(x) ** 2) / 2) / (x * spread() * Math.sqrt(2 * Math.PI));

  function axis(ctx, X, w, h) {
    ctx.fillStyle = colors().muted;
    ctx.textAlign = "center";
    [50, 75, 100, 125, 150].forEach((k) => ctx.fillText("$" + k, Math.min(Math.max(X(k), 18), w - 18), h - 6));
  }

  function raw() {
    const { ctx, w, h } = setup($("raw"));
    const c = colors();
    const { K, raw: r } = state.d;
    const P = { l: 12, r: 12, t: 24, b: 26 };
    const X = (x) => P.l + ((x - LOW) / (HIGH - LOW)) * (w - P.l - P.r);
    const Y = (v) => h - P.b - ((v + 0.045) / 0.17) * (h - P.t - P.b);
    ctx.strokeStyle = c.muted;
    ctx.beginPath();
    ctx.moveTo(P.l, Y(0));
    ctx.lineTo(w - P.r, Y(0));
    ctx.stroke();
    r.forEach((v, i) => {
      const x = K[i + 1];
      if (x < LOW || x > HIGH) return;
      ctx.strokeStyle = v < 0 ? c.clay : c.accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(X(x), Y(0));
      ctx.lineTo(X(x), Y(v));
      ctx.stroke();
    });
    ctx.textAlign = "left";
    ctx.fillStyle = c.accent;
    ctx.fillText("Second differences of the prices", P.l, 12);
    ctx.fillStyle = c.clay;
    ctx.fillText("below zero", P.l + 196, 12);
    axis(ctx, X, w, h);
  }

  function density() {
    const { ctx, w, h } = setup($("density"));
    const c = colors();
    const { x0, h: step, fits } = state.d;
    const p = fits[state.a].p;
    const top = Math.max(0.047, Math.min(0.12, 1.08 * Math.max(...p)));
    const P = { l: 12, r: 12, t: 24, b: 26 };
    const X = (x) => P.l + ((x - LOW) / (HIGH - LOW)) * (w - P.l - P.r);
    const Y = (v) => h - P.b - (v / top) * (h - P.t - P.b);
    const below = state.level < state.d.F;
    ctx.save();
    ctx.beginPath();
    ctx.rect(P.l, P.t - 6, w - P.l - P.r, h);
    ctx.clip();
    ctx.fillStyle = c.accent;
    ctx.globalAlpha = 0.25;
    p.forEach((v, i) => {
      const x = x0 + i * step;
      if (below ? x < state.level : x > state.level) ctx.fillRect(X(x - step / 2), Y(v), X(step) - X(0) + 0.3, Y(0) - Y(v));
    });
    ctx.globalAlpha = 1;
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = c.muted;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = LOW; x <= HIGH; x += 0.5) ctx.lineTo(X(x), Y(bell(x)));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    p.forEach((v, i) => ctx.lineTo(X(x0 + i * step), Y(v)));
    ctx.stroke();
    ctx.strokeStyle = c.clay;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(X(state.level), P.t);
    ctx.lineTo(X(state.level), Y(0));
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = c.muted;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(P.l, Y(0));
    ctx.lineTo(w - P.r, Y(0));
    ctx.stroke();
    ctx.textAlign = "left";
    ctx.fillStyle = c.accent;
    ctx.fillText("— density in the option prices", P.l, 12);
    ctx.fillStyle = c.muted;
    ctx.fillText("- - Black’s bell curve", P.l + 190, 12);
    axis(ctx, X, w, h);
  }

  const percent = (v) => (100 * v < 1 ? (100 * v).toFixed(2) : (100 * v).toFixed(1)) + "%";
  function update() {
    if (!state.d) return;
    const { fits, x0, h, F } = state.d;
    const fit = fits[state.a];
    const below = state.level < F;
    let mass = 0;
    fit.p.forEach((v, i) => {
      const x = x0 + i * h;
      if (Math.abs(x - state.level) < 1e-9) mass += (v * h) / 2;
      else if (below ? x < state.level : x > state.level) mass += v * h;
    });
    const plain = below ? Phi(score(state.level)) : 1 - Phi(score(state.level));
    $("miss").textContent = (100 * fit.miss).toFixed(2) + " cents";
    $("a-out").textContent = fit.a.toFixed(1);
    $("level-out").textContent = "$" + state.level;
    $("side").textContent = below ? "below" : "above";
    $("market").textContent = percent(mass);
    $("plain").textContent = percent(plain);
    raw();
    density();
  }

  fetch(root.dataset.base + "oil.json")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => {
      state.d = d;
      $("status").textContent = "";
      state.a = Number($("a").value);
      update();
    })
    .catch(() => ($("status").textContent = "The option prices did not load. Reload the page to try again."));
  $("a").addEventListener("input", () => {
    state.a = Number($("a").value);
    update();
  });
  $("level").addEventListener("input", () => {
    state.level = Number($("level").value);
    update();
  });
  onRedraw(update);
})();
