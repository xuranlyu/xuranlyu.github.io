// Rebuilds the tide of June 1944 from forty waves.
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

  const root = document.getElementById("tide-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const state = { d: null, n: 1, hour: 4, gap: 60, moon: false, playing: 0 };
  // Hours are counted from midnight, Greenwich time, at the start of 6 June 1944. The Allies' clocks were two hours ahead.
  const [FROM, TO, CLOCK] = [-36, 48, 2];
  const LANDING = 5 + 25 / 60;
  const full = matchMedia("(prefers-reduced-motion: reduce)");

  const angle = (k, hour) => 2 * Math.PI * ((state.d.w[k] * hour) / 24 + state.d.p[k]);
  function level(hour, n = state.d.a.length) {
    let y = state.d.mean;
    for (let k = 0; k < n; k++) y += state.d.a[k] * Math.cos(angle(k, hour));
    return y;
  }
  const clock = (hour) => {
    const m = Math.round((((hour + CLOCK) % 24) + 24) * 60) % 1440;
    return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  };
  const day = (hour) => 6 + Math.floor((hour + CLOCK) / 24 + 1e-9);
  const june = (d) => state.d.days[30 + d];

  function sea() {
    const canvas = $("sea");
    const narrow = canvas.clientWidth < 640;
    canvas.dataset.h = narrow ? 520 : 330;
    const { ctx, w, h } = setup(canvas);
    const c = colors();
    const top = narrow ? 236 : 0;
    const left = narrow ? 34 : Math.min(320, w * 0.36);
    const P = { l: left, r: 10, t: top + 28, b: 28 };
    const metre = (h - P.t - P.b) / 9.6;
    const X = (hour) => P.l + ((hour - FROM) / (TO - FROM)) * (w - P.l - P.r);
    const Y = (m) => h - P.b - m * metre;

    // Night, twilight and the moon.
    for (let d = 4; d <= 8; d++) {
      const [now, next] = [june(d), june(d + 1)];
      const t = (d - 6) * 24;
      const rect = (a, b, alpha) => {
        const [p, q] = [Math.max(P.l, X(a)), Math.min(w - P.r, X(b))];
        if (q <= p) return;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = c.dark ? "#000" : "#45566a";
        ctx.fillRect(p, P.t, q - p, h - P.t - P.b);
        ctx.globalAlpha = 1;
      };
      rect(t + now[3], t + 24 + next[2], c.dark ? 0.25 : 0.1);
      rect(t + now[4], t + 24 + next[1], c.dark ? 0.3 : 0.14);
      if (d < 8 && X(t + 23.5) < w - 20) moonDisc(ctx, X(t + 23.5), P.t - 13, 6, next[5], c);
    }
    ctx.strokeStyle = c.line;
    ctx.fillStyle = c.muted;
    ctx.lineWidth = 1;
    ctx.textAlign = "right";
    [0, 2, 4, 6, 8].forEach((m) => {
      ctx.beginPath();
      ctx.moveTo(P.l, Y(m));
      ctx.lineTo(w - P.r, Y(m));
      ctx.stroke();
      if (narrow) ctx.fillText(m + " m", P.l - 5, Y(m) + 4);
      else ctx.fillText(m + " m", P.l - 6, Y(m) - 4);
    });
    ctx.textAlign = "center";
    for (let d = 5; d <= 7; d++) ctx.fillText(`${d} June`, X((d - 6) * 24 - CLOCK + 12), h - 9);

    const curve = (n) => {
      ctx.beginPath();
      for (let x = P.l; x <= w - P.r; x += 1.5) ctx.lineTo(x, Y(level(FROM + ((x - P.l) / (w - P.l - P.r)) * (TO - FROM), n)));
      ctx.stroke();
    };
    ctx.strokeStyle = c.muted;
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1.2;
    curve(undefined);
    ctx.setLineDash([]);
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 2.4;
    curve(state.n);

    // The landing at Sword beach.
    ctx.strokeStyle = c.clay;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(X(LANDING), P.t);
    ctx.lineTo(X(LANDING), h - P.b);
    ctx.stroke();
    ctx.fillStyle = c.clay;
    ctx.textAlign = "left";
    ctx.fillText("07:25", X(LANDING) + 5, P.t + 12);

    // The wheels, each carried by the one before it. The height of the last pin is the height of the sea.
    const scale = narrow ? 24 : metre;
    let [x, y] = narrow ? [w / 2, 118] : [(left - 34) / 2, Y(state.d.mean)];
    ctx.lineWidth = 1;
    for (let k = 0; k < state.n; k++) {
      const r = state.d.a[k] * scale;
      const f = angle(k, state.hour);
      ctx.strokeStyle = c.line;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 7);
      ctx.stroke();
      const [x2, y2] = [x + r * Math.sin(f), y - r * Math.cos(f)];
      ctx.strokeStyle = k === 0 ? c.ink : k === 1 ? c.clay : c.muted;
      ctx.lineWidth = k < 2 ? 2.2 : 1.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.lineWidth = 1;
      [x, y] = [x2, y2];
    }
    const here = [X(state.hour), Y(level(state.hour, state.n))];
    ctx.strokeStyle = c.accent;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    if (!narrow) {
      ctx.moveTo(x, y);
      ctx.lineTo(...here);
    } else {
      ctx.moveTo(here[0], P.t);
      ctx.lineTo(...here);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = c.accent;
    [[x, y], here].forEach((p) => {
      ctx.beginPath();
      ctx.arc(...p, 5, 0, 7);
      ctx.fill();
    });
  }

  function moonDisc(ctx, x, y, r, lit, c) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fillStyle = c.dark ? "#f3e6bd" : "#e9c963";
    ctx.globalAlpha = Math.max(0.06, (lit / 100) ** 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = c.muted;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  const good = (d) => Math.abs(d[7] - d[2]) * 60 <= state.gap && (!state.moon || d[5] >= 90);

  function mornings() {
    const { ctx, w, h } = setup($("mornings"));
    const c = colors();
    const P = { l: 46, r: 10, t: 34, b: 26 };
    const { days } = state.d;
    const X = (i) => P.l + ((i + 0.5) / days.length) * (w - P.l - P.r);
    const Y = (v) => P.t + ((v + 4) / 8) * (h - P.t - P.b);
    ctx.fillStyle = c.accent;
    ctx.globalAlpha = 0.13;
    ctx.fillRect(P.l, Y(-state.gap / 60), w - P.l - P.r, Y(state.gap / 60) - Y(-state.gap / 60));
    ctx.globalAlpha = 1;
    ctx.fillStyle = c.muted;
    ctx.strokeStyle = c.line;
    ctx.textAlign = "right";
    [-3, 0, 3].forEach((v) => {
      ctx.beginPath();
      ctx.moveTo(P.l, Y(v));
      ctx.lineTo(w - P.r, Y(v));
      ctx.stroke();
      ctx.fillText(v ? `${v > 0 ? "+" : "−"}3 h` : "sunrise", P.l - 5, Y(v) + 4);
    });
    ctx.textAlign = "left";
    [
      [0, "May"],
      [31, "June"],
      [61, "July 1944"],
    ].forEach(([i, name]) => {
      ctx.beginPath();
      ctx.moveTo(X(i - 0.5), P.t);
      ctx.lineTo(X(i - 0.5), h - 6);
      ctx.stroke();
      ctx.fillText(name, X(i) + 3, h - 8);
    });
    days.forEach((d, i) => {
      if (w > 620 || i % 3 === 0) moonDisc(ctx, X(i), 14, w > 620 ? 3.7 : 3.2, d[5], c);
      const v = d[7] - d[2];
      if (Math.abs(v) > 4) return;
      const yes = good(d);
      ctx.beginPath();
      ctx.arc(X(i), Y(v), yes ? 5 : 2.3, 0, 7);
      ctx.fillStyle = yes ? c.clay : c.muted;
      ctx.globalAlpha = yes ? 1 : 0.65;
      ctx.fill();
      ctx.globalAlpha = 1;
    });
    // Write the good days as runs: 5–7 June.
    const runs = [];
    days.forEach((d, i) => {
      if (!good(d)) return;
      const last = runs[runs.length - 1];
      if (last && last[1] === i - 1 && days[last[0]][0].slice(5, 7) === d[0].slice(5, 7)) last[1] = i;
      else runs.push([i, i]);
    });
    const names = { "05": "May", "06": "June", "07": "July" };
    const num = (i) => Number(days[i][0].slice(8));
    $("dates").textContent =
      runs.map(([a, b]) => `${num(a)}${b > a ? (b > a + 1 ? "–" : " and ") + num(b) : ""} ${names[days[a][0].slice(5, 7)]}`).join(", ") || "none";
  }

  function redraw() {
    if (!state.d) return;
    sea();
    mornings();
    $("n-out").textContent = state.n;
    $("gap-out").textContent = state.gap + " min";
    $("hour-out").textContent = `${day(state.hour)} June, ${clock(state.hour)}`;
    $("level").textContent = level(state.hour, state.n).toFixed(1) + " m";
    const rate = (level(state.hour + 0.1, state.n) - level(state.hour - 0.1, state.n)) / 0.2;
    $("rate").textContent = Math.abs(rate) < 0.05 ? "still" : `${rate > 0 ? "rising" : "falling"} ${Math.abs(rate).toFixed(1)} m an hour`;
    let sum = 0;
    for (let x = FROM; x < TO; x += 0.25) sum += (level(x, state.n) - level(x)) ** 2;
    const off = Math.sqrt(sum / ((TO - FROM) * 4));
    $("off").textContent =
      state.n === state.d.a.length ? "nothing" : off < 0.095 ? Math.max(1, Math.round(off * 100)) + " cm" : off.toFixed(1) + " m";
  }

  function stop() {
    cancelAnimationFrame(state.playing);
    state.playing = 0;
    $("play").textContent = "Turn the wheels";
  }
  $("play").addEventListener("click", () => {
    if (state.playing || !state.d) return stop();
    $("play").textContent = "Stop";
    let last = performance.now();
    const step = (time) => {
      state.hour += ((time - last) / 1000) * (full.matches ? 1 : 4);
      last = time;
      if (state.hour > TO) state.hour = FROM;
      $("hour").value = state.hour;
      redraw();
      state.playing = requestAnimationFrame(step);
    };
    state.playing = requestAnimationFrame(step);
  });
  ["n", "hour", "gap"].forEach((name) =>
    $(name).addEventListener("input", () => {
      if (name === "hour" && state.playing) stop();
      state[name] = Number($(name).value);
      redraw();
    })
  );
  $("moon").addEventListener("click", () => {
    state.moon = !state.moon;
    $("moon").classList.toggle("is-on", state.moon);
    $("moon").setAttribute("aria-pressed", String(state.moon));
    redraw();
  });
  $("sea").addEventListener("pointerdown", (e) => {
    const box = $("sea").getBoundingClientRect();
    const narrow = box.width < 640;
    const left = narrow ? 34 : Math.min(320, box.width * 0.36);
    const x = (e.clientX - box.left - left) / (box.width - left - 10);
    if (!state.d || x < 0 || x > 1) return;
    if (state.playing) stop();
    state.hour = FROM + x * (TO - FROM);
    $("hour").value = state.hour;
    redraw();
  });

  fetch(root.dataset.base + "tide.json")
    .then((r) => r.json())
    .then((d) => {
      state.d = d;
      $("status").textContent = "";
      onRedraw(redraw);
      redraw();
    })
    .catch(() => ($("status").textContent = "The tidal constants did not load."));
})();
