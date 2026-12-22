// Everything that a proof in Lean's library rests on, drawn level by level.
(function () {
  const root = document.getElementById("lean-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const AREAS = ["logic and whole numbers", "sets, order, number systems", "algebra", "topology", "analysis", "measure theory", "computation"];
  const LIGHT = ["#8494a0", "#b08d1e", "#24539a", "#2f8a72", "#c0603a", "#6b2f52", "#111d2c"];
  const DARK = ["#7d8d99", "#d8b651", "#7fb0ee", "#6cc7ab", "#eda888", "#d08cb4", "#f3f5f6"];
  const state = { data: null, t: 8, step: 0, choice: false };

  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const isDark = () => document.documentElement.dataset.theme === "dark";

  function random(seed) {
    let a = seed;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function place(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = w < 520 ? 420 : 520;
    canvas.style.height = h + "px";
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h };
  }

  function draw() {
    if (!state.data) return;
    const t = state.data[state.t];
    const { ctx, w, h } = place($("mountain"));
    const colors = isDark() ? DARK : LIGHT;
    const levels = t.rows.length;
    const top = 26;
    const base = h - 14;
    const gap = Math.min(70, (base - top) / Math.max(1, levels - 1));
    const y = (k) => base - k * gap;
    const widest = Math.max(...t.rows.map((r) => r.reduce((s, q) => s + q[1], 0)));
    const wide = Math.min(w / 2 - 6, 9 * widest);
    const dot = t.n < 100 ? 4 : t.n < 6000 ? 1.5 : t.n < 20000 ? 1.15 : 0.85;
    const rnd = random(1891 + state.t);
    t.rows.forEach((row, k) => {
      const all = row.reduce((s, q) => s + q[1], 0);
      const half = (wide * all) / widest;
      for (const [key, count] of row) {
        ctx.fillStyle = state.choice ? (key % 2 ? colors[4] : css("--line")) : colors[key >> 1];
        for (let i = 0; i < count; i++) {
          const x = w / 2 + (2 * rnd() - 1) * half;
          const yy = y(k) + (rnd() - 0.5) * Math.min(gap, 16);
          ctx.fillRect(x - dot, yy - dot, 2 * dot, 2 * dot);
        }
      }
    });
    // the longest way down, as far as the slider has gone
    const at = (i) => [w / 2, y(levels - 1 - i)];
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = css("--ink");
    ctx.beginPath();
    ctx.moveTo(...at(0));
    ctx.lineTo(...at(state.step));
    ctx.stroke();
    const p = at(state.step);
    ctx.fillStyle = css("--page");
    ctx.beginPath();
    ctx.arc(p[0], p[1], 6.5, 0, 7);
    ctx.fill();
    ctx.stroke();
    ctx.font = "600 13px " + getComputedStyle(document.body).fontFamily;
    ctx.fillStyle = css("--ink");
    ctx.textAlign = "center";
    ctx.fillText(t.name, w / 2, 14);
  }

  const pretty = (name) =>
    name
      .replace(/\._proof_[\d_]+$/, " (a step inside)")
      .replace(/\.match_[\d_]+$/, " (a case split)")
      .replace(/\._simp_[\d_]+$/, " (a rewriting rule)");

  function words() {
    const t = state.data[state.t];
    const last = t.chain.length - 1;
    const c = t.chain[state.step];
    $("say").textContent = t.say;
    $("count").textContent = (t.n - 1).toLocaleString("en-US");
    $("levels").textContent = t.rows.length;
    $("axioms").textContent = t.ax.length ? t.ax.length : "none";
    $("share").textContent = Math.round((100 * t.choice) / t.n) + "%";
    $("where").textContent = `Step ${state.step} of ${last}`;
    $("name").textContent = pretty(c[0]);
    $("area").textContent = AREAS[c[1]];
    $("next").textContent = state.step < last ? "rests on " + pretty(t.chain[state.step + 1][0]) : "This is the bottom.";
    $("walk").max = last;
    $("walk").value = state.step;
    $("walk").setAttribute("aria-valuetext", `Step ${state.step}, ${c[0]}`);
    const used = AREAS.map((_, i) => t.rows.some((r) => r.some((q) => q[0] >> 1 === i)));
    const colors = isDark() ? DARK : LIGHT;
    $("legend").innerHTML = state.choice
      ? `<span><i style="background:${colors[4]}"></i>uses the axiom of choice somewhere below</span><span><i style="background:${css("--line")}"></i>does not</span>`
      : AREAS.map((a, i) => (used[i] ? `<span><i style="background:${colors[i]}"></i>${a}</span>` : "")).join("");
  }

  function refresh() {
    words();
    draw();
  }

  fetch(root.dataset.src)
    .then((r) => r.json())
    .then((d) => {
      d.forEach((t) => (t.rows = t.rows.map((r) => r.split(" ").map((q) => q.split(":").map(Number)))));
      state.data = d;
      const pick = $("pick");
      d.forEach((t, i) => pick.add(new Option(t.name, i)));
      pick.value = state.t;
      pick.addEventListener("change", () => {
        state.t = +pick.value;
        state.step = 0;
        refresh();
      });
      $("walk").addEventListener("input", (e) => {
        state.step = +e.target.value;
        refresh();
      });
      root.querySelectorAll("[data-color]").forEach((b) =>
        b.addEventListener("click", () => {
          state.choice = b.dataset.color === "choice";
          root.querySelectorAll("[data-color]").forEach((q) => {
            q.classList.toggle("is-on", q === b);
            q.setAttribute("aria-pressed", String(q === b));
          });
          refresh();
        })
      );
      window.addEventListener("resize", draw);
      new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      document.fonts.ready.then(refresh);
      refresh();
    });
})();
