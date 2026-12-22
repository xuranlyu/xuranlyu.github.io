// Three small labs for the essay on convergence: in distribution, the two laws of large numbers, the law of small numbers.
(() => {
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const num = (v, d = 3) => v.toFixed(d).replace(/^-(0\.?0*)$/, "$1");
  // A small generator with a seed, so that everybody sees the same first picture.
  const dice = (a) => () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  // One line under a lab: what is measured, how it goes on, the number now, and where it goes.
  function gauge(g, { values, at, now, goal, text, verdict, good }) {
    const lo = Math.min(0, goal ?? 0, ...values);
    const hi = Math.max(1e-9, goal ?? 0, ...values);
    const x = (i) => 2 + (i / (values.length - 1)) * 196;
    const y = (v) => 40 - ((v - lo) / (hi - lo)) * 36;
    const line = (list) => list.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join("");
    const seen = line(values.slice(0, Math.floor(at) + 1)) + `L${x(at).toFixed(1)} ${y(now).toFixed(1)}`;
    g.querySelector("svg").innerHTML =
      `<path class="grid" d="M2 ${y(0)}H198"/>` +
      (goal === undefined ? "" : `<path class="goal" d="M2 ${y(goal)}H198"/>`) +
      `<path class="rest" d="${line(values)}"/><path class="fn" d="${seen}"/><circle cx="${x(at)}" cy="${y(now)}" r="4"/>`;
    g.querySelector("output").textContent = text ?? num(now);
    const b = g.querySelector("b");
    b.textContent = verdict;
    b.className = good ? "yes" : "no";
  }
  function runner(button, range, draw, wait = 90) {
    let timer = 0;
    button.addEventListener("click", () => {
      if (timer) {
        clearInterval(timer);
        timer = 0;
      } else {
        if (+range.value >= +range.max) range.value = range.min;
        timer = setInterval(() => {
          range.value = +range.value + (+range.step || 1);
          draw();
          if (+range.value >= +range.max) button.click();
        }, wait);
      }
      button.textContent = timer ? "Stop" : "Let it run";
    });
  }
  function choose(box, name, pick) {
    const all = box.querySelectorAll(`[data-${name}]`);
    all.forEach((b) =>
      b.addEventListener("click", () => {
        all.forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
        pick(b.dataset[name]);
      })
    );
  }
  function pull(plot, move) {
    plot.addEventListener("pointerdown", (e) => {
      plot.setPointerCapture(e.pointerId);
      move(e);
    });
    plot.addEventListener("pointermove", (e) => e.buttons && move(e));
  }

  // ---------------------------------------------------------------- in distribution
  function distribution(box) {
    const $ = (s) => box.querySelector(s);
    const N = 100;
    const phi = (t) => {
      // The normal distribution function, by Simpson's rule from 0.
      const m = 60;
      const h = t / m;
      let s = 0;
      for (let i = 0; i <= m; i++) s += (i === 0 || i === m ? 1 : i % 2 ? 4 : 2) * Math.exp((-i * h * i * h) / 2);
      return 0.5 + (s * h) / 3 / Math.sqrt(2 * Math.PI);
    };
    const kinds = {
      point: {
        span: [-0.6, 1.4],
        soft: 0.35,
        start: 0,
        atoms: (n) => [[1 / n, 1]],
        F: (t) => (t >= 0 ? 1 : 0),
        note: "All the weight sits at 1/n and moves to 0. With the line on 0, the sharp question gets the answer 0 for every n, and 1 in the limit. Pull the line away from 0, and both questions work.",
      },
      grid: {
        span: [-0.3, 1.3],
        soft: 0.35,
        start: 0.37,
        atoms: (n) => Array.from({ length: n }, (_, i) => [(i + 1) / n, 1 / n]),
        F: (t) => clamp(t, 0, 1),
        note: "The weight sits on n points, and in the limit it is spread evenly. For every n the value is a fraction, with chance 1. In the limit this has chance 0. That question is too sharp as well.",
      },
      coins: {
        span: [-3.2, 3.2],
        soft: 1,
        start: 0.5,
        atoms: (n) => {
          const out = [];
          let p = 2 ** -n;
          for (let k = 0; k <= n; k++) {
            out.push([(2 * k - n) / Math.sqrt(n), p]);
            p *= (n - k) / (k + 1);
          }
          return out;
        },
        F: phi,
        note: "Throw n coins, count +1 for heads and −1 for tails, add up and divide by √n. The limit is the normal distribution. This is the central limit theorem.",
      },
      away: {
        span: [-2, 24],
        soft: 4,
        start: 8,
        atoms: (n) => [[n, 1]],
        F: () => 0,
        note: "The weight sits at n and leaves the picture. Wherever you put the line, both answers go to 0 in the end. There is no limit, because no weight is left over for it.",
      },
    };
    const range = $("input");
    const plot = $(".plot");
    let kind = "point";
    let t = 0;
    const g = (x, h) => (x <= t ? 1 : x >= t + h ? 0 : 1 - (x - t) / h);
    // The mean of the soft question is an average of sharp ones.
    const softLimit = (k) => {
      const m = 40;
      let s = 0;
      for (let i = 0; i < m; i++) s += k.F(t + ((i + 0.5) / m) * k.soft);
      return s / m;
    };

    function draw() {
      const k = kinds[kind];
      const n = +range.value;
      const w = Math.max(280, plot.clientWidth || 700);
      const h = w < 520 ? 250 : 280;
      const [a, b] = k.span;
      const X = (x) => 8 + ((x - a) / (b - a)) * (w - 16);
      const Y = (v) => 168 - v * 150;
      const floor = h - 24;
      const atoms = k.atoms(n);
      let F = `M${X(a)} ${Y(0)}`;
      let sum = 0;
      for (const [x, p] of atoms) {
        if (x > b) break;
        const u = X(Math.max(a, x)).toFixed(1);
        F += `H${u}`;
        sum += p;
        F += `V${Y(sum).toFixed(1)}`;
      }
      F += `H${X(b)}`;
      let limit = "";
      if (kind === "point") limit = `M${X(a)} ${Y(0)}H${X(0)}V${Y(1)}H${X(b)}`;
      else
        for (let i = 0; i <= 160; i++)
          limit += (i ? "L" : "M") + X(a + (i / 160) * (b - a)).toFixed(1) + " " + Y(k.F(a + (i / 160) * (b - a))).toFixed(1);
      const heavy = Math.max(...atoms.map((d) => d[1]));
      const sticks = atoms
        .filter((d) => d[0] >= a && d[0] <= b)
        .map(([x, p]) => `M${X(x).toFixed(1)} ${floor}v${(-Math.max(1.5, (42 * p) / heavy ** 0.65)).toFixed(1)}`)
        .join("");
      const end = Math.min(b, t + k.soft);
      plot.setAttribute("viewBox", `0 0 ${w} ${h}`);
      plot.style.height = h + "px";
      plot.innerHTML =
        `<path class="grid" d="M${X(a)} ${Y(0)}H${X(b)}M${X(a)} ${Y(1)}H${X(b)}M${X(a)} ${floor}H${X(b)}"/>` +
        (kind === "away" ? "" : `<path class="fn" d="${limit}"/>`) +
        `<path class="now" d="${F}"/><path class="soft" d="M${X(a)} ${Y(1)}H${X(t)}L${X(end)} ${Y(g(end, k.soft))}H${X(b)}"/>` +
        `<path class="stick" d="${sticks}"/><path class="at" d="M${X(t)} 6V${floor}"/>` +
        `<text x="${X(a)}" y="${Y(1) - 5}">1</text><text x="${X(a)}" y="${Y(0) - 5}">0</text>` +
        (Math.abs(X(0) - X(t)) > 34 ? `<text x="${X(0)}" y="${h - 6}" text-anchor="middle">0</text>` : "") +
        `<text class="you" x="${X(t)}" y="${h - 6}" text-anchor="middle">${num(t, kind === "away" ? 1 : 2)}</text>`;
      const all = Array.from({ length: N }, (_, i) => {
        let [sharp, soft] = [0, 0];
        for (const [x, p] of k.atoms(i + 1)) {
          if (x <= t + 1e-12) sharp += p;
          soft += p * g(x, k.soft);
        }
        return [sharp, soft];
      });
      const goals = [k.F(t), softLimit(k)];
      const lines = box.querySelectorAll(".gauge");
      [0, 1].forEach((j) => {
        const fails = kind === "point" && j === 0 && t === 0;
        gauge(lines[j], {
          values: all.map((v) => v[j]),
          at: n - 1,
          now: all[n - 1][j],
          goal: goals[j],
          verdict: fails ? "stays at 0, not 1" : `goes to ${num(goals[j], 2)}`,
          good: !fails && kind !== "away",
        });
      });
      $(".n").textContent = n;
      $(".note").textContent = k.note;
    }
    pull(plot, (e) => {
      const r = plot.getBoundingClientRect();
      const [a, b] = kinds[kind].span;
      t = clamp(a + ((e.clientX - r.left - 8) / (r.width - 16)) * (b - a), a + 0.02 * (b - a), b - 0.04 * (b - a));
      if (kind === "point" && Math.abs(t) < 0.05) t = 0;
      draw();
    });
    range.addEventListener("input", draw);
    choose(box, "kind", (name) => {
      kind = name;
      t = kinds[name].start;
      draw();
    });
    runner($(".play"), range, draw, 110);
    new ResizeObserver(draw).observe(plot.parentNode);
    draw();
  }

  // ---------------------------------------------------------------- two laws of large numbers
  function large(box) {
    const $ = (s) => box.querySelector(s);
    const EPS = 0.2;
    const PATHS = 400;
    const SHOWN = 60;
    const LAST = 12;
    const canvas = $("canvas");
    const range = $("input");
    // Days at which the averages are kept: every day up to 50, then 40 for each power of ten.
    const days = [];
    for (let n = 1; n <= 50; n++) days.push(n);
    for (let e = Math.ceil(Math.log10(50) * 40 + 0.01); e <= LAST * 40; e++) days.push(Math.round(10 ** (e / 40)));
    const logs = days.map(Math.log10);
    const find = (n) => {
      let [a, b] = [0, days.length - 1];
      while (a < b) {
        const c = (a + b + 1) >> 1;
        if (days[c] <= n) a = c;
        else b = c - 1;
      }
      return a;
    };

    // For each path: the average on the kept days, the largest distance from 0 since the kept day before, and points to draw.
    const games = {
      coin(random) {
        const [V, M] = [[], []];
        let [S, k] = [0, 0];
        for (const n of days) {
          let far = 0;
          if (n <= 10000) {
            while (k < n) {
              k++;
              S += random() < 0.5 ? 1 : -1;
              far = Math.max(far, Math.abs(S) / k);
            }
          } else {
            // A sum of many coins is normal to very good accuracy.
            S += Math.sqrt(n - k) * Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
            k = n;
            far = Math.abs(S) / n;
          }
          V.push(S / n);
          M.push(far);
        }
        return { V, M };
      },
      jackpot(random) {
        const hits = [];
        for (let k = 3; k <= 1000; k++) if (random() < 1 / (k * Math.log(k))) hits.push(k);
        // No jackpot between day m and day t has the chance log m / log t, up to an error below 0.0001.
        const next = (m) => Math.ceil(Math.exp(Math.log(m) / (1 - random())));
        for (let m = next(1000); m <= 10 ** LAST; m = next(m)) hits.push(m);
        const [V, M, P] = [[], [], []];
        let [S, i, before] = [0, 0, 1];
        for (const n of days) {
          let far = Math.abs(S) / Math.min(n, before + 1);
          for (; i < hits.length && hits[i] <= n; i++) {
            const k = hits[i];
            P.push([Math.log10(k), S / k]);
            S += random() < 0.5 ? k : -k;
            P.push([Math.log10(k), S / k]);
            far = Math.max(far, Math.abs(S) / k);
          }
          P.push([Math.log10(n), S / n]);
          V.push(S / n);
          M.push(far);
          before = n;
        }
        return { V, M, P };
      },
      cauchy(random) {
        const [V, M] = [[], []];
        let [S, k] = [0, 0];
        for (const n of days) {
          // A sum of m Cauchy numbers has the distribution of m times one of them.
          S += (n - k) * Math.tan(Math.PI * (random() - 0.5));
          k = n;
          V.push(S / n);
          M.push(Math.abs(S) / n);
        }
        return { V, M };
      },
    };
    const words = {
      coin: ["goes to 0", "goes to 0", "Every day +1 or −1. Both laws hold. From some day on, a path stays in the band for ever."],
      jackpot: [
        "goes to 0",
        "never below ½",
        "On day k you win k or lose k with chance 1/(k log k), and otherwise nothing happens. Look at a single day, and nearly everybody is in the band. Look at a single path, and it is thrown out again and again.",
      ],
      cauchy: [
        "stays at 0.87",
        "stays near 1",
        "The daily result has the Cauchy distribution, which has no mean. After a million days the average is as wild as after one.",
      ],
    };
    let seed = 7;
    let game = "coin";
    let paths = [];
    let shares = [];
    const GRID = 24;
    const spot = (i) => 0.3 + (i / GRID) * 5.7;
    function share(e) {
      const n = Math.round(10 ** e);
      const [a, b] = [find(n), find(n * n)];
      let [now, later] = [0, 0];
      for (const p of paths) {
        now += Math.abs(p.V[a]) > EPS;
        later += p.next[a + 1] <= b;
      }
      return [now / PATHS, later / PATHS];
    }
    function play() {
      const random = dice(seed * 101 + game.length);
      paths = Array.from({ length: PATHS }, () => {
        const p = games[game](random);
        // The next kept day at which the path has been outside.
        p.next = new Array(days.length + 1).fill(Infinity);
        for (let i = days.length - 1; i >= 0; i--) p.next[i] = p.M[i] > EPS ? i : p.next[i + 1];
        return p;
      });
      shares = Array.from({ length: GRID + 1 }, (_, i) => share(spot(i)));
      draw();
    }
    const nice = (n) =>
      (n < 1e4
        ? n.toLocaleString("en-US")
        : n < 1e6
          ? Math.round(n / 1e3) + " thousand"
          : n < 1e9
            ? num(n / 1e6, n < 1e7 ? 1 : 0) + " million"
            : num(n / 1e9, n < 1e10 ? 1 : 0) + " billion"
      ).replace(".0 ", " ");

    function draw() {
      const w = Math.max(280, canvas.clientWidth || 700);
      const h = w < 520 ? 240 : 300;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.style.height = h + "px";
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const c = canvas.getContext("2d");
      const css = getComputedStyle(canvas);
      const colour = (name) => css.getPropertyValue(name).trim();
      c.scale(dpr, dpr);
      const X = (e) => 6 + (e / LAST) * (w - 12);
      const Y = (v) => (h - 24) / 2 - v * ((h - 24) / 2 / 1.25);
      const e0 = +range.value;
      const n = Math.round(10 ** e0);
      const en = Math.log10(n);
      c.save();
      c.beginPath();
      c.rect(0, 0, w, h - 24);
      c.clip();
      c.globalAlpha = 0.07;
      c.fillStyle = colour("--ink");
      c.fillRect(X(en), 0, X(2 * en) - X(en), h);
      c.globalAlpha = 0.17;
      c.fillStyle = colour("--accent");
      c.fillRect(0, Y(EPS), w, Y(-EPS) - Y(EPS));
      const trace = (p) => {
        c.beginPath();
        (p.P || p.V.map((v, i) => [logs[i], v])).forEach(([e, v], i) => c[i ? "lineTo" : "moveTo"](X(e), Y(clamp(v, -3, 3))));
        c.stroke();
      };
      c.lineJoin = "round";
      c.globalAlpha = game === "cauchy" ? 0.16 : 0.3;
      c.lineWidth = 1;
      c.strokeStyle = colour("--accent");
      for (let i = 1; i < SHOWN; i++) trace(paths[i]);
      c.globalAlpha = 1;
      c.lineWidth = 1.8;
      c.strokeStyle = colour("--clay");
      trace(paths[0]);
      c.restore();
      c.strokeStyle = colour("--clay");
      c.lineWidth = 1.4;
      c.setLineDash([4, 4]);
      c.beginPath();
      c.moveTo(X(en), 2);
      c.lineTo(X(en), h - 22);
      c.stroke();
      c.setLineDash([]);
      c.font = "12px " + css.fontFamily;
      c.textBaseline = "alphabetic";
      const ticks = [
        [0, "1"],
        [3, "10³"],
        [6, "10⁶"],
        [9, "10⁹"],
        [12, "10¹²"],
      ];
      const taken = [X(en), X(2 * en)];
      c.fillStyle = colour("--muted");
      for (const [e, name] of ticks) {
        if (taken.some((x) => Math.abs(x - X(e)) < 26)) continue;
        c.textAlign = e === 0 ? "left" : e === LAST ? "right" : "center";
        c.fillText(name, X(e), h - 6);
      }
      c.fillStyle = colour("--clay");
      c.textAlign = "center";
      c.font = "600 12px " + css.fontFamily;
      c.fillText("n", X(en), h - 6);
      if (X(2 * en) - X(en) > 16) c.fillText("n²", Math.min(w - 10, X(2 * en)), h - 6);
      const now = share(e0);
      const lines = box.querySelectorAll(".gauge");
      [0, 1].forEach((j) =>
        gauge(lines[j], {
          values: shares.map((s) => s[j]),
          at: ((e0 - 0.3) / 5.7) * GRID,
          now: now[j],
          goal: j === 1 && game === "jackpot" ? 0.5 : undefined,
          text: Math.round(100 * now[j]) + "%",
          verdict: words[game][j],
          good: words[game][j] === "goes to 0",
        })
      );
      $(".n").textContent = nice(n);
      $(".note").textContent = words[game][2];
    }
    pull(canvas, (e) => {
      const r = canvas.getBoundingClientRect();
      range.value = clamp(((e.clientX - r.left - 6) / (r.width - 12)) * LAST, 0.3, 6);
      draw();
    });
    range.addEventListener("input", draw);
    choose(box, "game", (name) => {
      game = name;
      play();
    });
    $(".again").addEventListener("click", () => {
      seed++;
      play();
    });
    new ResizeObserver(() => paths.length && draw()).observe(canvas.parentNode);
    new MutationObserver(() => paths.length && draw()).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    // The paths take a moment to compute, so wait until the reader is near.
    const eye = new IntersectionObserver(
      (list) => {
        if (!list.some((e) => e.isIntersecting)) return;
        eye.disconnect();
        play();
      },
      { rootMargin: "900px" }
    );
    eye.observe(box);
  }

  // ---------------------------------------------------------------- the law of small numbers
  function small(box) {
    const $ = (s) => box.querySelector(s);
    const [tries, rate] = box.querySelectorAll("input");
    const plot = $(".plot");
    const horses = $(".horses");
    const KICKS = [109, 65, 22, 3, 1];
    const ROWS = 16;
    const sizes = Array.from({ length: 20 }, (_, i) => i + 1);
    for (let i = 1; sizes[sizes.length - 1] < 2000; i++) sizes.push(Math.min(2000, Math.round(20 * 1.12 ** i)));
    tries.max = sizes.length - 1;
    let shown = false;
    // Points in the strip [0, 1] × [0, 60], one per unit of area on average. A place is hit if a point lies above it below the
    // height −n log(1 − λ/n). That has the chance λ/n, and the places are independent. So all n can use the same points.
    const random = dice(21);
    const rows = Array.from({ length: ROWS }, () => {
      const list = [];
      for (let y = -Math.log(1 - random()); y < 60; y -= Math.log(1 - random())) list.push([random(), y]);
      return list;
    });
    const poisson = (l, k) => {
      let p = Math.exp(-l);
      for (let i = 1; i <= k; i++) p *= l / i;
      return p;
    };
    const binomial = (n, p, k) => {
      if (k > n) return 0;
      let s = (n - k) * Math.log1p(-p);
      for (let i = 1; i <= k; i++) s += Math.log(((n - k + i) / i) * p);
      return Math.exp(s);
    };
    const gap = (n, l) => {
      let [s, rest] = [0, 1];
      for (let k = 0; k <= 60; k++) {
        const q = poisson(l, k);
        rest -= q;
        s += Math.abs(binomial(n, l / n, k) - q);
      }
      return (s + Math.max(0, rest)) / 2;
    };

    function draw() {
      const l = +rate.value;
      const first = sizes.findIndex((n) => n > l);
      if (+tries.value < first) tries.value = first;
      const n = sizes[+tries.value];
      const p = l / n;
      const w = Math.max(280, plot.clientWidth || 700);
      const narrow = w < 520;
      const left = narrow ? w : w * 0.5 - 14;
      const line = 13;
      const stripTop = 18;
      const barTop = narrow ? stripTop + ROWS * line + 34 : 18;
      const base = barTop + (narrow ? 176 : ROWS * line);
      const h = base + 24;
      const height = -n * Math.log1p(-p);
      let s = `<text x="0" y="11">${ROWS} experiments, hits</text><text x="${left}" y="11" text-anchor="end">K</text>`;
      let settled = 0;
      const wide = left - 26;
      let blocks = "";
      rows.forEach((row, r) => {
        const y = stripTop + r * line;
        const places = new Set(row.filter((d) => d[1] < height).map((d) => Math.floor(d[0] * n)));
        s += `<path class="grid" d="M0 ${y + line - 2}H${wide}"/>`;
        const size = Math.max(2.4, (wide / n) * 0.92);
        for (const j of places)
          blocks += `M${clamp(((j + 0.5) / n) * wide - size / 2, 0, wide - size).toFixed(1)} ${y}h${size.toFixed(1)}v${line - 3}h${(-size).toFixed(1)}Z`;
        const limit = row.filter((d) => d[1] < l).length;
        settled += places.size === limit;
        s += `<text x="${left}" y="${y + line - 2}" text-anchor="end" class="count">${places.size}</text>`;
      });
      s += `<path class="hit" d="${blocks}"/>`;
      const from = narrow ? 0 : w * 0.5 + 14;
      const kmax = Math.max(5, Math.ceil(l + 3.6 * Math.sqrt(l)));
      const step = (w - from) / (kmax + 1);
      const kicks = shown && l === 0.61;
      const top = Math.max(...Array.from({ length: kmax + 1 }, (_, k) => Math.max(poisson(l, k), binomial(n, p, k)))) * 1.08;
      const Y = (v) => base - (v / top) * (base - barTop);
      s += `<path class="grid" d="M${from} ${base}H${w}"/><text x="${from}" y="11">${narrow ? "" : "chance of each K"}</text>`;
      if (narrow) s += `<text x="0" y="${barTop - 12}">chance of each K</text>`;
      let dots = "";
      for (let k = 0; k <= kmax; k++) {
        const x = from + (k + 0.5) * step;
        s += `<rect class="bar" x="${(x - step * 0.36).toFixed(1)}" width="${(step * 0.72).toFixed(1)}" y="${Y(binomial(n, p, k)).toFixed(1)}" height="${(base - Y(binomial(n, p, k))).toFixed(1)}"/>`;
        if (step > 17 || k % 2 === 0) s += `<text x="${x}" y="${h - 6}" text-anchor="middle">${k}</text>`;
        dots += `<circle class="limit" cx="${x}" cy="${Y(poisson(l, k)).toFixed(1)}" r="4.5"/>`;
        if (kicks && k < 5) dots += `<path class="kick" d="M${x - step * 0.42} ${Y(KICKS[k] / 200).toFixed(1)}h${step * 0.84}"/>`;
      }
      plot.setAttribute("viewBox", `0 0 ${w} ${h}`);
      plot.style.height = h + "px";
      plot.innerHTML = s + dots;
      const lines = box.querySelectorAll(".gauge");
      const list = sizes.slice(first);
      gauge(lines[0], {
        values: list.map((m) => (1 - l / m) ** m),
        at: +tries.value - first,
        now: (1 - p) ** n,
        goal: Math.exp(-l),
        verdict: `goes to ${num(Math.exp(-l), 3)}`,
        good: true,
      });
      gauge(lines[1], { values: list.map((m) => gap(m, l)), at: +tries.value - first, now: gap(n, l), verdict: "goes to 0", good: true });
      $(".n").textContent = n.toLocaleString("en-US");
      $(".l").textContent = l.toFixed(2);
      const who =
        settled === ROWS ? `All ${ROWS} rows have` : settled === 1 ? `One of the ${ROWS} rows has` : `${settled || "None"} of the ${ROWS} rows have`;
      const chance = p >= 0.01 ? num(p, 2) : p.toPrecision(1);
      const note = [
        `Every experiment has ${n.toLocaleString("en-US")} ${n === 1 ? "try" : "tries"}, each with chance ${chance}.`,
        `${who} the count that they will have in the limit.`,
      ];
      if (kicks) note.push("The short lines are the horse kicks.");
      $(".note").textContent = note.join(" ");
      horses.setAttribute("aria-pressed", String(kicks));
    }
    tries.addEventListener("input", draw);
    rate.addEventListener("input", draw);
    horses.addEventListener("click", () => {
      shown = !(shown && +rate.value === 0.61);
      if (shown) rate.value = 0.61;
      draw();
    });
    runner($(".play"), tries, draw, 130);
    new ResizeObserver(draw).observe(plot.parentNode);
    draw();
  }

  const start = (id, lab) => {
    const box = document.getElementById(id);
    if (box) lab(box);
  };
  start("cd-lab", distribution);
  start("ll-lab", large);
  start("ls-lab", small);
})();
