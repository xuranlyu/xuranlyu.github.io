// Sixteen distributions with their real data, the limits that join them, and fits for the reader’s own numbers.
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

  const root = document.getElementById("distributions-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const { PI, exp, log, sqrt, abs, round, floor, min, max, pow } = Math;

  // ---------- the mathematics ----------
  const LG = [
    676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6,
    1.5056327351493116e-7,
  ];
  function lgamma(z) {
    if (z < 0.5) return log(PI / Math.sin(PI * z)) - lgamma(1 - z);
    z -= 1;
    let x = 0.99999999999980993;
    LG.forEach((c, i) => (x += c / (z + i + 1)));
    const t = z + 7.5;
    return 0.5 * log(2 * PI) + (z + 0.5) * log(t) - t + log(x);
  }
  const lchoose = (n, k) => lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1);
  const lbeta = (a, b) => lgamma(a) + lgamma(b) - lgamma(a + b);
  // The share of a gamma variable of shape a below x, and of a beta variable below x.
  function gammaP(a, x) {
    if (x <= 0) return 0;
    const front = exp(-x + a * log(x) - lgamma(a));
    if (x < a + 1) {
      let term = 1 / a;
      let sum = term;
      for (let n = 1; n < 1000 && term > sum * 1e-15; n++) sum += term *= x / (a + n);
      return sum * front;
    }
    let b = x + 1 - a;
    let c = 1e300;
    let d = 1 / b;
    let h = d;
    for (let i = 1; i < 1000; i++) {
      const an = -i * (i - a);
      b += 2;
      d = 1 / (an * d + b || 1e-300);
      c = b + an / c || 1e-300;
      h *= d * c;
      if (abs(d * c - 1) < 1e-15) break;
    }
    return 1 - front * h;
  }
  function betaP(a, b, x) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    if (x > (a + 1) / (a + b + 2)) return 1 - betaP(b, a, 1 - x);
    let c = 1;
    let d = 1 / (1 - ((a + b) * x) / (a + 1) || 1e-300);
    let h = d;
    for (let m = 1; m < 500; m++) {
      const u = (m * (b - m) * x) / ((a + 2 * m - 1) * (a + 2 * m));
      d = 1 / (1 + u * d || 1e-300);
      c = 1 + u / c || 1e-300;
      h *= d * c;
      const v = (-(a + m) * (a + b + m) * x) / ((a + 2 * m) * (a + 2 * m + 1));
      d = 1 / (1 + v * d || 1e-300);
      c = 1 + v / c || 1e-300;
      h *= d * c;
      if (abs(d * c - 1) < 1e-15) break;
    }
    return (exp(a * log(x) + b * log(1 - x) - lbeta(a, b)) / a) * h;
  }
  const phi = (z) => (z > 0 ? 1 - phi(-z) : z === 0 ? 0.5 : 0.5 * (1 - gammaP(0.5, (z * z) / 2)));

  const pdf = {
    uniform: (x, a, b) => (x >= a && x <= b ? 1 / (b - a) : 0),
    normal: (x, m, s) => exp(-0.5 * ((x - m) / s) ** 2) / (s * sqrt(2 * PI)),
    exponential: (x, m) => (x < 0 ? 0 : exp(-x / m) / m),
    gamma: (x, k, t) => (x < 0 || (x === 0 && k !== 1) ? 0 : exp((k - 1) * (x ? log(x / t) : 0) - x / t - lgamma(k)) / t),
    chisq: (x, v) => pdf.gamma(x, v / 2, 2),
    t: (x, v, m = 0, s = 1) => exp(lgamma((v + 1) / 2) - lgamma(v / 2) - ((v + 1) / 2) * log(1 + ((x - m) / s) ** 2 / v)) / (s * sqrt(v * PI)),
    cauchy: (x, m, g) => 1 / (PI * g * (1 + ((x - m) / g) ** 2)),
    lognormal: (x, m, s) => (x <= 0 ? 0 : pdf.normal(log(x), m, s) / x),
    pareto: (x, a, m) => (x < m ? 0 : (a / m) * pow(x / m, -a - 1)),
    gumbel: (x, m, b) => exp(-(x - m) / b - exp(-(x - m) / b)) / b,
    weibull: (x, k, s) => (x < 0 ? 0 : (k / s) * pow(x / s, k - 1) * exp(-pow(x / s, k))),
    wigner: (x) => (x < 0 ? 0 : (32 / PI ** 2) * x * x * exp((-4 * x * x) / PI)),
  };
  const pmf = {
    binomial: (k, n, p) => (k < 0 || k > n ? 0 : exp(lchoose(n, k) + k * log(p) + (n - k) * log(1 - p))),
    poisson: (k, m) => (k < 0 ? 0 : exp(k * log(m) - m - lgamma(k + 1))),
    negbin: (k, r, m) => (k < 0 ? 0 : exp(lgamma(k + r) - lgamma(r) - lgamma(k + 1) + r * log(r / (r + m)) + k * log(m / (r + m)))),
    betabin: (k, n, a, b) => (k < 0 || k > n ? 0 : exp(lchoose(n, k) + lbeta(k + a, n - k + b) - lbeta(a, b))),
  };
  const cdf = {
    uniform: (x, a, b) => min(1, max(0, (x - a) / (b - a))),
    normal: (x, m, s) => phi((x - m) / s),
    exponential: (x, m) => (x < 0 ? 0 : 1 - exp(-x / m)),
    gamma: (x, k, t) => gammaP(k, x / t),
    chisq: (x, v) => gammaP(v / 2, x / 2),
    t: (x, v, m = 0, s = 1) => {
      const z = (x - m) / s;
      const tail = 0.5 * betaP(v / 2, 0.5, v / (v + z * z));
      return z > 0 ? 1 - tail : tail;
    },
    cauchy: (x, m, g) => 0.5 + Math.atan((x - m) / g) / PI,
    lognormal: (x, m, s) => (x <= 0 ? 0 : phi((log(x) - m) / s)),
    pareto: (x, a, m) => (x < m ? 0 : 1 - pow(m / x, a)),
    gumbel: (x, m, b) => exp(-exp(-(x - m) / b)),
    weibull: (x, k, s) => (x < 0 ? 0 : 1 - exp(-pow(x / s, k))),
  };
  const step = (f) => (x) => f(round(x));
  const mix = (a, b, t) => a + (b - a) * t;
  const grow = (a, b, t) => a * pow(b / a, t);
  const LN10 = Math.LN10;
  // One formula for three nodes: uniform at -1, exponential at 0, Pareto above 0.
  const tail = (x, xi) => (x < 0 ? 0 : abs(xi) < 1e-6 ? exp(-x) : 1 + xi * x <= 0 ? 0 : pow(1 + xi * x, -1 / xi - 1));
  // Sums of m uniform numbers, by repeated averaging over a window.
  const sums = [];
  function sumOfUniforms(m) {
    const H = 200;
    if (!sums.length) {
      let f = new Float64Array(12 * H + 1).fill(0).map((_, i) => (i <= H ? 1 : 0));
      f[0] = f[H] = 0.5;
      sums.push(f);
      for (let k = 2; k <= 12; k++) {
        const g = new Float64Array(12 * H + 1);
        let run = 0;
        for (let i = 1; i <= 12 * H; i++) {
          run += (f[i] + f[i - 1]) / 2 / H;
          if (i > H) run -= (f[i - H] + f[i - H - 1]) / 2 / H;
          g[i] = run;
        }
        sums.push(g);
        f = g;
      }
    }
    return (z) => {
      const sd = sqrt(m / 12);
      const x = (z * sd + m / 2) * H;
      const i = floor(x);
      if (i < 0 || i >= 12 * H) return 0;
      return sd * mix(sums[m - 1][i], sums[m - 1][i + 1], x - i);
    };
  }

  const num = (v, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const sig = (v) => (v === 0 ? "0" : abs(v) >= 1000 ? num(round(v)) : String(Number(v.toPrecision(3))));
  const chance = (p) =>
    p >= 0.01 ? `${round(100 * p)} in 100` : p > 1e-9 ? `1 in ${num(Number((1 / p).toPrecision(2)))}` : "less than 1 in a billion";

  // ---------- the sixteen nodes ----------
  let data = null;
  const NODES = {};
  const counts = (c, from = 0) => c.map((v, i) => ({ a: from + i - 0.5, b: from + i + 0.5, c: v }));
  const bins = (c, lo, w) => c.map((v, i) => ({ a: lo + i * w, b: lo + (i + 1) * w, c: v }));
  function histogram(values, lo, hi, w) {
    const c = new Array(round((hi - lo) / w)).fill(0);
    let out = 0;
    values.forEach((v) => (v >= lo && v < hi ? c[min(c.length - 1, floor((v - lo) / w + 1e-9))]++ : out++));
    return { bars: bins(c, lo, w), out };
  }
  const powers = (list) => list.map((v) => [Math.log10(v), v >= 1e6 ? v / 1e6 + "M" : v >= 1e3 ? v / 1e3 + "k" : String(v)]);

  // Student’s cards: 3,000 heights, shuffled and dealt out in hands of four.
  function deal(random) {
    const cards = [];
    data.cards.inch.forEach((x, i) => cards.push(...new Array(data.cards.c[i]).fill(x)));
    const mean = cards.reduce((a, b) => a + b, 0) / cards.length;
    for (let i = cards.length - 1; i > 0; i--) {
      const j = floor(random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    const ts = [];
    let flat = 0;
    for (let i = 0; i < 3000; i += 4) {
      const h = cards.slice(i, i + 4);
      const m = (h[0] + h[1] + h[2] + h[3]) / 4;
      const s = sqrt(h.reduce((a, x) => a + (x - m) ** 2, 0) / 3);
      if (s < 1e-9) flat++;
      else ts.push((m - mean) / (s / 2));
    }
    const { bars, out } = histogram(ts, -8.5, 8.5, 1);
    return { bars, n: 750, out: out + flat, far: flat + ts.filter((t) => abs(t) > 3).length };
  }
  function seeded(a) {
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function build() {
    const d = data;
    const sum = (c) => c.reduce((a, b) => a + b, 0);
    const node = (id, o) => (NODES[id] = { id, now: 0, ...o, par: o.sets[0].par.slice() });
    node("binomial", {
      name: "Binomial",
      at: [2.7, 0.55],
      tall: [3.3, 1.75],
      discrete: true,
      view: [-0.6, 12.6],
      axis: "dice that show a five or a six",
      sliders: [["chance p", 0.3, 0.37, 0.0001, 4]],
      f: ([p]) => step((k) => pmf.binomial(k, 12, abs(p - 1 / 3) < 6e-5 ? 1 / 3 : p)),
      test: 10,
      sets: [
        {
          name: "Weldon, 1894",
          par: [d.dice.p],
          bars: counts(d.dice.c.concat(0, 0)),
          text: "26,306 throws of twelve dice, counted for Raphael Weldon. The last bar stands for ten or more.",
        },
        {
          name: "A machine, 2009",
          par: [0.334296],
          bars: counts(d.dice.labby),
          text: "The same game again, 26,306 throws, with dice shaken by a machine and read by a camera (Zacariah Labby).",
        },
      ],
    });
    node("betabin", {
      name: "Beta-binomial",
      at: [0.75, 0.55],
      tall: [1.35, 0.6],
      discrete: true,
      view: [-0.6, 12.6],
      axis: "boys among twelve children",
      sliders: [["spread of p", 0.001, 0.12, 0.001, 3]],
      f: ([s]) => {
        const p = d.saxony.a / (d.saxony.a + d.saxony.b);
        const w = (p * (1 - p)) / s ** 2 - 1;
        return step((k) => pmf.betabin(k, 12, p * w, (1 - p) * w));
      },
      ghost: ["binomial", step((k) => pmf.binomial(k, 12, d.saxony.p))],
      test: 12,
      sets: [
        {
          par: [0.061],
          bars: counts(d.saxony.c),
          text: "6,115 families in Saxony with twelve children, 1876 to 1885. If every birth had the same chance, 3 of them would have had only boys or only girls. There were 10.",
        },
      ],
    });
    node("poisson", {
      name: "Poisson",
      at: [5.2, 0.55],
      tall: [6.1, 0.6],
      discrete: true,
      view: [-0.6, 6.6],
      axis: "men killed by a horse in one corps in one year",
      sliders: [["mean", 0.2, 1.5, 0.01, 2]],
      f: ([m]) => step((k) => pmf.poisson(k, m)),
      test: 6,
      small: 1,
      sets: [
        {
          par: [d.horse.lam],
          bars: counts(d.horse.c.concat(0, 0)),
          text: "Ten corps of the Prussian army over twenty years, 1875 to 1894: 122 deaths in 200 corps-years (Bortkiewicz, 1898).",
        },
      ],
    });
    node("negbin", {
      name: "Negative binomial",
      at: [7.7, 0.55],
      tall: [8.8, 1.5],
      discrete: true,
      view: [-0.6, 8.6],
      axis: "times the word “may” occurs in a passage",
      sliders: [["spread of the rate, %", 5, 150, 1, 0]],
      f: ([s]) => step((k) => pmf.negbin(k, 1e4 / s ** 2, d.may.mu)),
      ghost: ["Poisson", step((k) => pmf.poisson(k, d.may.mu))],
      test: 6,
      small: 1,
      sets: [
        {
          par: [round(100 / sqrt(d.may.r))],
          bars: counts(d.may.c.concat(0, 0)),
          text: "262 passages of the Federalist Papers, counted by Mosteller and Wallace. The word comes in clusters, because the rate depends on the subject.",
        },
      ],
    });
    node("normal", {
      name: "Normal",
      at: [2.7, 2.35],
      tall: [2.6, 4.2],
      view: [32, 49],
      axis: "chest, in inches",
      sliders: [
        ["mean", 38, 42, 0.01, 2],
        ["spread", 1, 4, 0.01, 2],
      ],
      f:
        ([m, s]) =>
        (x) =>
          pdf.normal(x, m, s),
      F:
        ([m, s]) =>
        (x) =>
          cdf.normal(x, m, s),
      test: 15,
      sets: [
        {
          name: "Corrected",
          par: [d.chest.mu, d.chest.sd],
          bars: counts(d.chest.c, 33),
          text: "5,732 Scottish soldiers, from a medical journal of 1817, as Stephen Stigler counted them again.",
        },
        {
          name: "As Quetelet had it",
          par: [39.8319, 2.029],
          bars: counts([3, 18, 81, 185, 420, 749, 1073, 1079, 934, 658, 370, 92, 50, 21, 4, 1], 33),
          text: "Quetelet’s own table of 1846, with 5,738 soldiers and a few mistakes in copying. Look at 43 and 44 inches.",
        },
      ],
    });
    node("uniform", {
      name: "Uniform",
      at: [4.6, 1.85],
      tall: [5.0, 3.65],
      view: [-0.15, 1.15],
      axis: "hash of the block, divided by its target",
      sliders: [],
      f: () => (x) => pdf.uniform(x, 0, 1),
      F: () => (x) => cdf.uniform(x, 0, 1),
      test: 49,
      sets: [
        {
          par: [],
          bars: bins(d.uniform.c, 0, 0.02),
          text: "The first 927,360 blocks of Bitcoin. Nobody can aim, so every value below the target is as likely as any other.",
        },
      ],
    });
    node("exponential", {
      name: "Exponential",
      at: [6.5, 2.35],
      tall: [7.4, 4.6],
      view: [0, 70],
      axis: "minutes between two blocks",
      sliders: [["mean", 5, 16, 0.01, 2]],
      f:
        ([m]) =>
        (x) =>
          pdf.exponential(x, m),
      F:
        ([m]) =>
        (x) =>
          cdf.exponential(x, m),
      sets: [
        {
          par: [d.wait.mean],
          bars: bins(d.wait.c, 0, 1),
          n: d.wait.n,
          text: `${num(d.wait.n)} waits between blocks of Bitcoin in 2024. The longest was ${round(d.wait.max)} minutes.`,
        },
      ],
    });
    node("gamma", {
      name: "Gamma",
      at: [4.6, 3.55],
      tall: [4.9, 5.9],
      view: [0, 180],
      axis: "minutes until six more blocks",
      sliders: [
        ["shape k", 1, 12, 0.01, 2],
        ["scale", 4, 16, 0.01, 2],
      ],
      f:
        ([k, t]) =>
        (x) =>
          pdf.gamma(x, k, t),
      F:
        ([k, t]) =>
        (x) =>
          cdf.gamma(x, k, t),
      sets: [
        {
          par: [d.six.k, d.six.th],
          bars: bins(d.six.c, 0, 4),
          n: d.six.n,
          text: `How long a careful shop waits for six blocks, ${num(d.six.n)} times in 2024. Nobody told the fit that it was six. It says ${d.six.k.toFixed(1)}.`,
        },
      ],
    });
    node("chisq", {
      name: "Chi-squared",
      at: [2.9, 4.5],
      tall: [3.2, 7.6],
      view: [0, 45],
      axis: "χ²",
      sliders: [["degrees of freedom", 1, 30, 1, 0]],
      f:
        ([v]) =>
        (x) =>
          min(pdf.chisq(x, v), 0.6),
      F:
        ([v]) =>
        (x) =>
          cdf.chisq(x, v),
      sets: [
        {
          name: "927,360 tests",
          par: [15],
          bars: d.digits.c.map((c, i) => ({ a: 0.8 * i - 0.4, b: 0.8 * i + 0.4, c })),
          n: d.digits.n,
          text: "One test for each block of Bitcoin: are the sixteen digits equally common in the last forty places of its hash?",
        },
        {
          name: "Weldon’s dice",
          par: [10],
          bars: [],
          n: 1,
          marks: [
            [35.49, "Weldon’s dice, 35.5"],
            [5.62, "the machine, 5.6"],
          ],
          text: "The distance between the dice and fair dice, by Pearson’s recipe of 1900. Fair dice fall under the curve.",
        },
      ],
    });
    node("t", {
      name: "Student’s t",
      at: [0.95, 3.45],
      tall: [1.25, 6.0],
      view: [-8.5, 8.5],
      axis: "error of the average, in its own standard errors",
      sliders: [["degrees of freedom", 1, 30, 1, 0]],
      f:
        ([v]) =>
        (x) =>
          pdf.t(x, v),
      F:
        ([v]) =>
        (x) =>
          cdf.t(x, v),
      ghost: ["normal", (x) => pdf.normal(x, 0, 1)],
      button: ["Deal the cards again", () => Object.assign(NODES.t.sets[0], deal(Math.random))],
      sets: [
        {
          par: [3],
          ...deal(seeded(1908)),
          text: "The heights of 3,000 criminals, which Student wrote on cards. Your browser shuffles them and deals 750 hands of four.",
        },
      ],
    });
    node("cauchy", {
      name: "Cauchy",
      at: [0.85, 4.75],
      tall: [1.25, 8.7],
      view: [66, 116],
      axis: "mass of the two muons, in GeV",
      sliders: [
        ["centre", 86, 96, 0.01, 2],
        ["half width", 0.8, 6, 0.01, 2],
      ],
      f:
        ([m, g]) =>
        (x) =>
          pdf.cauchy(x, m, g) / (cdf.cauchy(120, m, g) - cdf.cauchy(60, m, g)),
      ghost: ["normal", (x) => pdf.normal(x, 90.36, 3.566)],
      sets: [
        {
          par: [d.z.x0, d.z.g],
          bars: bins(d.z.c, 60, 0.5),
          n: d.z.n,
          text: `${num(d.z.n)} collisions in the CMS detector at CERN in 2011 with two muons coming out. The peak is the Z boson.`,
        },
      ],
    });
    node("lognormal", {
      name: "Log-normal",
      at: [0.75, 2.1],
      tall: [1.15, 2.95],
      view: [1.5, 7.3],
      axis: "people in a county, each step ten times more",
      ticks: powers([100, 1e3, 1e4, 1e5, 1e6, 1e7]),
      sliders: [
        ["median, in k", 5, 100, 0.1, 1],
        ["spread of the log", 0.6, 2.5, 0.01, 2],
      ],
      f:
        ([m, s]) =>
        (u) =>
          pdf.normal(u, Math.log10(1000 * m), s / LN10),
      F:
        ([m, s]) =>
        (u) =>
          cdf.normal(u, Math.log10(1000 * m), s / LN10),
      sets: [
        {
          par: [exp(d.county.mu) / 1000, d.county.s],
          bars: bins(d.county.c, d.county.lo, 0.25),
          n: d.county.n,
          text: "All 3,142 counties of the United States in 2010, from 82 people in Loving County, Texas, to 9.8 million in Los Angeles.",
        },
      ],
    });
    const cut = Math.log10(2);
    node("pareto", {
      name: "Pareto",
      at: [6.6, 4.5],
      tall: [5.5, 8.9],
      view: [0.2, 2.6],
      axis: "loss in millions of kroner, each step a multiple",
      ticks: powers([2, 5, 10, 20, 50, 100, 200]),
      sliders: [["tail index α", 0.6, 3, 0.01, 2]],
      f:
        ([a]) =>
        (u) =>
          u < cut ? 0 : a * LN10 * exp(-a * LN10 * (u - cut)),
      F:
        ([a]) =>
        (u) =>
          u < cut ? 0 : 1 - exp(-a * LN10 * (u - cut)),
      sets: [
        {
          par: [d.fire.alpha],
          ...histogram(
            d.fire.x.map((x) => Math.log10(x)),
            cut,
            cut + 2.2,
            0.1
          ),
          n: d.fire.x.length,
          text: `The ${d.fire.x.length} fires in Denmark from 1980 to 1990 that cost more than two million kroner. The largest cost 263 million.`,
        },
      ],
    });
    node("gumbel", {
      name: "Gumbel",
      at: [8.9, 3.75],
      tall: [7.7, 8.3],
      view: [3.4, 4.9],
      axis: "highest sea level of the year at Port Pirie, in metres",
      sliders: [
        ["mode", 3.6, 4.2, 0.001, 3],
        ["spread", 0.08, 0.5, 0.001, 3],
      ],
      f:
        ([m, b]) =>
        (x) =>
          pdf.gumbel(x, m, b),
      F:
        ([m, b]) =>
        (x) =>
          cdf.gumbel(x, m, b),
      sets: [
        {
          par: [d.tide.mu, d.tide.b],
          ...histogram(
            d.tide.x.map((x) => x + 1e-6),
            3.5,
            4.8,
            0.1
          ),
          text: "Only the highest sea level of each year counts here, 65 of them from 1923 to 1987, at a harbour in South Australia.",
        },
      ],
    });
    node("weibull", {
      name: "Weibull",
      at: [9.2, 1.1],
      tall: [8.95, 3.2],
      view: [0, 34],
      axis: "wind, average of the day, in knots",
      sliders: [
        ["shape k", 1, 4, 0.01, 2],
        ["scale", 6, 20, 0.01, 2],
      ],
      f:
        ([k, s]) =>
        (x) =>
          pdf.weibull(x, k, s),
      F:
        ([k, s]) =>
        (x) =>
          cdf.weibull(x, k, s),
      sets: [
        {
          par: [d.wind.k, d.wind.s],
          bars: bins(d.wind.c, 0, 1),
          n: d.wind.n,
          text: `The wind on Valentia, an island at the south-west end of Ireland, on ${num(d.wind.n)} days from 1961 to 1978.`,
        },
      ],
    });
    node("wigner", {
      name: "Wigner",
      at: [9.2, 2.4],
      tall: [8.95, 6.5],
      view: [0, 3.1],
      axis: "gap to the next zero, where 1 is the average",
      sliders: [],
      f: () => (x) => pdf.wigner(x),
      ghost: ["exponential", (x) => exp(-x)],
      sets: [
        {
          par: [],
          bars: bins(d.zeta.c, 0, 0.08),
          n: d.zeta.n,
          text: "The gaps between the first 100,000 zeros of Riemann’s zeta function, which I computed for this page.",
        },
      ],
    });
    Object.values(NODES).forEach((q) => q.sets.forEach((s) => ((s.fit = s.par.slice()), (s.n ??= sum(s.bars.map((b) => b.c))))));
  }

  // ---------- the roads: s runs from 0 at the first node to 1 at the second ----------
  const ROADS = [
    [
      "exponential",
      "gamma",
      "add waits",
      (s) => {
        const k = mix(1, 6.1, s);
        return { view: [0, mix(7, 18.5, s)], f: (x) => pdf.gamma(x, k, 1), say: `${k.toFixed(1)} waits` };
      },
    ],
    [
      "binomial",
      "poisson",
      "many tries, small chance",
      (s) => {
        const n = round(grow(12, 480, s));
        const m = mix(4.05, 0.61, s);
        return { view: [-0.6, mix(12.6, 6.6, s)], f: step((k) => pmf.binomial(k, n, m / n)), say: `n = ${n}, p = ${(m / n).toFixed(4)}` };
      },
    ],
    [
      "binomial",
      "normal",
      "many tries",
      (s) => {
        const n = round(grow(12, 600, s));
        const m = n * 0.3377;
        const w = 4.2 * sqrt(m * 0.6623);
        return { view: [m - w, m + w], f: step((k) => pmf.binomial(k, n, 0.3377)), say: `${n} dice` };
      },
    ],
    [
      "binomial",
      "betabin",
      "let the chance vary",
      (s) => {
        const p = mix(0.3377, 0.5192, s);
        const e = max(0.0015, 0.0612 * s);
        const w = (p * (1 - p)) / e ** 2 - 1;
        return { view: [-0.6, 12.6], f: step((k) => pmf.betabin(k, 12, p * w, (1 - p) * w)), say: `p = ${p.toFixed(2)} ± ${e.toFixed(3)}` };
      },
    ],
    [
      "poisson",
      "negbin",
      "let the rate vary",
      (s) => {
        const r = grow(300, 1.19, s);
        return {
          view: [-0.6, mix(6.6, 8.6, s)],
          f: step((k) => pmf.negbin(k, r, mix(0.61, 0.656, s))),
          say: `the rate varies by ${round(100 / sqrt(r))}%`,
        };
      },
    ],
    [
      "poisson",
      "normal",
      "large mean",
      (s) => {
        const m = grow(0.61, 100, s);
        const w = 4.2 * sqrt(m);
        return { view: [m - w, m + w], f: step((k) => pmf.poisson(k, m)), say: `mean ${sig(m)}` };
      },
    ],
    [
      "poisson",
      "exponential",
      "time the gaps",
      (s) => {
        const h = grow(1, 0.02, s);
        return {
          view: [mix(-0.3, 0, s), mix(6.6, 7, s)],
          f: (x) => (x < 0 ? 0 : ((1 - exp(-h)) / h) * exp(-h * floor(x / h))),
          say: `${sig(1 / h)} ticks in an average wait`,
        };
      },
    ],
    [
      "uniform",
      "exponential",
      "take −log",
      (s) => {
        const xi = s - 1;
        return { view: [mix(-0.15, 0, s), mix(1.15, 7, s * s)], f: (x) => tail(x, xi), say: `ξ = ${xi.toFixed(2)}` };
      },
    ],
    [
      "exponential",
      "pareto",
      "take e to the power",
      (s) => {
        const xi = 0.73 * s;
        return { view: [0, 7], f: (x) => tail(x, xi), say: `ξ = ${xi.toFixed(2)}` };
      },
    ],
    [
      "uniform",
      "normal",
      "add them up",
      (s) => {
        const m = min(12, 1 + floor(s * 12));
        const w = mix(2.2, 4.2, min(1, s * 2));
        return { view: [-w, w], f: sumOfUniforms(m), say: m === 1 ? "one number" : `${m} numbers added` };
      },
    ],
    [
      "gamma",
      "normal",
      "add many more",
      (s) => {
        const k = grow(6.1, 200, s);
        const w = 4 * sqrt(k);
        return { view: [mix(0, k - w, min(1, 3 * s)), k + mix(12.4, w, min(1, 3 * s))], f: (x) => pdf.gamma(x, k, 1), say: `${round(k)} waits` };
      },
    ],
    [
      "gamma",
      "chisq",
      "shape ν/2, scale 2",
      (s) => {
        const k = mix(6.1, 7.5, s);
        const t = mix(9.7, 2, s);
        return { view: [0, mix(180, 45, s)], f: (x) => pdf.gamma(x, k, t), say: `shape ${k.toFixed(1)}, scale ${t.toFixed(1)}` };
      },
    ],
    [
      "normal",
      "chisq",
      "add squares",
      (s) => {
        const v = mix(1, 15, s);
        return { view: [0, mix(9, 45, s)], f: (x) => min(pdf.chisq(max(x, 1e-3), v), 0.6), say: `${round(v)} square${round(v) > 1 ? "s" : ""}` };
      },
    ],
    [
      "normal",
      "t",
      "guess the spread",
      (s) => {
        const v = grow(60, 3, s);
        return { view: [mix(-4.2, -8, s), mix(4.2, 8, s)], f: (x) => pdf.t(x, v), say: `hands of ${round(v) + 1} cards` };
      },
    ],
    [
      "chisq",
      "t",
      "divide by its root",
      (s) => {
        const v = grow(15, 3, s);
        return { view: [-8, 8], f: (x) => pdf.t(x, v), say: `ν = ${v.toFixed(1)}` };
      },
    ],
    [
      "t",
      "cauchy",
      "hands of two",
      (s) => {
        const v = mix(3, 1, s);
        return { view: [mix(-8, -10, s), mix(8, 10, s)], f: (x) => pdf.t(x, v), say: `ν = ${v.toFixed(2)}` };
      },
    ],
    [
      "normal",
      "lognormal",
      "take e to the power",
      (s) => {
        const e = grow(0.08, 1.2, s);
        return { view: [mix(0.65, 0, s), mix(1.35, 7, s * s)], f: (x) => pdf.lognormal(x, 0, e), say: `spread ${e.toFixed(2)}` };
      },
    ],
    [
      "exponential",
      "gumbel",
      "take the largest",
      (s) => {
        const n = round(grow(1, 365, s));
        const L = log(n);
        return {
          view: [mix(0, -3, min(1, 2 * s)) + L, mix(7, 7.5, s) + L],
          f: (x) => (x < 0 ? 0 : n * exp(-x) * pow(1 - exp(-x), n - 1)),
          say: `the largest of ${n}`,
        };
      },
    ],
    [
      "exponential",
      "weibull",
      "take a power",
      (s) => {
        const k = mix(1, 2.13, s);
        return { view: [0, mix(7, 2.83, s)], f: (x) => pdf.weibull(x, k, 1), say: `k = ${k.toFixed(2)}` };
      },
    ],
    [
      "exponential",
      "wigner",
      "neighbours repel",
      (q) => {
        const d = 1 + 2 * q;
        const p = 1 + q;
        const a = exp(lgamma(d / p) - lgamma((d + 1) / p));
        const c = p / (pow(a, d) * exp(lgamma(d / p)));
        return { view: [0, mix(7, 3.1, q)], f: (x) => (x < 0 ? 0 : c * pow(max(x, 1e-9), d - 1) * exp(-pow(x / a, p))), say: `push ${q.toFixed(2)}` };
      },
    ],
  ];
  const road = (a, b) => ROADS.find((r) => (r[0] === a && r[1] === b) || (r[0] === b && r[1] === a));
  function route(from, to) {
    const back = { [from]: null };
    const queue = [from];
    while (queue.length) {
      const at = queue.shift();
      if (at === to) break;
      ROADS.forEach(([a, b]) => {
        const next = a === at ? b : b === at ? a : null;
        if (next && !(next in back)) {
          back[next] = at;
          queue.push(next);
        }
      });
    }
    const path = [];
    for (let at = to; at !== from; at = back[at]) path.unshift(at);
    return path;
  }

  // ---------- the two pictures ----------
  const state = { node: "binomial", from: null, path: [], t: 1, last: 0, frame: 0, hover: null, probe: -1, walked: new Set(), view: "map" };
  const N = 880;
  const set = (q) => q.sets[q.now];
  const spot = (q, w, h, tall) => (tall ? [(q.tall[0] / 10) * w, (q.tall[1] / 9.7) * h] : [(q.at[0] / 10) * w, (q.at[1] / 5.25) * h]);

  function sample(f, [lo, hi]) {
    const y = new Float64Array(N + 1);
    let top = 0;
    for (let i = 0; i <= N; i++) top = max(top, (y[i] = f(lo + ((hi - lo) * i) / N)));
    return { y, top };
  }
  // Everything that a resting node shows, with heights between 0 and 1.
  function rest(q) {
    const s = set(q);
    const line = sample(q.f(q.par), q.view);
    const heights = s.bars.map((b) => b.c / s.n / (b.b - b.a));
    const top = 1.07 * max(line.top, ...heights, 1e-9);
    const ghost = q.ghost && sample(q.ghost[1], q.view).y.map((v) => v / top);
    return { view: q.view, y: line.y.map((v) => v / top), heights: heights.map((v) => v / top), ghost, ticks: q.ticks };
  }
  const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

  function niceTicks(lo, hi, room) {
    const raw = (hi - lo) / max(2, room / 90);
    const p = pow(10, floor(Math.log10(raw)));
    const k = [1, 2, 5, 10].find((m) => m * p >= raw) * p;
    const out = [];
    for (let v = Math.ceil(lo / k - 1e-9) * k; v <= hi + 1e-9; v += k)
      out.push([v, num(abs(v) < 1e-9 ? 0 : v, max(0, -floor(Math.log10(k) + 1e-9)))]);
    return out;
  }

  function chart() {
    const { ctx, w, h } = setup($("chart"));
    const c = colors();
    const q = NODES[state.node];
    const base = h - 40;
    const full = base - 14;
    let view, y, say, r;
    let bars = 1;
    if (state.t < 1 && state.from) {
      const [a, b, why, bridge] = road(state.from, state.path[0] || state.node) || [];
      const forward = a === state.from;
      $("probe").textContent = forward ? `${why[0].toUpperCase() + why.slice(1)}.` : `The way back: ${why}.`;
      $("ghost").textContent = "";
      const target = NODES[forward ? b : a];
      const t = state.t;
      const s = smooth((t - 0.14) / 0.68);
      const mid = bridge(forward ? s : 1 - s);
      const line = sample(mid.f, mid.view);
      const my = line.y.map((v) => v / (1.07 * line.top));
      say = mid.say;
      $("name").textContent = `${NODES[state.from].name} → ${NODES[state.path[0] || state.node].name}`;
      view = mid.view;
      y = my;
      const near = t < 0.14 ? rest(NODES[state.from]) : t > 0.82 ? rest(target) : null;
      bars = 0;
      if (near) {
        const u = t < 0.14 ? 1 - smooth(t / 0.14) : smooth((t - 0.82) / 0.18);
        y = my.map((v, i) => mix(v, near.y[i], u));
        bars = u;
        r = near;
        if (u > 0.5) view = near.view;
      }
    } else {
      r = rest(q);
      ({ view, y } = r);
    }
    const X = (v) => ((v - view[0]) / (view[1] - view[0])) * w;
    const ticks = (r && r.view === view && r.ticks) || niceTicks(view[0], view[1], w);
    ctx.strokeStyle = c.line;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, base + 0.5);
    ctx.lineTo(w, base + 0.5);
    ctx.stroke();
    ctx.fillStyle = c.muted;
    ctx.textAlign = "center";
    ticks.forEach(([v, name]) => {
      const x = X(v);
      if (x < 8 || x > w - 8) return;
      ctx.fillRect(x - 0.5, base, 1, 4);
      ctx.fillText(name, x, base + 18);
    });
    const resting = state.t >= 1;
    if (r && bars > 0) {
      const s = set(resting ? q : state.t < 0.5 ? NODES[state.from] : NODES[state.path[0] || state.node]);
      const R = (v) => ((v - r.view[0]) / (r.view[1] - r.view[0])) * w;
      const discrete = (resting ? q : state.t < 0.5 ? NODES[state.from] : NODES[state.path[0] || state.node]).discrete;
      s.bars.forEach((b, i) => {
        const gap = discrete ? 0.12 * (R(b.b) - R(b.a)) : min(1, 0.12 * (R(b.b) - R(b.a)));
        const top = r.heights[i] * full * bars;
        if (top <= 0) return;
        ctx.globalAlpha = resting && state.probe === i ? 0.75 : 0.4 * min(1, bars * 1.5);
        ctx.fillStyle = c.accent;
        ctx.fillRect(R(b.a) + gap / 2, base - top, R(b.b) - R(b.a) - gap, top);
      });
      ctx.globalAlpha = bars;
      if (r.ghost) {
        ctx.strokeStyle = c.muted;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        r.ghost.forEach((v, i) => ctx.lineTo((i / N) * w, base - min(1.02, v) * full));
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.globalAlpha = 1;
    }
    ctx.strokeStyle = c.clay;
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.beginPath();
    y.forEach((v, i) => ctx.lineTo((i / N) * w, base - v * full));
    ctx.stroke();
    if (resting) {
      (set(q).marks || []).forEach(([v, name]) => {
        ctx.strokeStyle = c.accent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(X(v), base);
        ctx.lineTo(X(v), base - 0.42 * full);
        ctx.stroke();
        const wide = ctx.measureText(name).width / 2 + 4;
        ctx.fillStyle = c.panel;
        ctx.fillRect(min(w - wide, max(wide, X(v))) - wide, base - 0.42 * full - 21, 2 * wide, 18);
        ctx.fillStyle = c.ink;
        ctx.fillText(name, min(w - wide, max(wide, X(v))), base - 0.42 * full - 8);
      });
      ctx.fillStyle = c.muted;
      ctx.fillText(q.axis, w / 2, base + 36);
    }
    $("say").textContent = say || "";
  }

  function map() {
    const tall = $("map").clientWidth < 620;
    $("map").dataset.h = tall ? 590 : 390;
    const { ctx, w, h } = setup($("map"));
    const c = colors();
    const hop = state.t < 1 && state.from ? [state.from, state.path[0] || state.node] : null;
    const here = hop ? hop[0] : state.node;
    const at = (id) => spot(NODES[id], w, h, tall);
    ctx.textAlign = "center";
    ROADS.forEach((r) => {
      const [a, b] = [at(r[0]), at(r[1])];
      const key = r[0] + r[1];
      const mine = !hop && (r[0] === here || r[1] === here);
      const wanted = mine && state.hover && (r[0] === state.hover || r[1] === state.hover);
      ctx.strokeStyle = wanted ? c.clay : state.walked.has(key) ? c.accent : mine ? c.muted : c.line;
      ctx.lineWidth = wanted ? 2.4 : state.walked.has(key) ? 2 : 1.2;
      ctx.beginPath();
      ctx.moveTo(...a);
      ctx.lineTo(...b);
      ctx.stroke();
    });
    if (hop) {
      const [a, b] = hop.map(at);
      const s = smooth(state.t);
      ctx.strokeStyle = c.clay;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(...a);
      ctx.lineTo(mix(a[0], b[0], s), mix(a[1], b[1], s));
      ctx.stroke();
    }
    const W = tall ? 62 : 76;
    const H = tall ? 24 : 30;
    Object.values(NODES).forEach((q) => {
      const [x, y] = at(q.id);
      const now = q.id === state.node;
      ctx.fillStyle = c.panel;
      ctx.fillRect(x - W / 2 - 5, y - H / 2 - 5, W + 10, H + 25);
      q.mini ||= (() => {
        const l = sample(q.f(set(q).fit), q.view);
        return Array.from(l.y, (v) => v / l.top);
      })();
      ctx.beginPath();
      ctx.moveTo(x - W / 2, y + H / 2);
      q.mini.forEach((v, i) => ctx.lineTo(x - W / 2 + (i / N) * W, y + H / 2 - v * H));
      ctx.lineTo(x + W / 2, y + H / 2);
      ctx.fillStyle = now ? c.clay : c.accent;
      ctx.globalAlpha = now ? 0.3 : q.id === state.hover ? 0.4 : 0.14;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = now ? c.clay : c.accent;
      ctx.lineWidth = now ? 2 : 1.3;
      ctx.stroke();
    });
    // What each road from here does, written on it.
    if (!tall && !hop) {
      ctx.font = "11.5px " + c.font;
      ROADS.forEach((r) => {
        if (r[0] !== here && r[1] !== here) return;
        const [a, b] = [at(r[0]), at(r[1])];
        const k = r[4] || 0.5;
        const x = mix(a[0], b[0], k);
        const y = mix(a[1], b[1], k);
        const wide = ctx.measureText(r[2]).width;
        if (abs(a[1] - b[1]) < 50 && wide + 8 > abs(a[0] - b[0]) - W - 10) return;
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = c.panel;
        ctx.fillRect(x - wide / 2 - 4, y - 9, wide + 8, 17);
        ctx.globalAlpha = 1;
        ctx.fillStyle = state.hover && (r[0] === state.hover || r[1] === state.hover) ? c.clay : c.muted;
        ctx.fillText(r[2], x, y + 4);
      });
    }
    if (hop) {
      const [a, b] = hop.map(at);
      const s = smooth(state.t);
      ctx.beginPath();
      ctx.arc(mix(a[0], b[0], s), mix(a[1], b[1], s), 6, 0, 7);
      ctx.fillStyle = c.clay;
      ctx.fill();
    }
    root.querySelectorAll("[data-go]").forEach((b) => {
      const [x, y] = at(b.dataset.go);
      b.style.left = x + "px";
      b.style.top = y - H / 2 - 5 + "px";
      b.style.width = W + 26 + "px";
      b.style.paddingTop = H + 7 + "px";
      b.setAttribute("aria-pressed", String(b.dataset.go === state.node));
    });
  }

  // How far are the data from the curve?
  const expected = (q, s, b) => {
    if (q.discrete) return s.n * q.f(q.par)(round((b.a + b.b) / 2));
    const F = q.F && q.F(q.par);
    if (F) return s.n * (F(b.b) - F(b.a));
    const f = q.f(q.par);
    return (s.n * (b.b - b.a) * (f(b.a) + 4 * f((b.a + b.b) / 2) + f(b.b))) / 6;
  };
  function distance(q, s) {
    const o = s.bars.map((b) => b.c);
    const e = s.bars.map((b) => expected(q, s, b));
    // The first and last cells also take what lies outside.
    const rest = s.n - e.reduce((a, b) => a + b, 0);
    if (q.discrete) e[e.length - 1] += rest;
    else if (q.F) {
      e[0] += s.n * q.F(q.par)(s.bars[0].a);
      e[e.length - 1] += s.n * (1 - q.F(q.par)(s.bars[s.bars.length - 1].b));
    }
    if (q.id === "binomial") {
      while (e.length > 11) {
        e[e.length - 2] += e.pop();
        o[o.length - 2] += o.pop();
      }
    } else {
      const least = q.small || 5;
      while (e.length > 2 && e[e.length - 1] < least) {
        e[e.length - 2] += e.pop();
        o[o.length - 2] += o.pop();
      }
      while (e.length > 2 && e[0] < least) {
        e[1] += e.shift();
        o[1] += o.shift();
      }
    }
    const x = e.reduce((a, v, i) => a + (o[i] - v) ** 2 / v, 0);
    const fitted = s.fit.filter((v, i) => abs(v - q.par[i]) < q.sliders[i][3] * 0.51).length;
    const known = q.id === "betabin" || q.id === "negbin" ? 1 : 0;
    const df = e.length - 1 - fitted - known;
    return { x, df, p: 1 - gammaP(df / 2, x / 2) };
  }
  function gap(q, s) {
    let have = 0;
    let want = q.F ? s.n * q.F(q.par)(s.bars[0].a) : 0;
    let worst = 0;
    s.bars.forEach((b) => {
      have += b.c;
      want += expected(q, s, b);
      worst = max(worst, abs(have - want) / s.n);
    });
    return worst;
  }

  function words() {
    const q = NODES[state.node];
    const s = set(q);
    $("name").textContent = q.name;
    $("about").textContent = s.text;
    const out = [];
    if (q.test && s.bars.length) {
      const g = distance(q, s);
      out.push(["χ², the distance from the curve", g.x.toFixed(1)], ["degrees of freedom", String(g.df)], ["luck alone gets this far", chance(g.p)]);
    } else if (s.marks) {
      out.push(
        ["fair dice go beyond 35.5", chance(1 - cdf.chisq(35.49, q.par[0]))],
        ["fair dice go beyond 5.6", chance(1 - cdf.chisq(5.62, q.par[0]))]
      );
    } else out.push(["largest gap to the data", (100 * gap(q, s)).toFixed(1) + "%"]);
    if (q.id === "t")
      out.push(["hands beyond ±3", String(s.far)], ["this curve expects", num(1500 * (1 - cdf.t(3, q.par[0])))], ["the normal curve expects", "2"]);
    if (q.id === "pareto")
      out.push(
        ["mean of the curve", q.par[0] > 1 ? `${sig((2 * q.par[0]) / (q.par[0] - 1))} million` : "infinite"],
        ["its variance", q.par[0] > 2 ? "finite" : "infinite"]
      );
    if (q.id === "gumbel") out.push(["once in 100 years", (q.par[0] - q.par[1] * log(-log(0.99))).toFixed(2) + " m"]);
    if (q.id === "cauchy")
      out.push(["width of the peak", (2 * q.par[1]).toFixed(1) + " GeV"], ["true width of the Z", "2.5 GeV"], ["mean and variance", "do not exist"]);
    if (q.id === "wigner") out.push(["gaps below a tenth", "79 of 99,999"], ["without the push", "9,516"]);
    if (q.id === "lognormal") out.push(["counties over a million", "39"], ["the curve expects", num(3142 * (1 - q.F(q.par)(6)))]);
    if (q.id === "gamma") out.push(["mean", `${round(q.par[0] * q.par[1])} min`], ["over two hours", `${(100 * (1 - q.F(q.par)(120))).toFixed(1)}%`]);
    if (q.id === "exponential") out.push(["over an hour, counted", "132"], ["the curve expects", num(s.n * exp(-60 / q.par[0]))]);
    if (q.id === "weibull") out.push(["mean", `${(q.par[1] * exp(lgamma(1 + 1 / q.par[0]))).toFixed(1)} knots`]);
    out.push(["roads walked", `${state.walked.size} of ${ROADS.length}`]);
    $("readout").innerHTML = out.map(([k, v]) => `<div><span class="k">${k}</span><span class="v">${v}</span></div>`).join("");
    root.querySelectorAll("[data-formula]").forEach((f) => f.classList.toggle("is-now", f.dataset.formula === q.id));
    $("ghost").textContent = q.ghost ? `The dashed line is the ${q.ghost[0]} curve.` : "";
    const b = state.probe >= 0 && s.bars[state.probe];
    if (!b) $("probe").textContent = s.marks ? "The upright lines are the two games of dice." : "Bars are the data, the line is the curve.";
    else {
      const place = q.discrete
        ? String((b.a + b.b) / 2)
        : q.ticks
          ? `${sig(pow(10, b.a))} to ${sig(pow(10, b.b))}`
          : q.id === "normal"
            ? `${(b.a + b.b) / 2} inches`
            : `${sig(b.a)} to ${sig(b.b)}`;
      $("probe").textContent = `${place}: ${num(b.c)} in the data, ${num(expected(q, s, b), expected(q, s, b) < 10 ? 1 : 0)} from the curve.`;
    }
  }

  function controls() {
    const q = NODES[state.node];
    ["a", "b"].forEach((role, i) => {
      const input = $(role);
      const spec = q.sliders[i];
      input.closest("label").hidden = !spec;
      if (!spec) return;
      [input.min, input.max, input.step] = [spec[1], spec[2], spec[3]];
      input.value = q.par[i];
      input.setAttribute("aria-label", spec[0]);
      $(role + "-name").textContent = spec[0];
      $(role + "-out").textContent = q.par[i].toFixed(spec[4]);
    });
    $("fit").hidden = !q.sliders.length;
    $("sets").innerHTML =
      q.sets.length < 2
        ? ""
        : q.sets
            .map(
              (s, i) => `<button type="button" data-set="${i}" class="${i === q.now ? "is-on" : ""}" aria-pressed="${i === q.now}">${s.name}</button>`
            )
            .join("");
    $("sets").hidden = q.sets.length < 2;
    $("again").hidden = !q.button;
    if (q.button) $("again").textContent = q.button[0];
  }
  function draw() {
    if (!data) return;
    if (state.view === "map") {
      map();
      chart();
    } else own();
  }
  function settle() {
    controls();
    words();
    draw();
  }

  function go(to) {
    if (!data || (to === state.node && state.t >= 1)) return;
    const start = state.t < 1 && state.from ? state.path[0] || state.node : state.node;
    if (state.t < 1 && state.from) state.walked.add(road(state.from, start).slice(0, 2).join(""));
    const path = route(start, to);
    state.node = to;
    state.probe = -1;
    state.hover = null;
    if (still.matches || !path.length) {
      [start, ...path].forEach(
        (p, i, all) =>
          i &&
          state.walked.add(
            road(all[i - 1], p)
              .slice(0, 2)
              .join("")
          )
      );
      state.t = 1;
      state.from = null;
      state.path = [];
      return settle();
    }
    state.from = start;
    state.path = path;
    state.t = 0;
    state.pace = path.length === 1 ? 3600 : max(1150, 5400 / path.length);
    state.last = performance.now();
    controls();
    words();
    draw();
    cancelAnimationFrame(state.frame);
    state.frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    state.t = min(1, state.t + min(80, now - state.last) / state.pace);
    state.last = now;
    if (state.t >= 1) {
      state.walked.add(road(state.from, state.path[0]).slice(0, 2).join(""));
      state.from = state.path.shift();
      if (state.path.length) state.t = 0;
      else state.from = null;
    }
    if (state.t >= 1) return settle();
    draw();
    state.frame = requestAnimationFrame(tick);
  }

  // ---------- your own numbers ----------
  function simplex(f, x0) {
    let pts = [x0, ...x0.map((_, i) => x0.map((v, j) => (i === j ? v + (abs(v) > 0.5 ? 0.12 * abs(v) : 0.25) : v)))].map((x) => ({ x, y: f(x) }));
    for (let k = 0; k < 900; k++) {
      pts.sort((a, b) => a.y - b.y);
      const last = pts[pts.length - 1];
      if (abs(last.y - pts[0].y) < 1e-10 * (1 + abs(pts[0].y))) break;
      const mid = x0.map((_, j) => pts.slice(0, -1).reduce((a, p) => a + p.x[j], 0) / x0.length);
      const at = (t) => {
        const x = mid.map((m, j) => m + t * (last.x[j] - m));
        const y = f(x);
        return { x, y: Number.isFinite(y) ? y : Infinity };
      };
      const r = at(-1);
      if (r.y < pts[0].y) {
        const e = at(-2);
        pts[pts.length - 1] = e.y < r.y ? e : r;
      } else if (r.y < pts[pts.length - 2].y) pts[pts.length - 1] = r;
      else {
        const s = at(r.y < last.y ? -0.5 : 0.5);
        if (s.y < min(r.y, last.y)) pts[pts.length - 1] = s;
        else pts = pts.map((p, i) => (i ? { x: p.x.map((v, j) => (v + pts[0].x[j]) / 2), y: 0 } : p)).map((p, i) => (i ? { x: p.x, y: f(p.x) } : p));
      }
    }
    return pts.sort((a, b) => a.y - b.y)[0].x;
  }
  // Maximum likelihood for every curve that can hold these numbers, ranked by Akaike’s criterion.
  function fitAll(v) {
    const n = v.length;
    const s = Array.from(v).sort((a, b) => a - b);
    const mean = v.reduce((a, b) => a + b, 0) / n;
    const sd = sqrt(v.reduce((a, x) => a + (x - mean) ** 2, 0) / n);
    const lo = s[0];
    const hi = s[n - 1];
    const at = (p) => s[min(n - 1, floor(p * n))];
    const half = max((at(0.75) - at(0.25)) / 2, sd / 50);
    // Whole numbers that start near zero are counts. Others are only rounded.
    const grid = s.every(Number.isInteger) && hi - lo <= 300;
    const whole = grid && lo >= 0 && lo <= hi / 4;
    const out = [];
    const like = (f) => (p) => -v.reduce((a, x) => a + log(max(f(x, ...p), 1e-300)), 0);
    const add = (name, f, F, par, free, show) => {
      const y = like(f)(par);
      if (Number.isFinite(y)) out.push({ name, f, F, par, aic: 2 * free + 2 * y, like: -y, show });
    };
    const search = (name, f, F, start, back, free, show) => add(name, f, F, back(simplex((q) => like(f)(back(q)), start)), free, show);
    if (whole) {
      add("Poisson", pmf.poisson, null, [max(mean, 1e-6)], 1, (p) => `mean ${sig(p[0])}`);
      add(
        "Geometric",
        (k, p) => p * pow(1 - p, k),
        null,
        [1 / (1 + mean)],
        1,
        (p) => `chance ${sig(p[0])}`
      );
      if (sd * sd > mean)
        search(
          "Negative binomial",
          pmf.negbin,
          null,
          [log(max(0.1, (mean * mean) / (sd * sd - mean)))],
          (q) => [exp(q[0]), mean],
          2,
          (p) => `mean ${sig(p[1])}, r = ${sig(p[0])}`
        );
      let best = null;
      for (let m = max(1, hi); m <= max(1, hi) * 6 + 20; m++) {
        const y = like(pmf.binomial)([m, min(1 - 1e-9, mean / m)]);
        if (!best || y < best[0]) best = [y, m];
      }
      add("Binomial", pmf.binomial, null, [best[1], min(1 - 1e-9, mean / best[1])], 2, (p) => `n = ${p[0]}, p = ${sig(p[1])}`);
    } else {
      add("Normal", pdf.normal, cdf.normal, [mean, sd], 2, (p) => `mean ${sig(p[0])}, spread ${sig(p[1])}`);
      add("Uniform", pdf.uniform, cdf.uniform, [lo, hi], 2, (p) => `from ${sig(p[0])} to ${sig(p[1])}`);
      search(
        "Gumbel",
        pdf.gumbel,
        cdf.gumbel,
        [0, 0],
        (q) => [mean - 0.45 * sd + q[0] * sd, 0.78 * sd * exp(q[1])],
        2,
        (p) => `mode ${sig(p[0])}, spread ${sig(p[1])}`
      );
      search(
        "Cauchy",
        pdf.cauchy,
        cdf.cauchy,
        [0, 0],
        (q) => [at(0.5) + q[0] * half, half * exp(q[1])],
        2,
        (p) => `centre ${sig(p[0])}, half width ${sig(p[1])}`
      );
      search(
        "Student’s t",
        pdf.t,
        cdf.t,
        [1.5, 0, 0],
        (q) => [exp(min(q[0], 9)), at(0.5) + q[1] * half, 1.3 * half * exp(q[2])],
        3,
        (p) => `ν = ${p[0] > 200 ? "very large" : sig(p[0])}, centre ${sig(p[1])}`
      );
      if (lo > 0) {
        const l = v.map(log);
        const lm = l.reduce((a, b) => a + b, 0) / n;
        const ls = sqrt(l.reduce((a, x) => a + (x - lm) ** 2, 0) / n);
        add("Exponential", pdf.exponential, cdf.exponential, [mean], 1, (p) => `mean ${sig(p[0])}`);
        add("Log-normal", pdf.lognormal, cdf.lognormal, [lm, ls], 2, (p) => `median ${sig(exp(p[0]))}, spread ${sig(p[1])}`);
        const k0 = log(max(0.05, (mean / sd) ** 2));
        search(
          "Gamma",
          pdf.gamma,
          cdf.gamma,
          [k0],
          (q) => [exp(q[0]), mean / exp(q[0])],
          2,
          (p) => `shape ${sig(p[0])}, scale ${sig(p[1])}`
        );
        const scale = (k) => pow(v.reduce((a, x) => a + pow(x / hi, k), 0) / n, 1 / k) * hi;
        search(
          "Weibull",
          pdf.weibull,
          cdf.weibull,
          [log(1.2 / ls)],
          (q) => [exp(min(q[0], 7)), scale(exp(min(q[0], 7)))],
          2,
          (p) => `shape ${sig(p[0])}, scale ${sig(p[1])}`
        );
        const t = l.reduce((a, x) => a + x - log(lo), 0);
        if (t > 0) add("Pareto", pdf.pareto, cdf.pareto, [n / t, lo], 2, (p) => `α = ${sig(p[0])}, from ${sig(p[1])}`);
      }
    }
    return { fits: out.sort((a, b) => a.aic - b.aic), sorted: s, whole, grid, mean, sd };
  }
  root.fitAll = fitAll;
  root.maths = { pdf, pmf, cdf };
  const mine = { fit: null, pick: 0 };
  function read() {
    const v = ($("numbers").value.match(/[-+−]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g) || [])
      .map((x) => Number(x.replace("−", "-")))
      .filter(Number.isFinite)
      .slice(0, 20000);
    mine.pick = 0;
    mine.fit = v.length >= 5 && new Set(v).size > 2 ? fitAll(v) : null;
    $("count").textContent = mine.fit
      ? `${num(v.length)} numbers, mean ${sig(mine.fit.mean)}, spread ${sig(mine.fit.sd)}.`
      : "I need at least five numbers that are not all alike.";
    list();
    own();
  }
  function list() {
    const m = mine.fit;
    $("ranking").innerHTML = !m
      ? ""
      : m.fits
          .slice(0, 8)
          .map(
            (f, i) =>
              `<li><button type="button" data-pick="${i}" aria-pressed="${i === mine.pick}"><b>${f.name}</b><span>${f.show(f.par)}</span><i>${i ? "+" + (f.aic - m.fits[0].aic).toFixed(1) : "best"}</i></button></li>`
          )
          .join("");
  }
  function own() {
    const a = setup($("own"));
    const b = setup($("qq"));
    const c = colors();
    const m = mine.fit;
    $("qq").parentElement.hidden = !m || m.whole;
    if (!m) return;
    const f = m.fits[mine.pick];
    const s = m.sorted;
    const n = s.length;
    // Leave the wildest hundredth out of the picture if it would squash the rest.
    const span = s[floor(0.98 * (n - 1))] - s[Math.ceil(0.02 * (n - 1))] || 1;
    const from = max(s[0], s[Math.ceil(0.02 * (n - 1))] - 0.6 * span);
    const to = min(s[n - 1], s[floor(0.98 * (n - 1))] + 0.6 * span);
    const step1 = m.grid ? max(1, round((to - from) / 40)) : (to - from) / min(40, max(6, Math.ceil(1.6 * pow(n, 0.4))));
    const lo = m.grid ? Math.ceil(from) - 0.5 : from;
    const bars = histogram(
      s.map((x) => (x === to ? x - step1 * 1e-6 : x)),
      lo,
      lo + step1 * Math.ceil((to - from) / step1 + (m.grid ? 1 : 0) - 1e-9),
      step1
    ).bars;
    const view = [lo - 0.05 * (to - from), bars[bars.length - 1].b + 0.05 * (to - from)];
    const curve = m.whole ? (x) => f.f(round(x), ...f.par) : (x) => f.f(x, ...f.par);
    const line = sample(curve, view);
    const tops = bars.map((q) => q.c / n / step1);
    const top = 1.07 * max(...tops, min(line.top, 1.6 * max(...tops)));
    const { ctx, w, h } = a;
    const base = h - 26;
    const X = (v) => ((v - view[0]) / (view[1] - view[0])) * w;
    ctx.fillStyle = c.accent;
    ctx.globalAlpha = 0.4;
    bars.forEach((q, i) => ctx.fillRect(X(q.a) + 0.5, base - (tops[i] / top) * (base - 8), X(q.b) - X(q.a) - 1, (tops[i] / top) * (base - 8)));
    ctx.globalAlpha = 1;
    ctx.strokeStyle = c.clay;
    ctx.lineWidth = 2;
    ctx.beginPath();
    line.y.forEach((v, i) => ctx.lineTo((i / N) * w, base - (min(v, 1.05 * top) / top) * (base - 8)));
    ctx.stroke();
    ctx.fillStyle = c.muted;
    ctx.textAlign = "center";
    niceTicks(view[0], view[1], w).forEach(([v, name]) => X(v) > 14 && X(v) < w - 14 && ctx.fillText(name, X(v), base + 18));
    if (m.whole) return;
    // Each number against the place where the curve would put it.
    const q = b.ctx;
    const inv = (p) => {
      let [x0, x1] = [s[0] - 1, s[n - 1] + 1];
      let k = s[n - 1] - s[0] || 1;
      while (f.F(x0, ...f.par) > p && k < 1e12) x0 -= k *= 2;
      k = s[n - 1] - s[0] || 1;
      while (f.F(x1, ...f.par) < p && k < 1e12) x1 += k *= 2;
      for (let i = 0; i < 60; i++) {
        const mid = (x0 + x1) / 2;
        if (f.F(mid, ...f.par) < p) x0 = mid;
        else x1 = mid;
      }
      return (x0 + x1) / 2;
    };
    const every = max(1, floor(n / 300));
    const pts = [];
    for (let i = 0; i < n; i += every) pts.push([inv((i + 0.5) / n), s[i]]);
    const l0 = s[0];
    const l1 = s[n - 1];
    const pad = 26;
    const Q = (v) => pad + ((v - l0) / (l1 - l0)) * (b.w - pad - 8);
    const R = (v) => b.h - pad - ((v - l0) / (l1 - l0)) * (b.h - pad - 8);
    q.strokeStyle = c.line;
    q.lineWidth = 1.4;
    q.beginPath();
    q.moveTo(Q(l0), R(l0));
    q.lineTo(Q(l1), R(l1));
    q.stroke();
    q.fillStyle = c.accent;
    q.globalAlpha = 0.7;
    pts.forEach(([x, y]) => {
      if (x < l0 - 0.02 * (l1 - l0) || x > l1 + 0.02 * (l1 - l0)) return;
      q.beginPath();
      q.arc(Q(x), R(y), 2.2, 0, 7);
      q.fill();
    });
    q.globalAlpha = 1;
    q.fillStyle = c.muted;
    q.textAlign = "center";
    q.fillText("where the curve puts it", b.w / 2 + 10, b.h - 6);
    q.save();
    q.translate(12, b.h / 2 - 8);
    q.rotate(-PI / 2);
    q.fillText("your number", 0, 0);
    q.restore();
  }

  // ---------- wiring ----------
  root.querySelectorAll("[data-view]").forEach((b) =>
    b.addEventListener("click", () => {
      state.view = b.dataset.view;
      pick(root.querySelectorAll("[data-view]"), b);
      root.querySelectorAll("[data-panel]").forEach((p) => (p.hidden = p.dataset.panel !== state.view));
      if (!data) return;
      if (state.view === "own" && !mine.fit) read();
      draw();
    })
  );
  ["a", "b"].forEach((role, i) =>
    $(role).addEventListener("input", () => {
      if (!data) return;
      const q = NODES[state.node];
      if (!q.sliders[i]) return;
      q.par[i] = Number($(role).value);
      $(role + "-out").textContent = q.par[i].toFixed(q.sliders[i][4]);
      words();
      if (state.t >= 1) chart();
    })
  );
  $("fit").addEventListener("click", () => {
    const q = NODES[state.node];
    q.par = set(q).fit.slice();
    settle();
  });
  $("again").addEventListener("click", () => {
    NODES[state.node].button[1]();
    settle();
  });
  $("sets").addEventListener("click", (e) => {
    const b = e.target.closest("[data-set]");
    if (!b) return;
    const q = NODES[state.node];
    q.now = Number(b.dataset.set);
    q.par = set(q).fit.slice();
    state.probe = -1;
    settle();
  });
  $("map").parentElement.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (b) go(b.dataset.go);
  });
  ["pointerover", "focusin"].forEach((n) =>
    $("map").parentElement.addEventListener(n, (e) => {
      const b = e.target.closest("[data-go]");
      const id = b ? b.dataset.go : null;
      if (id === state.hover || !data) return;
      state.hover = id;
      if (state.t >= 1) map();
    })
  );
  $("map").parentElement.addEventListener("pointerleave", () => {
    state.hover = null;
    if (data && state.t >= 1) map();
  });
  $("chart").addEventListener("pointermove", (e) => {
    if (!data || state.t < 1) return;
    const q = NODES[state.node];
    const box = $("chart").getBoundingClientRect();
    const x = mix(q.view[0], q.view[1], (e.clientX - box.left) / box.width);
    const i = set(q).bars.findIndex((b) => x >= b.a && x < b.b);
    if (i === state.probe) return;
    state.probe = i;
    words();
    chart();
  });
  $("chart").addEventListener("pointerleave", () => {
    if (state.probe < 0) return;
    state.probe = -1;
    words();
    chart();
  });
  $("numbers").addEventListener("input", read);
  $("samples").addEventListener("click", (e) => {
    const b = e.target.closest("[data-sample]");
    if (!b || !data) return;
    const v = {
      tide: () => data.tide.x,
      fire: () => data.fire.x,
      horse: () => data.horse.c.flatMap((c, i) => new Array(c).fill(i)),
      height: () => data.cards.inch.flatMap((x, i) => new Array(data.cards.c[i]).fill(x)).filter((_, i) => i % 3 === 0),
    }[b.dataset.sample]();
    $("numbers").value = v.join(", ");
    pick($("samples").querySelectorAll("button"), b);
    read();
  });
  $("ranking").addEventListener("click", (e) => {
    const b = e.target.closest("[data-pick]");
    if (!b) return;
    mine.pick = Number(b.dataset.pick);
    list();
    $("ranking").querySelector(`[data-pick="${mine.pick}"]`).focus({ preventScroll: true });
    own();
  });
  root.state = state;
  root.nodes = NODES;

  fetch(root.dataset.base + "distributions.json")
    .then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then((d) => {
      data = d;
      build();
      $("numbers").value = data.tide.x.join(", ");
      $("status").textContent = "";
      settle();
      onRedraw(draw);
      new ResizeObserver(() => draw()).observe($("map").parentElement);
    })
    .catch(() => ($("status").textContent = "The data could not be loaded. Please reload the page."));
})();
