// Mines the first Bitcoin block in the browser and shows how hard it became.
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

  const root = document.getElementById("mining-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  // The 80 bytes of the first block. The last four are the number that has to be guessed.
  const HEADER =
    "0100000000000000000000000000000000000000000000000000000000000000000000003ba3edfd7a7b12b27ac72c3e67768f617fc81bc3888a51323a9fb8aa4b1e5e4a29ab5f49ffff001d";
  const SATOSHI = 2083236893;
  const UNIVERSE = 13.8e9;
  const state = {
    view: "guess",
    on: false,
    zeros: 16,
    nonce: SATOSHI,
    tries: 0,
    total: 0,
    busy: 0,
    finds: [],
    best: null,
    period: 0,
    d: null,
    visible: true,
    frame: 0,
    speed: 0,
  };

  // SHA-256, the part that is needed here.
  const K = new Int32Array(64);
  const START = new Int32Array(8);
  (function primes() {
    const frac = (x) => ((x - Math.floor(x)) * 4294967296) | 0;
    for (let n = 2, k = 0; k < 64; n++) {
      let prime = true;
      for (let q = 2; q * q <= n; q++) if (n % q === 0) prime = false;
      if (!prime) continue;
      if (k < 8) START[k] = frac(Math.sqrt(n));
      K[k++] = frac(Math.cbrt(n));
    }
  })();
  const W = new Int32Array(64);
  function compress(from, out) {
    for (let i = 16; i < 64; i++) {
      const x = W[i - 15];
      const y = W[i - 2];
      W[i] =
        (W[i - 16] +
          W[i - 7] +
          (((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3)) +
          (((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10))) |
        0;
    }
    let a = from[0];
    let b = from[1];
    let c = from[2];
    let d = from[3];
    let e = from[4];
    let f = from[5];
    let g = from[6];
    let h = from[7];
    for (let i = 0; i < 64; i++) {
      const t = (h + (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) + ((e & f) ^ (~e & g)) + K[i] + W[i]) | 0;
      const s = ((((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10))) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      h = g;
      g = f;
      f = e;
      e = (d + t) | 0;
      d = c;
      c = b;
      b = a;
      a = (t + s) | 0;
    }
    out[0] = from[0] + a;
    out[1] = from[1] + b;
    out[2] = from[2] + c;
    out[3] = from[3] + d;
    out[4] = from[4] + e;
    out[5] = from[5] + f;
    out[6] = from[6] + g;
    out[7] = from[7] + h;
  }
  const swap = (x) => ((x >>> 24) | ((x >>> 8) & 0xff00) | ((x << 8) & 0xff0000) | (x << 24)) >>> 0;
  const words = Array.from({ length: 19 }, (_, i) => parseInt(HEADER.slice(8 * i, 8 * i + 8), 16) | 0);
  // The first 64 bytes never change, so their half of the work is done once.
  const middle = new Int32Array(8);
  for (let i = 0; i < 16; i++) W[i] = words[i];
  compress(START, middle);
  const one = new Int32Array(8);
  const two = new Int32Array(8);
  function hash(nonce) {
    W[0] = words[16];
    W[1] = words[17];
    W[2] = words[18];
    W[3] = swap(nonce);
    W[4] = 0x80000000;
    for (let i = 5; i < 15; i++) W[i] = 0;
    W[15] = 640;
    compress(middle, one);
    for (let i = 0; i < 8; i++) W[i] = one[i];
    W[8] = 0x80000000;
    for (let i = 9; i < 15; i++) W[i] = 0;
    W[15] = 256;
    compress(START, two);
    return swap(two[7]);
  }
  const hex = (x) => (x >>> 0).toString(16).padStart(8, "0");
  // Bitcoin reads the result from the back.
  const digest = () =>
    Array.from(two, (x) => hex(swap(x)))
      .reverse()
      .join("");
  const zerosOf = (text) => {
    const k = text.search(/[^0]/);
    return 4 * k + Math.clz32(parseInt(text[k], 16)) - 28;
  };
  root.mining = { hash, digest };

  // Guess for a few milliseconds in every frame, so that the page stays alive.
  function dig() {
    if (!state.on) return;
    state.frame = requestAnimationFrame(dig);
    if (!state.visible) return;
    const goal = 2 ** (32 - state.zeros);
    const start = performance.now();
    let now = start;
    let done = 0;
    while (now - start < 11) {
      for (let i = 0; i < 400; i++) {
        state.nonce = (state.nonce + 1) >>> 0;
        state.tries++;
        const top = hash(state.nonce);
        if (top < goal) {
          state.finds.push(state.tries / 2 ** state.zeros);
          state.tries = 0;
          const text = digest();
          state.shown = { nonce: state.nonce, text };
          if (!state.best || text < state.best) state.best = text;
        }
      }
      done += 400;
      now = performance.now();
    }
    state.total += done;
    state.busy += now - start;
    state.speed = (1000 * state.total) / state.busy;
    if (state.finds.length >= 5000) toggle(false);
    draw();
  }
  function toggle(on) {
    state.on = on;
    cancelAnimationFrame(state.frame);
    if (on) {
      state.nonce = Math.floor(Math.random() * 4294967296);
      state.frame = requestAnimationFrame(dig);
    }
    const b = $("mine");
    b.textContent = on ? "Stop" : "Mine";
    b.classList.toggle("is-on", on);
    b.setAttribute("aria-pressed", String(on));
    draw();
  }
  const forget = () => Object.assign(state, { tries: 0, finds: [], best: null, shown: null });

  const count = (x) => {
    if (x < 1e6) return Math.round(x).toLocaleString("en-US");
    const k = Math.floor(Math.log10(x) / 3);
    const name = ["", "", "million", "billion", "trillion"][k];
    return name
      ? `${(x / 1000 ** k).toPrecision(3)} ${name}`
      : `${(x / 10 ** Math.floor(Math.log10(x))).toFixed(1)} × 10${sup(Math.floor(Math.log10(x)))}`;
  };
  const sup = (n) => String(n).replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]);
  function long(seconds) {
    const y = seconds / 31557600;
    if (seconds < 90) return Math.max(1, Math.round(seconds)) + " seconds";
    if (seconds < 5400) return Math.round(seconds / 60) + " minutes";
    if (seconds < 172800) return Math.round(seconds / 3600) + " hours";
    if (y < 2) return Math.round(seconds / 86400) + " days";
    if (y < 1e4) return Math.round(y).toLocaleString("en-US") + " years";
    if (y > UNIVERSE * 0.75 && y < UNIVERSE * 1.4) return "about the age of the universe";
    if (y < UNIVERSE) return count(Number(y.toPrecision(2))) + " years";
    return `${(y / UNIVERSE).toPrecision(2)} times the age of the universe`;
  }

  function block() {
    const live = state.on ? state.nonce : state.shown ? state.shown.nonce : state.nonce;
    let text = state.shown && state.shown.text;
    if (!text) {
      hash(live);
      text = digest();
    }
    const nonce = state.on || !state.shown ? live : state.shown.nonce;
    $("header").innerHTML = HEADER + `<span class="one" style="display: inline-block">${hex(swap(nonce))}</span>`;
    const k = text.search(/[^0]/);
    $("hash").innerHTML = `<span class="one">${text.slice(0, k)}</span>${text.slice(k)}`;
    $("hash-name").textContent = state.shown
      ? `The last hash that was small enough. It starts with ${zerosOf(text)} zero bits.`
      : `Its hash. It starts with ${zerosOf(text)} zero bits.`;
  }

  function tries() {
    const { ctx, w, h } = setup($("tries"));
    const c = colors();
    const P = { l: 12, r: 12, t: 14, b: 30 };
    const [top, bins] = [5, w > 560 ? 25 : 20];
    const X = (x) => P.l + (x / top) * (w - P.l - P.r);
    const n = state.finds.length;
    const bars = new Array(bins).fill(0);
    state.finds.forEach((x) => x < top && bars[Math.floor((x / top) * bins)]++);
    const share = (k) => Math.exp((-k * top) / bins) - Math.exp((-(k + 1) * top) / bins);
    const roof = 1.25 * Math.max(share(0), ...(n > 30 ? bars.map((b) => b / n) : [0]));
    const Y = (v) => h - P.b - (Math.min(v, roof) / roof) * (h - P.t - P.b);
    ctx.fillStyle = c.accent;
    ctx.globalAlpha = 0.45;
    if (n > 30) bars.forEach((b, k) => ctx.fillRect(X((k * top) / bins) + 1, Y(b / n), X(top / bins) - X(0) - 2, h - P.b - Y(b / n)));
    ctx.globalAlpha = 1;
    // The first few finds are single dots. Bars come when there are enough of them.
    if (n <= 30)
      state.finds.forEach((x) => {
        ctx.beginPath();
        ctx.arc(X(Math.min(x, top)), h - P.b - 6, 4, 0, 7);
        ctx.fill();
      });
    ctx.strokeStyle = c.clay;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) ctx.lineTo(X((i / 100) * top), Y(share(((i / 100) * bins) | 0) && (Math.exp(-(i / 100) * top) * top) / bins));
    ctx.stroke();
    ctx.strokeStyle = c.line;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(P.l, h - P.b);
    ctx.lineTo(w - P.r, h - P.b);
    ctx.stroke();
    ctx.fillStyle = c.muted;
    const need = 2 ** state.zeros;
    [0, 1, 2, 3, 4].forEach((k) => {
      ctx.textAlign = k ? "center" : "left";
      ctx.fillText(k ? count(k * need) : "0", X(k), h - 10);
    });
    if (state.on || state.tries) {
      const x = X(Math.min(top, state.tries / need));
      ctx.strokeStyle = c.ink;
      ctx.beginPath();
      ctx.moveTo(x, P.t);
      ctx.lineTo(x, h - P.b);
      ctx.stroke();
    }
  }

  const speed = () => state.speed || 7e5;
  function years() {
    const { ctx, w, h } = setup($("years"));
    const c = colors();
    const P = { l: 46, r: 12, t: 16, b: 26 };
    const p = state.d.p;
    const [t0, t1] = [Date.UTC(2009, 0, 1) / 1000, Date.UTC(2027, 0, 1) / 1000];
    const X = (t) => P.l + ((t - t0) / (t1 - t0)) * (w - P.l - P.r);
    const Y = (d) => h - P.b - (Math.log10(d) / 15) * (h - P.t - P.b);
    ctx.fillStyle = c.muted;
    ctx.strokeStyle = c.line;
    ctx.textAlign = "right";
    [
      [0, "1"],
      [3, "10³"],
      [6, "10⁶"],
      [9, "10⁹"],
      [12, "10¹²"],
      [15, "10¹⁵"],
    ].forEach(([e, name]) => {
      ctx.beginPath();
      ctx.moveTo(P.l, Y(10 ** e));
      ctx.lineTo(w - P.r, Y(10 ** e));
      ctx.stroke();
      ctx.fillText(name, P.l - 7, Y(10 ** e) + 4);
    });
    ctx.textAlign = "center";
    for (let y = 2010; y <= 2026; y += w > 560 ? 2 : 4) ctx.fillText(y, X(Date.UTC(y, 0, 1) / 1000), h - 8);
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    p.forEach(([t, d], i) => {
      if (i) ctx.lineTo(X(t), Y(p[i - 1][1]));
      ctx.lineTo(X(t), Y(d));
    });
    ctx.stroke();
    const [t, d] = p[state.period];
    ctx.fillStyle = c.clay;
    ctx.beginPath();
    ctx.arc(X(t), Y(d), 5.5, 0, 7);
    ctx.fill();
  }

  // The two years around the date, on an ordinary scale.
  function zoom() {
    const { ctx, w, h } = setup($("zoom"));
    const c = colors();
    const p = state.d.p;
    const P = { l: 12, r: 12, t: 14, b: 26 };
    const year = 365.25 * 86400;
    const [t, d] = p[state.period];
    const t0 = Math.max(p[0][0], Math.min(t - year, p[p.length - 1][0] - 2 * year));
    const X = (s) => P.l + ((s - t0) / (2 * year)) * (w - P.l - P.r);
    const seen = p.filter(([s], i) => s <= t0 + 2 * year && (i + 1 === p.length || p[i + 1][0] >= t0));
    // In the early years it grows so fast that the rest would vanish, so cut it off above.
    const roof = 1.08 * Math.min(Math.max(...seen.map((q) => q[1])), 3.2 * d);
    const Y = (v) => h - P.b - (v / roof) * (h - P.t - P.b);
    ctx.strokeStyle = c.line;
    ctx.fillStyle = c.muted;
    ctx.textAlign = "center";
    for (let y = 2009; y <= 2027; y++) {
      const x = X(Date.UTC(y, 0, 1) / 1000);
      if (x < P.l - 1 || x > w - P.r) continue;
      ctx.beginPath();
      ctx.moveTo(x, P.t);
      ctx.lineTo(x, h - P.b);
      ctx.stroke();
      ctx.fillText(y, Math.min(w - 24, Math.max(26, x)), h - 8);
    }
    ctx.beginPath();
    ctx.moveTo(P.l, Y(0));
    ctx.lineTo(w - P.r, Y(0));
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.rect(P.l, 0, w - P.l - P.r, h);
    ctx.clip();
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    seen.forEach(([s, v], i) => {
      if (i) ctx.lineTo(X(s), Y(seen[i - 1][1]));
      ctx.lineTo(X(s), Y(v));
    });
    ctx.lineTo(w - P.r, Y(seen[seen.length - 1][1]));
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = c.clay;
    ctx.beginPath();
    ctx.arc(X(t), Y(d), 5, 0, 7);
    ctx.fill();
  }

  function waits() {
    const { ctx, w, h } = setup($("waits"));
    const c = colors();
    const [, , mean, , bars] = state.d.p[state.period];
    const P = { l: 12, r: 12, t: 12, b: 30 };
    ctx.fillStyle = c.muted;
    ctx.textAlign = "center";
    if (!bars) {
      ctx.fillText("My list of single blocks ends in December 2025.", w / 2, h / 2);
      return;
    }
    const n = bars.reduce((a, b) => a + b, 0);
    const X = (m) => P.l + (m / 60) * (w - P.l - P.r);
    const expected = (k) => (k === 23 ? Math.exp(-57.5 / mean) : Math.exp((-2.5 * k) / mean) - Math.exp((-2.5 * (k + 1)) / mean));
    const roof = 1.12 * Math.max(0.24, ...bars.map((b) => b / n));
    const Y = (v) => h - P.b - (v / roof) * (h - P.t - P.b);
    ctx.fillStyle = c.accent;
    ctx.globalAlpha = 0.45;
    bars.forEach((b, k) => ctx.fillRect(X(2.5 * k) + 1, Y(b / n), X(2.5) - X(0) - 2, h - P.b - Y(b / n)));
    ctx.globalAlpha = 1;
    ctx.strokeStyle = c.clay;
    ctx.lineWidth = 2;
    ctx.beginPath();
    bars.forEach((_, k) => {
      ctx.moveTo(X(2.5 * k) + 1, Y(expected(k)));
      ctx.lineTo(X(2.5 * (k + 1)) - 1, Y(expected(k)));
    });
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.fillStyle = c.muted;
    [0, 10, 20, 30, 40, 50].forEach((m) => {
      ctx.textAlign = m ? "center" : "left";
      ctx.fillText(m || "0 min", X(m), h - 10);
    });
    ctx.textAlign = "right";
    ctx.fillText("60+", w - P.r, h - 10);
  }

  function draw() {
    if (state.view !== "guess") return;
    block();
    tries();
    $("zeros-out").textContent = state.zeros;
    $("total").textContent = count(state.total);
    $("found").textContent = state.finds.length.toLocaleString("en-US");
    const n = state.finds.length;
    $("mean").textContent =
      `${n ? count((state.finds.reduce((a, b) => a + b, 0) / n) * 2 ** state.zeros) : "–"}, expected ${count(2 ** state.zeros)}`;
    $("speed").textContent = state.speed ? `${count(Number(state.speed.toPrecision(2)))} a second` : "–";
  }
  function history() {
    if (!state.d || state.view !== "years") return;
    years();
    zoom();
    waits();
    const [t, d, mean, longest] = state.d.p[state.period];
    $("date-out").textContent = new Date(1000 * t).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
    $("need").textContent = count(d * 4294967296);
    $("wait").textContent =
      mean === null ? "still running" : `${Math.floor(mean)} min ${String(Math.round((mean % 1) * 60) % 60).padStart(2, "0")} s`;
    $("longest").textContent = longest === null ? "–" : longest < 1500 ? `${longest} minutes` : `${Math.round(longest / 60 / 24)} days`;
    $("yours").textContent = long((d * 4294967296) / speed());
  }

  const views = Array.from(root.querySelectorAll("[data-view]"));
  views.forEach((b) =>
    b.addEventListener("click", () => {
      state.view = b.dataset.view;
      pick(views, b);
      root.querySelectorAll("[data-panel]").forEach((x) => (x.hidden = x.dataset.panel !== state.view));
      if (state.view !== "guess" && state.on) toggle(false);
      draw();
      history();
    })
  );
  $("mine").addEventListener("click", () => toggle(!state.on));
  $("satoshi").addEventListener("click", () => {
    toggle(false);
    forget();
    state.nonce = SATOSHI;
    draw();
  });
  $("zeros").addEventListener("input", () => {
    const z = Number($("zeros").value);
    if (z === state.zeros) return;
    forget();
    state.zeros = z;
    draw();
  });
  $("period").addEventListener("input", () => {
    state.period = Math.round(Number($("period").value));
    history();
  });
  new IntersectionObserver((e) => (state.visible = e[0].isIntersecting)).observe(root);

  fetch(root.dataset.base + "mining.json")
    .then((r) => r.json())
    .then((d) => {
      state.d = d;
      $("period").max = d.p.length - 1;
      $("status").textContent = "";
      const all = () => {
        draw();
        history();
      };
      onRedraw(all);
      all();
    })
    .catch(() => ($("status").textContent = "The history of the difficulty did not load."));
})();
