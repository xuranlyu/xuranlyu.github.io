// Cut a triangle into thin strips and slide them over each other. Every needle keeps its direction, and the area shrinks.
(function () {
  const root = document.getElementById("kakeya-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const [main, bars] = [$("main"), $("bars")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  // An equilateral triangle of height 1. BASE is its base.
  const BASE = 2 / Math.sqrt(3);
  // How far to slide, found by a computer search for the smallest area. SHIFTS[k - 1][j] is the slide for the j-th
  // binary digit of the number of a strip when there are 2^k strips.
  const SHIFTS = [
    [0.38509],
    [0.17869, 0.39895],
    [0.06423, 0.24575, 0.3846],
    [0.02721, 0.10813, 0.16312, 0.474],
    [0.01028, 0.03356, 0.11331, 0.181, 0.48902],
    [0.00507, 0.01988, 0.03038, 0.1159, 0.19601, 0.50057],
    [0.00336, 0.00489, 0.01577, 0.04207, 0.12011, 0.20512, 0.50865],
    [0.00102, 0.00404, 0.0061, 0.01774, 0.0451, 0.12245, 0.21315, 0.51481],
    [0.00041, 0.00135, 0.00453, 0.00725, 0.01955, 0.04775, 0.12485, 0.22084, 0.52225],
    [0.0002, 0.00055, 0.00162, 0.00492, 0.00815, 0.02087, 0.04992, 0.12586, 0.22569, 0.52635],
  ];
  const state = { k: 4, slide: 0, turn: 0, seen: [], frame: 0 };

  function strips() {
    const n = 2 ** state.k;
    const d = state.k ? SHIFTS[state.k - 1] : [];
    return Array.from({ length: n }, (_, i) => -state.slide * d.reduce((sum, v, j) => sum + ((i >> j) & 1 ? v : 0), 0));
  }

  // Area of the union, one horizontal line at a time.
  function area(shift) {
    const n = shift.length;
    const wide = BASE / n;
    const rows = 260;
    const order = shift.map((_, i) => i);
    const left = new Float64Array(n);
    let sum = 0;
    for (let r = 0; r < rows; r++) {
      const t = (r + 0.5) / rows;
      for (let i = 0; i < n; i++) left[i] = (i * wide - BASE / 2) * t + shift[i];
      for (let i = 1; i < n; i++) {
        const v = order[i];
        let j = i - 1;
        while (j >= 0 && left[order[j]] > left[v]) {
          order[j + 1] = order[j];
          j--;
        }
        order[j + 1] = v;
      }
      let end = -Infinity;
      for (const v of order) {
        const [a, b] = [left[v], left[v] + wide * t];
        if (b > end) sum += b - Math.max(a, end);
        end = Math.max(end, b);
      }
    }
    return sum / rows;
  }

  // The needle of a given direction: which strip holds it, and where it lies.
  function needle(degrees, shift) {
    const n = shift.length;
    const angle = (degrees * Math.PI) / 180;
    const i = Math.min(n - 1, Math.max(0, Math.floor(((Math.tan(angle) + BASE / 2) / BASE) * n)));
    return [shift[i], 0, shift[i] + Math.sin(angle), Math.cos(angle)];
  }

  function colors() {
    const cs = getComputedStyle(document.documentElement);
    const get = (name) => cs.getPropertyValue(name).trim();
    return {
      ink: get("--ink"),
      text: get("--text"),
      muted: get("--muted"),
      line: get("--line"),
      accent: get("--accent"),
      clay: get("--clay"),
      panel: get("--panel"),
      font: getComputedStyle(document.body).fontFamily,
    };
  }
  function setup(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const [w, h] = [canvas.clientWidth, canvas.clientHeight];
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = ctx.lineJoin = "round";
    return [ctx, w, h];
  }

  let shift = [];
  let size = 0;
  function measure() {
    shift = strips();
    size = area(shift);
  }

  function draw() {
    const c = colors();
    const [ctx, w, h] = setup(main);
    const n = shift.length;
    const wide = BASE / n;
    const d = state.k ? SHIFTS[state.k - 1] : [];
    // Room for the triangle and for the finished tree, so that the scale does not change while the strips slide.
    const end = shift.map((_, i) => -d.reduce((sum, v, j) => sum + ((i >> j) & 1 ? v : 0), 0));
    const span =
      Math.max(...end.map((v, i) => Math.max(v, v + (i + 1) * wide - BASE / 2))) -
      Math.min(...end.map((v, i) => Math.min(v, v + i * wide - BASE / 2)));
    const s = Math.min((h - 24) / 1.02, (w - 16) / Math.max(BASE, span));
    let [low, high] = [Infinity, -Infinity];
    shift.forEach((v, i) => {
      low = Math.min(low, v, v + i * wide - BASE / 2);
      high = Math.max(high, v, v + (i + 1) * wide - BASE / 2);
    });
    const at = (x, y) => [w / 2 + (x - (low + high) / 2) * s, 10 + y * s];
    ctx.fillStyle = c.accent;
    const path = (i) => {
      ctx.moveTo(...at(shift[i], 0));
      ctx.lineTo(...at(shift[i] + i * wide - BASE / 2, 1));
      ctx.lineTo(...at(shift[i] + (i + 1) * wide - BASE / 2, 1));
      ctx.closePath();
    };
    // The union once, and then every strip a little, so that places with many strips are darker.
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    for (let i = 0; i < n; i++) path(i);
    ctx.fill("nonzero");
    ctx.globalAlpha = Math.max(0.035, 0.3 / Math.sqrt(n));
    for (let i = 0; i < n; i++) {
      ctx.beginPath();
      path(i);
      ctx.fill();
    }
    if (n <= 64) {
      ctx.globalAlpha = 0.45;
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = n > 16 ? 0.5 : 0.9;
      ctx.beginPath();
      for (let i = 0; i < n; i++) path(i);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.4;
    ctx.strokeStyle = c.clay;
    ctx.lineWidth = 1;
    ctx.beginPath();
    state.seen.forEach((t) => {
      const [x0, y0, x1, y1] = needle(t, shift);
      ctx.moveTo(...at(x0, y0));
      ctx.lineTo(...at(x1, y1));
    });
    ctx.stroke();
    ctx.globalAlpha = 1;
    const [x0, y0, x1, y1] = needle(state.turn, shift);
    [
      [c.panel, 7],
      [c.clay, 3.6],
    ].forEach(([colour, width]) => {
      ctx.strokeStyle = colour;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(...at(x0, y0));
      ctx.lineTo(...at(x1, y1));
      ctx.stroke();
    });
    compare(c);
    $("strips").textContent = n.toLocaleString("en-US");
    $("left").textContent = `${((100 * size * 2) / BASE).toFixed(1)}%`;
    $("area").textContent = size.toFixed(3);
    $("cuts-out").textContent = n.toLocaleString("en-US");
    $("turn-out").textContent = `${state.turn < 0 ? "−" : ""}${Math.abs(state.turn).toFixed(0)}°`;
    main.setAttribute(
      "aria-label",
      `${n} strips of a triangle, covering ${((100 * size * 2) / BASE).toFixed(0)} percent of its area, with a needle at ${state.turn.toFixed(0)} degrees`
    );
  }

  function compare(c) {
    const [ctx, w, h] = setup(bars);
    const list = [
      ["disc", Math.PI / 4],
      ["triangle", BASE / 2],
      ["Kakeya’s deltoid", Math.PI / 8],
      ["three of these", 3 * size],
    ];
    ctx.font = `13px ${c.font}`;
    ctx.textBaseline = "middle";
    const text = 118;
    const long = (w - text - 52) / (1.5 * BASE);
    list.forEach(([name, v], i) => {
      const y = (h / list.length) * (i + 0.5);
      const mine = i === 3;
      ctx.fillStyle = mine ? c.ink : c.muted;
      ctx.textAlign = "right";
      ctx.fillText(name, text - 10, y);
      ctx.fillStyle = mine ? c.accent : c.muted;
      ctx.globalAlpha = mine ? 1 : 0.45;
      ctx.fillRect(text, y - 7, v * long, 14);
      ctx.globalAlpha = 1;
      ctx.fillStyle = mine ? c.ink : c.muted;
      ctx.textAlign = "left";
      ctx.fillText(v.toFixed(3), text + v * long + 8, y);
    });
  }

  const stop = () => {
    cancelAnimationFrame(state.frame);
    state.frame = 0;
    $("sweep").textContent = "Turn it for me";
  };
  function sweep() {
    if (state.frame) return stop();
    const show = (t) => {
      state.turn = t;
      $("turn").value = t;
      draw();
    };
    state.seen = [];
    if (calm.matches) {
      for (let t = -29.5; t < 30; t += 1.5) state.seen.push(t);
      return show(29.9);
    }
    const began = performance.now();
    $("sweep").textContent = "Stop";
    const step = (now) => {
      const p = Math.min(1, Math.max(0, now - began) / 9000);
      const t = -29.9 + 59.8 * p;
      if (!state.seen.length || t - state.seen[state.seen.length - 1] > 0.8) state.seen.push(t);
      show(t);
      if (p < 1) state.frame = requestAnimationFrame(step);
      else stop();
    };
    state.frame = requestAnimationFrame(step);
  }

  $("cuts").addEventListener("input", () => {
    state.k = Number($("cuts").value);
    state.seen = [];
    measure();
    draw();
  });
  $("slide").addEventListener("input", () => {
    state.slide = Number($("slide").value) / 100;
    state.seen = [];
    measure();
    draw();
  });
  $("turn").addEventListener("input", (ev) => {
    if (ev.isTrusted) stop();
    state.turn = Math.max(-29.9, Math.min(29.9, Number($("turn").value)));
    if (!ev.isTrusted && !state.seen.some((t) => Math.abs(t - state.turn) < 0.8)) state.seen.push(state.turn);
    draw();
  });
  $("sweep").addEventListener("click", sweep);
  window.addEventListener("resize", draw);
  document.fonts.ready.then(draw);
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  measure();
  draw();
})();
