// Weighs words to decide who wrote the disputed Federalist papers.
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

  const root = document.getElementById("federalist-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const state = { d: null, on: new Set(), word: "upon", paper: null, dots: [] };
  const LIST = 30;
  const rows = [
    ["H", "Hamilton’s"],
    ["D", "disputed"],
    ["M", "Madison’s"],
  ];

  // The columns add up: independent words multiply the odds, so their logarithms add.
  function totals() {
    const { papers, s, w } = state.d;
    const sum = papers.map(() => 0);
    w.forEach((word, k) => state.on.has(word) && s[k].forEach((v, i) => (sum[i] += v)));
    return sum;
  }
  const big = (z) => {
    if (z < 1) return "";
    const names = ["", "thousand", "million", "billion", "trillion"];
    const k = Math.floor(z / 3);
    if (k > 4) return `10^${Math.round(z)}`;
    return `${10 ** (z % 3)}${k ? " " + names[k] : ""}`;
  };
  const odds = (v) => {
    const x = Math.exp(Math.abs(v));
    if (x < 1.5) return "even";
    const size =
      x < 10
        ? x.toFixed(0)
        : x < 1e3
          ? String(Number(x.toPrecision(2)))
          : x < 1e6
            ? Number(x.toPrecision(2)).toLocaleString("en-US")
            : big(Math.floor(Math.log10(x)));
    return `${x >= 1e6 ? "over " : ""}${size} to 1`;
  };

  // Place dots in a row so that they do not cover each other.
  function swarm(values, X, y, r) {
    const placed = [];
    values
      .map((v, i) => [X(v), i])
      .sort((a, b) => a[0] - b[0])
      .forEach(([x, i]) => {
        for (let k = 0; ; k++) {
          const dy = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * r * 1.1;
          if (placed.every((p) => (p.x - x) ** 2 + (p.y - y - dy) ** 2 > (2 * r) ** 2) || k > 24) {
            placed.push({ x, y: y + dy, i });
            break;
          }
        }
      });
    return placed;
  }

  function court() {
    const { ctx, w, h } = setup($("court"));
    const c = colors();
    const sum = totals().map((v) => v / Math.LN10);
    const top = Math.max(2.2, 1.08 * Math.max(...sum.map(Math.abs)));
    const P = { l: 10, r: 10, t: 40, b: 30 };
    const X = (z) => w / 2 + (z / top) * (w / 2 - P.l - 8);
    const step = [1, 2, 3, 6].find((s) => (top / s) * 2 * (w > 560 ? 74 : 62) < w) || 6;
    ctx.fillStyle = c.muted;
    ctx.textAlign = "center";
    for (let z = -Math.floor(top / step) * step; z <= top; z += step) {
      ctx.strokeStyle = z === 0 ? c.ink : c.line;
      ctx.beginPath();
      ctx.moveTo(X(z), P.t - 8);
      ctx.lineTo(X(z), h - P.b);
      ctx.stroke();
      const label = z === 0 ? "even" : big(Math.abs(z));
      const m = label.match(/^10\^(\d+)$/);
      if (m) {
        ctx.fillText("10", X(z) - 5, h - 10);
        ctx.font = "9px " + c.font;
        ctx.fillText(m[1], X(z) + 7, h - 15);
        ctx.font = "12px " + c.font;
      } else
        ctx.fillText(
          w > 560 ? label : label.replace(" thousand", "k").replace(" million", "m").replace(" billion", "bn").replace(" trillion", "tn"),
          X(z),
          h - 10
        );
    }
    ctx.fillStyle = c.accent;
    ctx.textAlign = "left";
    ctx.fillText(w > 560 ? "← odds for Hamilton" : "← Hamilton", P.l, 16);
    ctx.fillStyle = c.clay;
    ctx.textAlign = "right";
    ctx.fillText(w > 560 ? "odds for Madison →" : "Madison →", w - P.r, 16);

    state.dots = [];
    const room = h - P.t - P.b;
    const cut = [0, 0.25, 0.77, 1].map((f) => P.t + f * room);
    rows.forEach(([g, name], k) => {
      const y = (cut[k] + cut[k + 1]) / 2 + 4;
      const who = state.d.papers.map((_, i) => i).filter((i) => state.d.group[i] === g);
      const r = g === "D" ? (w > 560 ? 9 : 7.5) : w > 560 ? 5 : 3.8;
      ctx.fillStyle = c.muted;
      ctx.textAlign = "left";
      if (k) {
        ctx.strokeStyle = c.line;
        ctx.beginPath();
        ctx.moveTo(0, cut[k]);
        ctx.lineTo(w, cut[k]);
        ctx.stroke();
      }
      const wide = ctx.measureText(name).width;
      ctx.fillStyle = c.panel;
      ctx.fillRect(P.l - 3, cut[k] + 3, wide + 6, 16);
      ctx.fillStyle = c.muted;
      ctx.fillText(name, P.l, cut[k] + 15);
      swarm(
        who.map((i) => sum[i]),
        X,
        y,
        r
      ).forEach((p) => {
        const i = who[p.i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, 7);
        ctx.fillStyle = g === "H" ? c.accent : g === "M" ? c.clay : c.ink;
        ctx.fill();
        if (i === state.paper) {
          ctx.strokeStyle = c.ink;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r + 3, 0, 7);
          ctx.stroke();
          ctx.lineWidth = 1;
        }
        if (g === "D") {
          ctx.fillStyle = c.page;
          ctx.textAlign = "center";
          ctx.font = `${w > 560 ? 10.5 : 9}px ` + c.font;
          ctx.fillText(state.d.papers[i], p.x, p.y + (w > 560 ? 4 : 3));
          ctx.font = "12px " + c.font;
        }
        state.dots.push({ x: p.x, y: p.y, r, i });
      });
    });
    return sum;
  }

  function habit() {
    const { ctx, w, h } = setup($("habit"));
    const c = colors();
    const { c: counts, words, group, w: list } = state.d;
    const row = counts[list.indexOf(state.word)];
    const rate = row.map((x, i) => (1000 * x) / words[i]);
    const top = Math.max(1, ...rate) * 1.06;
    const P = { l: w > 560 ? 86 : 74, r: 14, t: 8, b: 28 };
    const X = (v) => P.l + (v / top) * (w - P.l - P.r);
    const step = [0.5, 1, 2, 5, 10, 20, 50].find((s) => top / s <= (w > 560 ? 9 : 5)) || 100;
    ctx.fillStyle = c.muted;
    ctx.textAlign = "center";
    for (let v = 0; v <= top; v += step) {
      ctx.strokeStyle = c.line;
      ctx.beginPath();
      ctx.moveTo(X(v), P.t);
      ctx.lineTo(X(v), h - P.b);
      ctx.stroke();
      ctx.fillText(v, X(v), h - 9);
    }
    const gap = (h - P.t - P.b) / 3;
    const mean = {};
    rows.forEach(([g, name], k) => {
      const y = P.t + gap * (k + 0.5);
      const who = rate.map((_, i) => i).filter((i) => group[i] === g);
      mean[g] = (1000 * who.reduce((a, i) => a + row[i], 0)) / who.reduce((a, i) => a + words[i], 0);
      ctx.fillStyle = c.muted;
      ctx.textAlign = "right";
      ctx.fillText(name, P.l - 10, y + 4);
      ctx.fillStyle = g === "H" ? c.accent : g === "M" ? c.clay : c.ink;
      who.forEach((i, j) => {
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(X(rate[i]), y + ((j % 5) - 2) * 3, 3.4, 0, 7);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      ctx.fillRect(X(mean[g]) - 1.5, y - gap / 2 + 5, 3, gap - 10);
    });
    const f = (v) => v.toFixed(v < 10 ? 2 : 1);
    $("habit-text").innerHTML =
      `How often each paper says <b>${state.word}</b>, per thousand words. On average Hamilton ${f(mean.H)}, Madison ${f(mean.M)}, the disputed papers ${f(mean.D)}.`;
  }

  function redraw() {
    if (!state.d) return;
    const sum = court();
    habit();
    const { group, papers } = state.d;
    const none = state.on.size === 0;
    let [wrong, madison, weak] = [0, 0, null];
    sum.forEach((v, i) => {
      if (group[i] === "H" && v >= 0) wrong++;
      if (group[i] === "M" && v <= 0) wrong++;
      if (group[i] === "D") {
        if (v > 0) madison++;
        if (weak === null || v < sum[weak]) weak = i;
      }
    });
    $("wrong").textContent = none ? "–" : `${wrong} of 65`;
    $("madison").textContent = none ? "–" : `${madison} of 12`;
    const i = state.paper === null ? weak : state.paper;
    $("paper-name").textContent =
      state.paper === null
        ? "weakest case for Madison"
        : `the paper you tapped, by ${group[i] === "H" ? "Hamilton" : group[i] === "M" ? "Madison" : "one of them"}`;
    const v = sum[i] * Math.LN10;
    $("paper").textContent = none
      ? "–"
      : `No. ${papers[i]}, ${odds(v)}${Math.exp(Math.abs(v)) < 1.5 ? "" : v > 0 ? " for Madison" : " for Hamilton"}`;
    root.querySelectorAll("[data-word]").forEach((b) => {
      const on = state.on.has(b.dataset.word);
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  root.querySelectorAll("[data-pick]").forEach((b) =>
    b.addEventListener("click", () => {
      if (!state.d) return;
      state.on = new Set(b.dataset.pick === "all" ? state.d.w.slice(0, LIST) : []);
      state.paper = null;
      redraw();
    })
  );
  $("court").addEventListener("pointerdown", (e) => {
    const box = $("court").getBoundingClientRect();
    const [x, y] = [e.clientX - box.left, e.clientY - box.top];
    let best = null;
    state.dots.forEach((d) => {
      const s = Math.hypot(d.x - x, d.y - y);
      if (s < d.r + 12 && (!best || s < best.s)) best = { s, i: d.i };
    });
    state.paper = best ? best.i : null;
    redraw();
  });

  fetch(root.dataset.base + "federalist.json")
    .then((r) => r.json())
    .then((d) => {
      state.d = d;
      d.w.forEach((word, k) => {
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.word = word;
        b.textContent = word;
        b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", () => {
          if (state.on.has(word)) state.on.delete(word);
          else state.on.add(word);
          state.word = word;
          redraw();
        });
        $(k < LIST ? "words" : "plain").append(b);
      });
      $("status").textContent = "";
      onRedraw(redraw);
      redraw();
    })
    .catch(() => ($("status").textContent = "The word counts did not load."));
})();
