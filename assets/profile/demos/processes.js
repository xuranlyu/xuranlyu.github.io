(() => {
  "use strict";

  const BASE_COLORS = [
    "#175CD3",
    "#B54708",
    "#027A48",
    "#C11574",
    "#7A5AF8",
    "#B42318",
    "#0086C9",
    "#875BF7",
    "#079455",
    "#D92D20",
    "#DC6803",
    "#3538CD",
  ];

  const state = {
    current: "bm",
    common: {
      paths: 24,
      steps: 320,
      horizon: 1.0,
    },
    seed: 1337,
    params: {},
    sim: null,
  };

  const processDefs = {
    bm: {
      label: "Brownian motion",
      formula: "dX = μ dt + σ dW",
      oneLine: "Independent Gaussian increments give a variance that grows linearly with time.",
      why: "Use Brownian motion when the only thing you want to model is many tiny independent shocks accumulating over time. It is the mathematical limit of a scaled random walk.",
      intuition:
        "At each tiny interval, add a small Gaussian shock. An ideal Brownian path is continuous and almost surely nowhere differentiable. The future depends only on the current value plus new independent noise.",
      watch: "Double T and check whether terminal variance roughly doubles. Increase σ and the fan of possible paths widens.",
      assumptions: ["continuous", "Gaussian", "Markov", "independent increments", "stationary increments"],
      pitfalls:
        "It allows negative values and has thin Gaussian tails. That is bad for prices, rates, volatility, and crash risk unless you transform it.",
      use: "random walks, diffusion limits, Black-Scholes noise, heat equation intuition",
      pathShape: "continuous jagged paths",
      coreIdea: "additive Gaussian noise",
      tableAssumptions: "independent, stationary Gaussian increments",
      controls: [
        { key: "x0", label: "Initial value x₀", min: -2, max: 2, step: 0.1, value: 0 },
        { key: "mu", label: "drift μ", min: -2, max: 2, step: 0.05, value: 0 },
        { key: "sigma", label: "volatility σ", min: 0.05, max: 2, step: 0.05, value: 1 },
      ],
      simulate: simulateBM,
      theory: theoryBM,
      meanAt: (t, p) => p.x0 + p.mu * t,
      exercises: [
        "Set μ = 0 and σ = 1. Change T from 1 to 2. The variance should roughly double.",
        "Increase μ with the seed fixed. How does the center of the paths change?",
        "Would this model make sense for a stock price? What happens if a path crosses zero?",
      ],
    },
    gbm: {
      label: "Geometric Brownian motion",
      formula: "dS/S = μ dt + σ dW",
      oneLine: "Brownian noise applied to percentage returns, so the state remains positive.",
      why: "GBM models proportional changes. A move from 10 to 11 has the same percentage gain as one from 100 to 110.",
      intuition: "Add Gaussian shocks to log S. Exponentiating keeps S positive and gives a lognormal price distribution.",
      watch: "Increase σ. Look for a longer right tail in the distribution of final prices.",
      assumptions: ["positive", "continuous", "Markov", "lognormal terminal distribution"],
      pitfalls: "GBM assumes constant volatility and Gaussian log returns. It cannot capture volatility clustering or sudden price jumps.",
      use: "Black-Scholes baseline, simple asset-price modeling, log returns",
      pathShape: "positive continuous paths",
      coreIdea: "noise hits percentage return",
      tableAssumptions: "log returns are Gaussian with constant μ and σ",
      controls: [
        { key: "s0", label: "Initial value S₀", min: 0.1, max: 5, step: 0.1, value: 1 },
        { key: "mu", label: "drift μ", min: -1, max: 1, step: 0.01, value: 0.1 },
        { key: "sigma", label: "volatility σ", min: 0.02, max: 1.2, step: 0.01, value: 0.35 },
      ],
      simulate: simulateGBM,
      theory: theoryGBM,
      meanAt: (t, p) => p.s0 * Math.exp(p.mu * t),
      exercises: [
        "Compare σ = 0.1 and σ = 0.8. How does the shape of the histogram change?",
        "Compare the median with the mean as volatility grows.",
        "How would the model need to change to allow sudden price jumps?",
      ],
    },
    ou: {
      label: "Ornstein–Uhlenbeck",
      formula: "dX = θ(m − X)dt + σ dW",
      oneLine: "Noise plus a restoring force that pulls the state back toward a long-run mean.",
      why: "An Ornstein–Uhlenbeck process models deviations that decay over time, such as a mean-reverting spread.",
      intuition: "The drift is negative when X is above m and positive when X is below m. The farther away you are, the stronger the pullback.",
      watch: "Increase θ to speed up mean reversion. Then raise σ and watch the fluctuations around m grow.",
      assumptions: ["continuous", "Gaussian", "Markov", "mean reverting"],
      pitfalls: "An OU process can cross zero, so it is unsuitable for a quantity that must stay positive.",
      use: "pairs trading spreads, Vasicek rates, residual modeling",
      pathShape: "jagged but bounded-looking around mean",
      coreIdea: "random shock + pullback force",
      tableAssumptions: "linear mean reversion, Gaussian shocks",
      controls: [
        { key: "x0", label: "Initial value x₀", min: -3, max: 3, step: 0.1, value: 1.5 },
        { key: "m", label: "long-run mean m", min: -2, max: 2, step: 0.1, value: 0 },
        { key: "theta", label: "mean reversion θ", min: 0.1, max: 10, step: 0.1, value: 3 },
        { key: "sigma", label: "volatility σ", min: 0.05, max: 2, step: 0.05, value: 0.55 },
      ],
      simulate: simulateOU,
      theory: theoryOU,
      meanAt: (t, p) => p.m + (p.x0 - p.m) * Math.exp(-p.theta * t),
      exercises: [
        "Set θ very small. OU starts looking like Brownian motion with slow drift.",
        "Set θ high. The process forgets its initial condition quickly.",
        "Can you see mean reversion in a single path? What changes when you average many paths?",
      ],
    },
    cir: {
      label: "CIR",
      formula: "dr = κ(θ − r)dt + σ√r dW",
      oneLine: "Mean-reverting process whose noise shrinks near zero, helping keep the state nonnegative.",
      why: "The Cox–Ingersoll–Ross process models a nonnegative, mean-reverting quantity, such as variance in the Heston model.",
      intuition: "The diffusion term is σ√r. Near zero, randomness weakens, so the process is less likely to jump below zero.",
      watch: "When σ is large relative to κ and θ, paths can scrape near zero. The Feller condition warns about boundary behavior.",
      assumptions: ["nonnegative", "continuous", "Markov", "mean reverting"],
      pitfalls:
        "Euler simulation can create artificial negatives, so this lab uses a projected Euler step. The exact transition law is a scaled noncentral chi-square distribution.",
      use: "interest rates, Heston variance process",
      pathShape: "nonnegative mean-reverting paths",
      coreIdea: "mean reversion with state-dependent noise",
      tableAssumptions: "square-root diffusion, Markov, nonnegative state",
      controls: [
        { key: "r0", label: "Initial value r₀", min: 0.001, max: 0.25, step: 0.001, value: 0.04 },
        { key: "theta", label: "long-run θ", min: 0.001, max: 0.25, step: 0.001, value: 0.04 },
        { key: "kappa", label: "mean reversion κ", min: 0.1, max: 8, step: 0.1, value: 3 },
        { key: "sigma", label: "volatility σ", min: 0.01, max: 1, step: 0.01, value: 0.22 },
      ],
      simulate: simulateCIR,
      theory: theoryCIR,
      meanAt: (t, p) => p.theta + (p.r0 - p.theta) * Math.exp(-p.kappa * t),
      exercises: [
        "Increase σ until paths frequently approach zero. Check the Feller indicator in the stats.",
        "Compare CIR with OU: both mean-revert, but only CIR has state-dependent noise.",
        "What changes when the Feller gap becomes negative?",
      ],
    },
    jd: {
      label: "Jump-diffusion",
      formula: "dS/S₋ = μ dt + σ dW + (exp(Y) − 1) dN",
      oneLine: "GBM most of the time, but with occasional Poisson-driven multiplicative jumps.",
      why: "Poisson arrivals introduce abrupt price changes on top of continuous fluctuations.",
      intuition: "At each Poisson arrival the price is multiplied by exp(Y), where Y is a fresh Gaussian draw. The drift μ applies between jumps.",
      watch: "Increase λ to make jumps more frequent. Make jump mean negative to create crash-like asymmetry.",
      assumptions: ["positive", "jumps", "Markov", "fat tails"],
      pitfalls:
        "A large observed return could come from a jump or an unusually large diffusion shock. Sparse observations make the two hard to distinguish.",
      use: "Merton model, crash risk, event risk, option smiles",
      pathShape: "continuous pieces with sudden jumps",
      coreIdea: "diffusion plus compound Poisson shocks",
      tableAssumptions: "Poisson arrivals and lognormal jump multipliers",
      controls: [
        { key: "s0", label: "Initial value S₀", min: 0.1, max: 5, step: 0.1, value: 1 },
        { key: "mu", label: "diffusive drift μ", min: -1, max: 1, step: 0.01, value: 0.05 },
        { key: "sigma", label: "diffusive σ", min: 0.02, max: 1.2, step: 0.01, value: 0.25 },
        { key: "lambda", label: "jump intensity λ", min: 0, max: 20, step: 0.25, value: 4 },
        { key: "jumpMu", label: "avg log-jump", min: -0.5, max: 0.5, step: 0.01, value: -0.07 },
        { key: "jumpSigma", label: "jump size sd", min: 0.01, max: 0.5, step: 0.01, value: 0.12 },
      ],
      simulate: simulateJumpDiffusion,
      theory: theoryJumpDiffusion,
      meanAt: (t, p) => {
        const ej = Math.exp(p.jumpMu + 0.5 * p.jumpSigma * p.jumpSigma);
        return p.s0 * Math.exp(p.mu * t + p.lambda * t * (ej - 1));
      },
      exercises: [
        "Set λ = 0. You should recover GBM behavior.",
        "Set jump mean negative. The terminal distribution becomes more left-tailed.",
        "How could intraday data help distinguish a jump from a large continuous move?",
      ],
    },
    poisson: {
      label: "Poisson process",
      formula: "Nₜ = number of arrivals by time t",
      oneLine: "The count starts at zero and increases by one with each arrival.",
      why: "A Poisson process models the count of independent events arriving at a constant average rate.",
      intuition: "In a tiny interval dt, an event happens with probability about λdt. Counts over disjoint intervals are independent.",
      watch: "Mean and variance at time T should both be close to λT.",
      assumptions: ["jumps", "integer-valued", "independent increments", "stationary increments", "Markov"],
      pitfalls: "Real arrivals often cluster. If events excite future events, a Hawkes process may be better.",
      use: "arrival counts, default counts, trade counts, jump times",
      pathShape: "nondecreasing staircase paths",
      coreIdea: "random event counter",
      tableAssumptions: "constant rate, independent increments",
      controls: [{ key: "lambda", label: "arrival rate λ", min: 0.1, max: 30, step: 0.1, value: 10 }],
      simulate: simulatePoissonProcess,
      theory: theoryPoisson,
      meanAt: (t, p) => p.lambda * t,
      exercises: [
        "Check that the path never decreases and only jumps by integers.",
        "Increase λ. The staircase gets denser and begins to look almost linear at large rates.",
        "Compare sample mean and variance at T. For a Poisson process, both equal λT.",
      ],
    },
    fbm_h7: {
      label: "Fractional BM (persistent)",
      formula: "X(t) = σ Bᴴ(t)",
      oneLine: "Positively correlated increments make consecutive moves more likely to share a direction.",
      why: "Fractional Brownian motion with H above one half models persistent, correlated changes.",
      intuition: "The Hurst parameter H controls roughness and memory. H = 0.5 gives ordinary Brownian motion. H > 0.5 means persistence.",
      watch: "The lag-1 increment autocorrelation should be positive. Paths look smoother and trendier than ordinary BM.",
      assumptions: ["continuous", "Gaussian", "memory", "dependent increments"],
      pitfalls: "For H different from one half, fractional Brownian motion falls outside the usual semimartingale framework of Itô calculus.",
      use: "long-memory noise, rough/smooth path comparison, Hurst exponent intuition",
      pathShape: "continuous but smoother/trendier",
      coreIdea: "Gaussian process with correlated increments",
      tableAssumptions: "stationary but dependent increments",
      controls: [
        { key: "H", label: "Hurst H", min: 0.51, max: 0.9, step: 0.01, value: 0.7 },
        { key: "sigma", label: "scale σ", min: 0.1, max: 2, step: 0.05, value: 1 },
      ],
      simulate: simulateFBM,
      theory: theoryFBM,
      meanAt: () => 0,
      exercises: [
        "Compare H = 0.7 against Brownian motion. Consecutive increments are positively correlated.",
        "Lower H toward 0.51. It should approach ordinary Brownian behavior.",
        "What information about earlier increments is lost if you keep only the current value?",
      ],
    },
    fbm_h2: {
      label: "Fractional BM (rough)",
      formula: "X(t) = σ Bᴴ(t)",
      oneLine: "Negatively correlated increments make consecutive moves more likely to reverse direction.",
      why: "Fractional Brownian motion with H below one half models rougher paths with negatively correlated increments.",
      intuition: "H < 0.5 means anti-persistence. If the process moved up recently, the next increment tends to move down.",
      watch: "The lag-1 increment autocorrelation should be negative. The path oscillates more tightly than BM.",
      assumptions: ["continuous", "Gaussian", "memory", "dependent increments"],
      pitfalls: "Rough-looking sample paths do not automatically prove a rough-volatility model. Estimating H is delicate and sample-size sensitive.",
      use: "roughness intuition, volatility modeling motivation, anti-persistent noise",
      pathShape: "continuous, highly oscillatory",
      coreIdea: "Gaussian process with negatively correlated increments",
      tableAssumptions: "stationary but dependent increments",
      controls: [
        { key: "H", label: "Hurst H", min: 0.05, max: 0.49, step: 0.01, value: 0.2 },
        { key: "sigma", label: "scale σ", min: 0.1, max: 2, step: 0.05, value: 1 },
      ],
      simulate: simulateFBM,
      theory: theoryFBM,
      meanAt: () => 0,
      exercises: [
        "Compare H = 0.2 against Brownian motion. Consecutive increments should often reverse.",
        "Raise H toward 0.49. It becomes less rough and more Brownian-like.",
        "How does the average absolute increment change as you refine the time grid?",
      ],
    },
  };

  const commonControls = [
    { key: "paths", label: "number of paths", min: 4, max: 80, step: 1, value: 24, decimals: 0 },
    { key: "steps", label: "time steps", min: 60, max: 700, step: 20, value: 320, decimals: 0 },
    { key: "horizon", label: "time horizon T", min: 0.25, max: 5, step: 0.25, value: 1, decimals: 2 },
  ];

  for (const [key, def] of Object.entries(processDefs)) {
    state.params[key] = {};
    for (const c of def.controls) state.params[key][c.key] = c.value;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a += 0x6d2b79f5;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeRng(seed) {
    const uniform = mulberry32(seed);
    let spare = null;
    return {
      uniform,
      normal() {
        if (spare !== null) {
          const z = spare;
          spare = null;
          return z;
        }
        let u = 0,
          v = 0;
        while (u === 0) u = uniform();
        while (v === 0) v = uniform();
        const r = Math.sqrt(-2 * Math.log(u));
        const theta = 2 * Math.PI * v;
        spare = r * Math.sin(theta);
        return r * Math.cos(theta);
      },
      poisson(mean) {
        if (mean <= 0) return 0;
        if (mean < 30) {
          const L = Math.exp(-mean);
          let k = 0,
            p = 1;
          do {
            k++;
            p *= uniform();
          } while (p > L);
          return k - 1;
        }
        const val = Math.round(mean + Math.sqrt(mean) * this.normal());
        return Math.max(0, val);
      },
    };
  }

  function simulateBM(ctx, p) {
    const { nPaths, nSteps, T, rng } = ctx;
    const dt = T / nSteps;
    const paths = [];
    for (let i = 0; i < nPaths; i++) {
      const path = [p.x0];
      for (let k = 1; k <= nSteps; k++) {
        path.push(path[k - 1] + p.mu * dt + p.sigma * Math.sqrt(dt) * rng.normal());
      }
      paths.push(path);
    }
    return { paths, nSteps, T, note: "" };
  }

  function simulateGBM(ctx, p) {
    const { nPaths, nSteps, T, rng } = ctx;
    const dt = T / nSteps;
    const paths = [];
    for (let i = 0; i < nPaths; i++) {
      const path = [p.s0];
      for (let k = 1; k <= nSteps; k++) {
        const shock = (p.mu - 0.5 * p.sigma * p.sigma) * dt + p.sigma * Math.sqrt(dt) * rng.normal();
        path.push(path[k - 1] * Math.exp(shock));
      }
      paths.push(path);
    }
    return { paths, nSteps, T, note: "" };
  }

  function simulateOU(ctx, p) {
    const { nPaths, nSteps, T, rng } = ctx;
    // Exact Gaussian transition on the observation grid.
    const dt = T / nSteps;
    const decay = Math.exp(-p.theta * dt);
    const sd = p.sigma * Math.sqrt(-Math.expm1(-2 * p.theta * dt) / (2 * p.theta));
    const paths = [];
    for (let i = 0; i < nPaths; i++) {
      const path = [p.x0];
      for (let k = 1; k <= nSteps; k++) {
        const prev = path[k - 1];
        path.push(p.m + decay * (prev - p.m) + sd * rng.normal());
      }
      paths.push(path);
    }
    return { paths, nSteps, T, note: "" };
  }

  function simulateCIR(ctx, p) {
    const { nPaths, nSteps, T, rng } = ctx;
    const dt = T / nSteps;
    const paths = [];
    for (let i = 0; i < nPaths; i++) {
      const path = [Math.max(0, p.r0)];
      for (let k = 1; k <= nSteps; k++) {
        const prev = Math.max(path[k - 1], 0);
        const next = prev + p.kappa * (p.theta - prev) * dt + p.sigma * Math.sqrt(Math.max(prev, 0) * dt) * rng.normal();
        path.push(Math.max(0, next));
      }
      paths.push(path);
    }
    return { paths, nSteps, T, note: "CIR uses a projected Euler scheme. Clipping negative steps at zero introduces discretization error." };
  }

  function simulateJumpDiffusion(ctx, p) {
    const { nPaths, nSteps, T, rng } = ctx;
    const dt = T / nSteps;
    const paths = [];
    for (let i = 0; i < nPaths; i++) {
      const path = [p.s0];
      for (let k = 1; k <= nSteps; k++) {
        let logMove = (p.mu - 0.5 * p.sigma * p.sigma) * dt + p.sigma * Math.sqrt(dt) * rng.normal();
        const nJumps = rng.poisson(p.lambda * dt);
        for (let j = 0; j < nJumps; j++) {
          logMove += p.jumpMu + p.jumpSigma * rng.normal();
        }
        path.push(path[k - 1] * Math.exp(logMove));
      }
      paths.push(path);
    }
    return { paths, nSteps, T, note: "" };
  }

  function simulatePoissonProcess(ctx, p) {
    const { nPaths, nSteps, T, rng } = ctx;
    const dt = T / nSteps;
    const paths = [];
    for (let i = 0; i < nPaths; i++) {
      const path = [0];
      for (let k = 1; k <= nSteps; k++) {
        path.push(path[k - 1] + rng.poisson(p.lambda * dt));
      }
      paths.push(path);
    }
    return { paths, nSteps, T, note: "" };
  }

  function cholesky(A) {
    const n = A.length;
    const L = Array.from({ length: n }, () => new Float64Array(n));
    for (let i = 0; i < n; i++) {
      for (let j = 0; j <= i; j++) {
        let sum = A[i][j];
        for (let k = 0; k < j; k++) sum -= L[i][k] * L[j][k];
        if (i === j) {
          L[i][j] = Math.sqrt(Math.max(sum, 0));
        } else {
          L[i][j] = L[j][j] > 1e-12 ? sum / L[j][j] : 0;
        }
      }
    }
    return L;
  }

  function simulateFBM(ctx, p) {
    const { nPaths, T, rng } = ctx;
    const requestedSteps = ctx.nSteps;
    const nSteps = Math.min(requestedSteps, 260);
    const H = p.H;
    const m = nSteps + 1;
    const cov = Array.from({ length: m }, () => new Float64Array(m));
    for (let i = 0; i < m; i++) {
      const ti = (i / nSteps) * T;
      for (let j = 0; j <= i; j++) {
        const tj = (j / nSteps) * T;
        const v = 0.5 * (Math.pow(ti, 2 * H) + Math.pow(tj, 2 * H) - Math.pow(Math.abs(ti - tj), 2 * H));
        cov[i][j] = v;
        cov[j][i] = v;
      }
    }
    const L = cholesky(cov);
    const paths = [];
    for (let pi = 0; pi < nPaths; pi++) {
      const z = new Float64Array(m);
      for (let i = 0; i < m; i++) z[i] = rng.normal();
      const path = new Array(m);
      for (let i = 0; i < m; i++) {
        let s = 0;
        for (let j = 0; j <= i; j++) s += L[i][j] * z[j];
        path[i] = p.sigma * s;
      }
      paths.push(path);
    }
    const note =
      requestedSteps > nSteps
        ? `fBM simulation capped at ${nSteps} steps to keep Cholesky simulation responsive.`
        : "This simulation uses a Cholesky factorization of the covariance matrix.";
    return { paths, nSteps, T, note };
  }

  function theoryBM(T, p) {
    return {
      mean: p.x0 + p.mu * T,
      variance: p.sigma * p.sigma * T,
      extra: [
        ["variance rate", formatNum(p.sigma * p.sigma), "σ²"],
        ["terminal law", "Normal", "X_T ~ N(x₀+μT, σ²T)"],
      ],
    };
  }

  function theoryGBM(T, p) {
    const mean = p.s0 * Math.exp(p.mu * T);
    const variance = p.s0 * p.s0 * Math.exp(2 * p.mu * T) * (Math.exp(p.sigma * p.sigma * T) - 1);
    return {
      mean,
      variance,
      extra: [
        ["terminal law", "Lognormal", "log S_T is normal"],
        ["positivity", "yes", "multiplicative construction"],
      ],
    };
  }

  function theoryOU(T, p) {
    const e = Math.exp(-p.theta * T);
    const mean = p.m + (p.x0 - p.m) * e;
    const variance = ((p.sigma * p.sigma) / (2 * p.theta)) * (1 - Math.exp(-2 * p.theta * T));
    return {
      mean,
      variance,
      extra: [
        ["long-run variance", formatNum((p.sigma * p.sigma) / (2 * p.theta)), "as T → ∞"],
        ["half-life", formatNum(Math.log(2) / p.theta), "time to halve deviation"],
      ],
    };
  }

  function theoryCIR(T, p) {
    const e = Math.exp(-p.kappa * T);
    const mean = p.theta + (p.r0 - p.theta) * e;
    const variance = (p.r0 * p.sigma * p.sigma * e * (1 - e)) / p.kappa + (p.theta * p.sigma * p.sigma * Math.pow(1 - e, 2)) / (2 * p.kappa);
    const feller = 2 * p.kappa * p.theta - p.sigma * p.sigma;
    return {
      mean,
      variance,
      extra: [
        ["Feller gap", formatNum(feller), "2κθ − σ² (zero is inaccessible if ≥ 0 from a positive start)"],
        ["nonnegative", "yes in theory", "simulation uses truncation"],
      ],
    };
  }

  function theoryJumpDiffusion(T, p) {
    const ej = Math.exp(p.jumpMu + 0.5 * p.jumpSigma * p.jumpSigma);
    const e2j = Math.exp(2 * p.jumpMu + 2 * p.jumpSigma * p.jumpSigma);
    const mean = p.s0 * Math.exp(p.mu * T + p.lambda * T * (ej - 1));
    const second = p.s0 * p.s0 * Math.exp((2 * p.mu + p.sigma * p.sigma) * T + p.lambda * T * (e2j - 1));
    return {
      mean,
      variance: Math.max(0, second - mean * mean),
      extra: [
        ["expected jumps", formatNum(p.lambda * T), "λT"],
        ["mean jump multiplier", formatNum(ej), "E[e^Y]"],
      ],
    };
  }

  function theoryPoisson(T, p) {
    return {
      mean: p.lambda * T,
      variance: p.lambda * T,
      extra: [
        ["mean = variance", "yes", "both are λT"],
        ["integer-valued", "yes", "counts events"],
      ],
    };
  }

  function theoryFBM(T, p) {
    const rho1 = 0.5 * (Math.pow(2, 2 * p.H) - 2);
    return {
      mean: 0,
      variance: p.sigma * p.sigma * Math.pow(T, 2 * p.H),
      extra: [
        ["theoretical lag-1 corr.", formatNum(rho1), "0.5(2^(2H)−2)"],
        ["ordinary BM when", "H = 0.5", "memory disappears"],
      ],
    };
  }

  function getContext() {
    return {
      nPaths: Number(state.common.paths),
      nSteps: Number(state.common.steps),
      T: Number(state.common.horizon),
      rng: makeRng(Number(state.seed)),
    };
  }

  function simulate() {
    const def = processDefs[state.current];
    const params = state.params[state.current];
    state.sim = def.simulate(getContext(), params);
    state.stats = terminalStats();
    renderAll();
  }

  function mean(xs) {
    return xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
  }

  function variance(xs) {
    if (xs.length < 2) return 0;
    const m = mean(xs);
    return xs.reduce((s, x) => s + (x - m) * (x - m), 0) / (xs.length - 1);
  }

  function quantile(xs, q) {
    if (!xs.length) return NaN;
    const sorted = [...xs].sort((a, b) => a - b);
    const pos = (sorted.length - 1) * q;
    const lo = Math.floor(pos);
    const hi = Math.ceil(pos);
    if (lo === hi) return sorted[lo];
    return sorted[lo] * (hi - pos) + sorted[hi] * (pos - lo);
  }

  function incrementAutocorr(paths) {
    const a = [],
      b = [];
    for (const p of paths) {
      for (let k = 2; k < p.length; k++) {
        a.push(p[k - 1] - p[k - 2]);
        b.push(p[k] - p[k - 1]);
      }
    }
    if (a.length < 3) return NaN;
    const ma = mean(a),
      mb = mean(b);
    let cov = 0,
      va = 0,
      vb = 0;
    for (let i = 0; i < a.length; i++) {
      cov += (a[i] - ma) * (b[i] - mb);
      va += (a[i] - ma) * (a[i] - ma);
      vb += (b[i] - mb) * (b[i] - mb);
    }
    return va && vb ? cov / Math.sqrt(va * vb) : NaN;
  }

  function pathRoughness(paths) {
    const vals = [];
    for (const p of paths) {
      for (let k = 1; k < p.length; k++) vals.push(Math.abs(p[k] - p[k - 1]));
    }
    return mean(vals);
  }

  function terminalStats() {
    const paths = state.sim.paths;
    const final = paths.map((p) => p[p.length - 1]);
    const all = paths.flat();
    const def = processDefs[state.current];
    const theory = def.theory(state.sim.T, state.params[state.current]);
    return {
      final,
      sampleMean: mean(final),
      sampleVar: variance(final),
      q05: quantile(final, 0.05),
      q50: quantile(final, 0.5),
      q95: quantile(final, 0.95),
      min: Math.min(...all),
      max: Math.max(...all),
      negProb: final.filter((x) => x < 0).length / final.length,
      incCorr: incrementAutocorr(paths),
      roughness: pathRoughness(paths),
      theory,
    };
  }

  function formatNum(x) {
    if (x === null || x === undefined || Number.isNaN(x)) return "n/a";
    if (!Number.isFinite(x)) return String(x);
    const ax = Math.abs(x);
    if (ax !== 0 && (ax < 0.001 || ax > 10000)) return x.toExponential(2);
    if (ax < 1) return x.toFixed(4);
    if (ax < 100) return x.toFixed(3);
    return x.toFixed(1);
  }

  function css(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function setupCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = rect.width;
    const h = rect.height;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, W: w, H: h };
  }

  function drawPaths() {
    const canvas = document.getElementById("pathsCanvas");
    const { ctx, W, H } = setupCanvas(canvas);
    ctx.clearRect(0, 0, W, H);
    if (!state.sim) return;

    const def = processDefs[state.current];
    const p = state.params[state.current];
    const paths = state.sim.paths;
    const stats = state.stats;

    let minV = stats.min;
    let maxV = stats.max;
    if (document.getElementById("showBand").checked) {
      minV = Math.min(minV, stats.q05);
      maxV = Math.max(maxV, stats.q95);
    }
    if (document.getElementById("showMean").checked) {
      minV = Math.min(minV, stats.theory.mean);
      maxV = Math.max(maxV, stats.theory.mean);
    }
    if (state.current === "ou" || state.current === "cir") {
      const level = state.current === "ou" ? p.m : p.theta;
      minV = Math.min(minV, level);
      maxV = Math.max(maxV, level);
    }
    if (document.getElementById("sameScale").checked) {
      const m = Math.max(Math.abs(minV), Math.abs(maxV));
      minV = -m;
      maxV = m;
    }
    if (Math.abs(maxV - minV) < 1e-12) {
      minV -= 1;
      maxV += 1;
    }
    const span = maxV - minV;
    minV -= 0.06 * span;
    maxV += 0.06 * span;

    const padL = 60,
      padR = 24,
      padT = 24,
      padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xOf = (k) => padL + (k / state.sim.nSteps) * plotW;
    const yOf = (v) => padT + (1 - (v - minV) / (maxV - minV)) * plotH;
    const tOfK = (k) => (k / state.sim.nSteps) * state.sim.T;

    ctx.fillStyle = css("--panel");
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = css("--line");
    ctx.lineWidth = 1;
    ctx.font = "11px " + css("--sans");
    ctx.fillStyle = css("--muted");

    for (let i = 0; i <= 4; i++) {
      const y = padT + (i / 4) * plotH;
      ctx.globalAlpha = i === 4 ? 1 : 0.65;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(W - padR, y);
      ctx.stroke();
      const val = maxV - (i / 4) * (maxV - minV);
      ctx.textAlign = "right";
      ctx.fillText(formatNum(val), padL - 8, y + 4, padL - 10);
    }
    ctx.globalAlpha = 1;

    for (let i = 0; i <= 4; i++) {
      const x = padL + (i / 4) * plotW;
      ctx.strokeStyle = css("--line");
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + plotH);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = css("--muted");
      ctx.textAlign = "center";
      ctx.fillText(String((i / 4) * state.sim.T), x, H - 17);
    }

    if (minV < 0 && maxV > 0) {
      ctx.strokeStyle = css("--muted");
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(padL, yOf(0));
      ctx.lineTo(W - padR, yOf(0));
      ctx.stroke();
      ctx.setLineDash([]);
    }

    if (state.current === "ou") drawHorizontal(ctx, padL, W - padR, yOf(p.m), css("--good"), "long-run mean");
    if (state.current === "cir") drawHorizontal(ctx, padL, W - padR, yOf(p.theta), css("--good"), "long-run mean");

    if (document.getElementById("showBand").checked) {
      ctx.strokeStyle = css("--muted");
      ctx.setLineDash([3, 5]);
      ctx.globalAlpha = 0.75;
      ctx.beginPath();
      ctx.moveTo(padL, yOf(stats.q05));
      ctx.lineTo(W - padR, yOf(stats.q05));
      ctx.moveTo(padL, yOf(stats.q95));
      ctx.lineTo(W - padR, yOf(stats.q95));
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.setLineDash([]);
    }

    for (let i = 0; i < paths.length; i++) {
      const path = paths[i];
      ctx.strokeStyle = BASE_COLORS[i % BASE_COLORS.length];
      ctx.lineWidth = 1.25;
      ctx.globalAlpha = Math.max(0.22, 0.82 - paths.length / 130);
      ctx.beginPath();
      ctx.moveTo(xOf(0), yOf(path[0]));
      for (let k = 1; k < path.length; k++) {
        if (state.current === "poisson") {
          ctx.lineTo(xOf(k), yOf(path[k - 1]));
        }
        ctx.lineTo(xOf(k), yOf(path[k]));
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    if (document.getElementById("showMean").checked) {
      const meanPath = [];
      for (let k = 0; k < paths[0].length; k++) meanPath.push(mean(paths.map((path) => path[k])));
      ctx.strokeStyle = css("--text");
      ctx.lineWidth = 3.0;
      ctx.globalAlpha = 0.92;
      ctx.beginPath();
      ctx.moveTo(xOf(0), yOf(meanPath[0]));
      for (let k = 1; k < meanPath.length; k++) ctx.lineTo(xOf(k), yOf(meanPath[k]));
      ctx.stroke();
      ctx.globalAlpha = 1;

      if (def.meanAt) {
        ctx.strokeStyle = css("--accent");
        ctx.setLineDash([7, 5]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(xOf(0), yOf(def.meanAt(0, p)));
        for (let k = 1; k < paths[0].length; k++) ctx.lineTo(xOf(k), yOf(def.meanAt(tOfK(k), p)));
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    ctx.strokeStyle = css("--text");
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + plotH);
    ctx.lineTo(W - padR, padT + plotH);
    ctx.stroke();

    ctx.fillStyle = css("--muted");
    ctx.textAlign = "center";
    ctx.font = "12px " + css("--sans");
    ctx.fillText("time t", padL + plotW / 2, H - 2);
  }

  function drawHorizontal(ctx, x1, x2, y, color, label) {
    ctx.strokeStyle = color;
    ctx.setLineDash([6, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = color;
    ctx.font = "11px " + css("--sans");
    ctx.textAlign = "left";
    ctx.fillText(label, x1 + 6, y - 6);
  }

  function drawHistogram() {
    const canvas = document.getElementById("histogram");
    const { ctx, W, H } = setupCanvas(canvas);
    ctx.clearRect(0, 0, W, H);
    if (!state.sim) return;

    const stats = state.stats;
    const data = stats.final;
    let minV = Math.min(...data),
      maxV = Math.max(...data);
    if (Math.abs(maxV - minV) < 1e-12) {
      minV -= 1;
      maxV += 1;
    }
    const bins = Math.min(28, Math.max(8, Math.floor(Math.sqrt(data.length) * 2)));
    const counts = new Array(bins).fill(0);
    for (const x of data) {
      const idx = Math.min(bins - 1, Math.max(0, Math.floor(((x - minV) / (maxV - minV)) * bins)));
      counts[idx]++;
    }
    const maxC = Math.max(...counts, 1);
    const padL = 40,
      padR = 32,
      padT = 14,
      padB = 32;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    ctx.fillStyle = css("--panel");
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = css("--line");
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + plotH);
    ctx.lineTo(W - padR, padT + plotH);
    ctx.stroke();

    const barW = plotW / bins;
    ctx.fillStyle = css("--accent");
    ctx.globalAlpha = 0.75;
    for (let i = 0; i < bins; i++) {
      const h = (counts[i] / maxC) * plotH;
      ctx.fillRect(padL + i * barW + 1, padT + plotH - h, Math.max(1, barW - 2), h);
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = css("--muted");
    ctx.font = "11px " + css("--sans");
    ctx.textAlign = "center";
    ctx.fillText(formatNum(minV), padL, H - 10);
    ctx.fillText(formatNum(maxV), W - padR, H - 10);
    if (W > 310) ctx.fillText("terminal value", padL + plotW / 2, H - 10);
    ctx.textAlign = "right";
    ctx.fillText(String(maxC), padL - 6, padT + 5);
  }

  function bindModelSelector() {
    const select = document.getElementById("model");
    for (const [id, def] of Object.entries(processDefs)) select.add(new Option(def.label, id));
    select.addEventListener("change", () => {
      state.current = select.value;
      renderParamControls();
      simulate();
    });
  }

  function renderCommonControls() {
    const box = document.getElementById("commonControls");
    box.innerHTML = "";
    for (const c of commonControls) {
      const row = document.createElement("div");
      row.className = "control";
      row.innerHTML = `
          <label for="common-${c.key}">${c.label}</label>
          <output id="out-common-${c.key}">${formatControl(state.common[c.key], c.decimals)}</output>
          <input id="common-${c.key}" type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${state.common[c.key]}">
        `;
      box.appendChild(row);
      const input = row.querySelector("input");
      const output = row.querySelector("output");
      input.addEventListener("input", () => {
        state.common[c.key] = Number(input.value);
        output.textContent = formatControl(state.common[c.key], c.decimals);
        simulate();
      });
    }
  }

  function renderParamControls() {
    const box = document.getElementById("paramControls");
    box.innerHTML = "";
    const def = processDefs[state.current];
    const params = state.params[state.current];
    for (const c of def.controls) {
      const row = document.createElement("div");
      row.className = "control";
      row.innerHTML = `
          <label for="param-${c.key}">${c.label}</label>
          <output id="out-param-${c.key}">${formatControl(params[c.key], decimalsFromStep(c.step))}</output>
          <input id="param-${c.key}" type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${params[c.key]}">
        `;
      box.appendChild(row);
      const input = row.querySelector("input");
      const output = row.querySelector("output");
      input.addEventListener("input", () => {
        params[c.key] = Number(input.value);
        output.textContent = formatControl(params[c.key], decimalsFromStep(c.step));
        simulate();
      });
    }
  }

  function formatControl(x, decimals) {
    if (decimals === 0) return String(Math.round(x));
    return Number(x).toFixed(decimals);
  }

  function decimalsFromStep(step) {
    const s = String(step);
    return s.includes(".") ? s.split(".")[1].length : 0;
  }

  function renderTheory() {
    const def = processDefs[state.current];
    document.getElementById("procTitle").textContent = def.label;
    document.getElementById("procFormula").textContent = def.formula;
    document.getElementById("procOneLine").textContent = def.oneLine;
    document.getElementById("chartCaption").textContent = state.sim.note ? `${def.watch} ${state.sim.note}` : def.watch;

    const theoryBody = document.getElementById("theoryBody");
    theoryBody.innerHTML = `
        <p><strong>Why this model?</strong> ${def.why}</p>
        <p><strong>Mechanism.</strong> ${def.intuition}</p>
        <p><strong>Limitations.</strong> ${def.pitfalls}</p>
      `;

    document.getElementById("tagRow").textContent = def.assumptions.join(" · ");
  }

  function renderStats() {
    const box = document.getElementById("statsGrid");
    const stats = state.stats;
    const theory = stats.theory;
    const rows = [
      ["sample mean", formatNum(stats.sampleMean), `theory ${formatNum(theory.mean)}`],
      ["sample variance", formatNum(stats.sampleVar), `theory ${formatNum(theory.variance)}`],
      ["5% / median / 95%", `${formatNum(stats.q05)} / ${formatNum(stats.q50)} / ${formatNum(stats.q95)}`, "empirical quantiles"],
      ["P(final < 0)", formatNum(stats.negProb), "should be 0 for positive models"],
      ["lag-1 inc. corr.", formatNum(stats.incCorr), "memory diagnostic"],
      ["avg |increment|", formatNum(stats.roughness), "path roughness proxy"],
      ...theory.extra,
    ];
    box.innerHTML = "";
    for (const [name, value, sub] of rows) {
      const div = document.createElement("div");
      div.className = "stat";
      div.innerHTML = `<div class="name">${name}</div><div class="value">${value}</div><div class="sub">${sub}</div>`;
      box.appendChild(div);
    }
  }

  function renderExercises() {
    const box = document.getElementById("exerciseList");
    const def = processDefs[state.current];
    box.innerHTML = "";
    for (const item of def.exercises) {
      const li = document.createElement("li");
      li.textContent = item;
      box.appendChild(li);
    }
  }

  function renderComparisonTable() {
    const body = document.querySelector("#comparisonTable tbody");
    body.innerHTML = "";
    for (const [key, def] of Object.entries(processDefs)) {
      const tr = document.createElement("tr");
      if (key === state.current) tr.className = "selected";
      tr.innerHTML = `
          <td><strong>${def.label}</strong><br><code>${def.formula}</code></td>
          <td>${def.coreIdea}</td>
          <td>${def.pathShape}</td>
          <td>${def.tableAssumptions}</td>
          <td>${def.use}</td>
        `;
      body.appendChild(tr);
    }
  }

  function renderAll() {
    renderTheory();
    renderStats();
    renderExercises();
    renderComparisonTable();
    drawPaths();
    drawHistogram();
  }

  function resetCurrentParams() {
    const def = processDefs[state.current];
    state.params[state.current] = {};
    for (const c of def.controls) state.params[state.current][c.key] = c.value;
    for (const control of commonControls) state.common[control.key] = control.value;
    state.seed = 1337;
    document.getElementById("seed").value = state.seed;
    for (const id of ["showMean", "showBand", "sameScale"]) document.getElementById(id).checked = id === "showMean";
    renderCommonControls();
    renderParamControls();
    simulate();
  }

  function init() {
    bindModelSelector();
    renderCommonControls();
    renderParamControls();

    document.getElementById("seed").addEventListener("change", (e) => {
      state.seed = Math.min(999999, Math.max(0, Math.trunc(Number(e.target.value))));
      e.target.value = state.seed;
      simulate();
    });
    document.getElementById("resample").addEventListener("click", () => {
      state.seed = (Number(state.seed) + 9973) % 1_000_000;
      document.getElementById("seed").value = state.seed;
      simulate();
    });
    document.getElementById("reset").addEventListener("click", resetCurrentParams);
    for (const id of ["showMean", "showBand", "sameScale"]) {
      document.getElementById(id).addEventListener("change", renderAll);
    }
    window.addEventListener("resize", () => {
      drawPaths();
      drawHistogram();
    });

    simulate();
  }

  init();
  function redraw() {
    drawPaths();
    drawHistogram();
  }
  document.fonts.ready.then(redraw);
  new MutationObserver(redraw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();
