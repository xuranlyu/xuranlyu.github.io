(() => {
  "use strict";
  const id = (name) => document.getElementById(name);
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace("-", "−");
  const put = (name, text) => {
    id(name).textContent = text;
  };
  const sum = (a) => a.reduce((s, x) => s + x, 0);
  const dot = (a, b) => sum(a.map((x, i) => x * b[i]));
  const norm = (a) => Math.sqrt(dot(a, a));
  const minus = (a, b, factor = 1) => a.map((x, i) => x - factor * b[i]);
  const controls = ["model", "size", "seed", "lags"];
  const series = [...document.querySelectorAll("[data-series]")];
  let chosen = "wrong",
    data,
    csvRows;
  const teal = "var(--sea)",
    blue = "var(--accent)",
    orange = "var(--clay)";
  function canvas(name, height) {
    const svg = id(name);
    const width = Math.max(220, Math.round(svg.getBoundingClientRect().width));
    svg.setAttribute("viewBox", [0, 0, width, height].join(" "));
    svg.replaceChildren();
    function draw(tag, props, label) {
      const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
      for (const [key, v] of Object.entries(props)) element.setAttribute(key, v);
      if (label !== undefined) element.textContent = label;
      svg.append(element);
    }
    const text = (x, y, label, align = "middle") => draw("text", { x, y, "text-anchor": align }, label);
    const line = (x1, y1, x2, y2, stroke = "var(--line)", sw = 1, dash = "none") =>
      draw("line", { x1, y1, x2, y2, stroke, "stroke-width": sw, "stroke-dasharray": dash });
    return { width, draw, text, line };
  }
  function plot(name, paths, colors, mean = false, horizon = false) {
    const height = horizon ? 194 : 142;
    const { width, draw, text, line } = canvas(name, height);
    const bound = paths.flat(),
      count = paths[0].length;
    const high = Math.ceil(Math.max(...bound)),
      low = horizon ? 0 : Math.floor(Math.min(...bound));
    const left = 37,
      right = width - 12,
      bottom = height - 23;
    const X = (i) => left + (i * (right - left)) / (count - 1);
    const Y = (v) => bottom - ((v - low) * (bottom - 10)) / (high - low);
    for (const level of [low, (high + low) / 2, high]) {
      line(left, Y(level), right, Y(level));
      text(left - 5, Y(level) + 4, String(level), "end");
    }
    const offset = horizon ? 0 : 1;
    for (const i of [0, Math.floor(count / 2) - offset, count - 1]) text(X(i), height - 5, i + offset);
    if (mean) {
      const y = Y(sum(bound) / count);
      line(left, y, right, y, "var(--muted)", 1, "4 4");
    }
    paths.forEach((path, j) => {
      draw("polyline", {
        points: path.map((z, i) => [X(i).toFixed(2), Y(z).toFixed(2)].join(",")).join(" "),
        fill: "none",
        stroke: colors[j],
        "stroke-width": horizon ? 2.3 : 1.65,
        "stroke-linejoin": "round",
      });
      draw("circle", { cx: right, cy: Y(path[count - 1]), r: 3, fill: colors[j] });
    });
  }
  // Modified Gram-Schmidt on the constant and lagged differences.
  function partial(z, p, fit) {
    const dx = minus(z.slice(1), z);
    const m = dx.length - p;
    const basis = [];
    const project = (v) => basis.reduce((r, q) => minus(r, q, dot(r, q)), v);
    for (let k = 0; k <= p; k++) {
      const col = k === 0 ? Array(m).fill(1) : dx.slice(p - k, dx.length - k);
      const u = project(col),
        length = norm(u);
      basis.push(u.map((x) => x / length));
    }
    const x = project(z.slice(p, -1)),
      y = project(dx.slice(p));
    const { width, draw, text, line } = canvas("partial", 183);
    const a = 1.05 * Math.max(...x.map(Math.abs)),
      b = 1.05 * Math.max(...y.map(Math.abs), a * Math.abs(fit.gamma));
    const X = (v) => 35 + (width - 58) * (0.5 + v / (2 * a)),
      Y = (v) => 77 - (64 * v) / b;
    line(X(-a), Y(0), X(a), Y(0));
    line(X(0), Y(-b), X(0), Y(b));
    for (const v of [-1, 1]) {
      text(X(v * a), 155, num(v * a, 1));
      text(X(-a) - 2, Y(v * b) + 4, num(v * b, 1), "end");
    }
    text(X(0), 178, "Residual lagged level");
    text(X(-a) + 2, 11, "Residual change", "start");
    x.forEach((v, i) => draw("circle", { cx: X(v), cy: Y(y[i]), r: 2, fill: blue, opacity: 0.44 }));
    line(X(-a), Y(-a * fit.gamma), X(a), Y(a * fit.gamma), orange, 2.5);
    const q = dot(x, y) / (norm(x) * norm(y));
    put(
      "slope",
      "Angle " +
        num((Math.acos(q) * 180) / Math.PI, 1) +
        "° · " +
        (m - p - 2) +
        " residual degrees of freedom. Slope " +
        num(fit.gamma, 4) +
        " ÷ standard error " +
        num(fit.se, 4) +
        " gives τ ≈ " +
        num(fit.stat) +
        "."
    );
  }
  function angles(w, n) {
    const { width, draw, text, line } = canvas("angles", 183);
    w.cosines.forEach((c, j) => {
      const theta = Math.acos(c),
        x = width * (j ? 0.62 : 0.12),
        y = 114,
        r = Math.min(width * 0.29, 94);
      const point = (a, len) => [x + len * Math.cos(a), y - len * Math.sin(a)];
      const arc = Array.from({ length: 33 }, (_, i) => point((theta * i) / 32, r * 0.53));
      draw("polygon", { points: [[x, y], ...arc].map((q) => q.join(",")).join(" "), fill: "var(--wash)" });
      draw("polyline", { points: arc.map((q) => q.join(",")).join(" "), fill: "none", stroke: "var(--muted)" });
      line(x, y, ...point(0, r), blue, 2.6);
      line(x, y, ...point(theta, r), teal, 2.6);
      const center = width * (j ? 0.75 : 0.25);
      text(center, 141, "θ" + (j ? "₂" : "₁") + " = " + num((theta * 180) / Math.PI, 1) + "°");
      text(center, 163, "cos² θ = " + num(c * c, 5));
    });
    const parts = w.cosines.map((c) => -(n - 2) * Math.log1p(-c * c));
    put(
      "roots-detail",
      "Trace at rank zero ≈ " + num(parts[0]) + " + " + num(parts[1]) + " ≈ " + num(w.trace[0]) + ". Only the second term enters the next test."
    );
  }
  function risk() {
    const h = Number(id("hedge").value),
      fixed = 1 / (1 - 0.86 ** 2),
      rate = (1.3 - h) ** 2;
    const base = Array(501).fill(fixed);
    const path = base.map((v, t) => v + t * rate);
    put("weight", num(h));
    plot("growth", [base, path], [teal, orange], false, true);
    put(
      "variance",
      "Variance across hypothetical paths after 500 steps is " +
        num(path[500]) +
        " (orange). The exact hedge stays at " +
        num(fixed) +
        " (green). " +
        (rate === 0 ? "The curves coincide." : "The extra " + num(rate * 500) + " comes from the common trend.")
    );
  }
  function row(name, stat, cv, reject, skip = false) {
    const cells = id(name).querySelectorAll("td");
    cells[0].textContent = skip ? "—" : num(stat, 3);
    cells[1].textContent = skip ? "—" : num(cv, 3);
    cells[2].textContent = skip ? "Skipped" : reject ? "Reject" : "Fail to reject";
    cells[2].classList.toggle("rejected", reject && !skip);
  }
  function update() {
    const model = id("model").value,
      p = +id("lags").value,
      n = +id("size").value;
    const path = data[model][+id("seed").value - 1],
      w = path.windows[n];
    const a = path.a.slice(0, n),
      b = path.b.slice(0, n);
    const z = { a, b, spread: minus(a, b, 1.3), wrong: minus(a, b) }[chosen];
    const label = series.find((el) => el.dataset.series === chosen).textContent;
    series.forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.series === chosen)));
    const df = w.tests[chosen][0],
      adf = w.tests[chosen][p];
    const reject = adf.stat < adf.cv;
    plot("levels", [a, b], [blue, teal]);
    plot("scalar", [z], [orange], true);
    id("scalar").setAttribute("aria-label", label + " over " + n + " observations with sample mean");
    put("series-title", label);
    row("df", df.stat, df.cv, df.stat < df.cv);
    row("adf", adf.stat, adf.cv, reject);
    put("ac-df", num(df.ac));
    put("ac-adf", num(adf.ac));
    w.trace.forEach((s, i) => row("trace" + i, s, w.cv[i], s > w.cv[i], i === 1 && w.rank === 0));
    const hedge = w.hedge === null ? "" : "A " + (w.hedge < 0 ? "+ " : "− ") + num(Math.abs(w.hedge), 3) + "B";
    put("rank", ["Rank 0 · No relation detected", "Rank 1 · Estimated spread " + hedge, "Rank 2 · Full rank"][w.rank]);
    const truth = {
      shared: "One random walk drives both prices. Only A − 1.3B and its multiples cancel it.",
      memory: "The changes in A − 1.3B reverse with coefficient −0.70. The level still has a unit root.",
      walks: "A and B share shocks, but no nonzero hedge cancels both random walks.",
      stable: "Both levels are stationary. Every fixed linear combination is stationary too.",
    };
    const stationary = model === "stable" || (model === "shared" && chosen === "spread");
    const rank = { shared: 1, memory: 0, walks: 0, stable: 2 }[model];
    let note = p === 0 ? "With zero extra lags, ADF is DF. " : df.stat < df.cv !== reject ? "Adding lagged changes flips the decision. " : "";
    note += "ADF " + (reject ? "rejects" : "fails to reject") + " a unit root in " + label + ". ";
    if (stationary !== reject) note += stationary ? "This sample misses a stationary series. " : "This is a false rejection in the simulation. ";
    if (w.rank !== rank) note += "The estimated rank differs from the generating rank of " + rank + ".";
    else if (model === "shared")
      note +=
        chosen === "spread"
          ? "This hedge removes the common trend. Try A − B to leave part of it in the spread."
          : "Switch to A − 1.3B. Johansen’s input stays fixed while the tested series changes.";
    else if (model === "memory")
      note +=
        chosen === "spread" && p === 1 ? "One lag accounts for the reversal in changes." : "Test A − 1.3B with one lag to control for the bounce.";
    else if (model === "walks") note += "Similar price moves can coexist with a wandering spread.";
    else note += "Full rank here means neither level needs differencing.";
    put("explain", note);
    put("truth", "Generating model · " + truth[model]);
    put("other", model === "memory" ? "Try one shared trend →" : "Try reversing changes →");
    partial(z, p, adf);
    angles(w, n);
    csvRows = ["t,A,B,selected_series", ...a.map((v, i) => [i + 1, v, b[i], z[i].toFixed(8)].join(","))];
  }
  function reset(memory = false) {
    controls.forEach((name, i) => {
      id(name).value = [memory ? "memory" : "shared", "300", "4", "1"][i];
    });
    chosen = memory ? "spread" : "wrong";
    update();
  }
  function mount(d) {
    data = d;
    id("lab").hidden = false;
    series.forEach((el) =>
      el.addEventListener("click", () => {
        chosen = el.dataset.series;
        update();
      })
    );
    controls.forEach((name) => id(name).addEventListener("change", update));
    id("reset").onclick = () => reset();
    id("other").onclick = () => {
      reset(id("model").value !== "memory");
      id("experiment").scrollIntoView();
    };
    id("csv").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csvRows.join("\n")], { type: "text/csv" }));
      a.download = [id("model").value, id("seed").value, id("size").value, chosen].join("-") + ".csv";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    document.querySelector(".geometry").addEventListener("toggle", update);
    reset();
    id("loading").hidden = true;
  }
  document.querySelector(".risk").hidden = false;
  id("hedge").oninput = risk;
  id("cancel").onclick = () => {
    id("hedge").value = "1.3";
    risk();
  };
  risk();
  window.addEventListener("resize", () => {
    risk();
    if (data) update();
  });
  fetch(id("experiment").dataset.source)
    .then((r) => {
      if (!r.ok) throw new Error("Missing simulation results");
      return r.json();
    })
    .then(mount)
    .catch(() => {
      id("lab").hidden = true;
      put("loading", "The interactive data could not load. Reload the page or read the worked examples below.");
    });
})();
