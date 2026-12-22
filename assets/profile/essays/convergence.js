(() => {
  const box = document.getElementById("cv-lab");
  if (!box) return;
  const $ = (s) => box.querySelector(s);
  const N = 127;
  const range = $("input");
  const plot = $(".plot");
  const row = (n) => {
    const k = Math.floor(Math.log2(n));
    return [2 ** -k, n - 2 ** k];
  };
  const TAU = 2 * Math.PI;

  // f(n, x), then the length where |f| > 1/2, the integrals of |f| and f², and the integral of f from 0 to x.
  const kinds = {
    typewriter: {
      f: (n, x) => {
        const [d, j] = row(n);
        return x >= j * d && x < (j + 1) * d ? 1 : 0;
      },
      jumps: (n) => {
        const [d, j] = row(n);
        return [j * d, (j + 1) * d];
      },
      bad: (n) => row(n)[0],
      one: (n) => row(n)[0],
      two: (n) => row(n)[0],
      left: (n, x) => {
        const [d, j] = row(n);
        return Math.min(Math.max(x - j * d, 0), d);
      },
      goes: [0, 1, 1, 1, 1],
      top: 1.15,
    },
    spike: {
      f: (n, x) => (x > 0 && x < 1 / n ? n : 0),
      jumps: (n) => [0, 1 / n],
      bad: (n) => 1 / n,
      one: () => 1,
      two: (n) => n,
      left: (n, x) => Math.min(n * x, 1),
      goes: [1, 1, 0, 0, 0],
    },
    root: {
      f: (n, x) => (x > 0 && x < 1 / n ? Math.sqrt(n) : 0),
      jumps: (n) => [0, 1 / n],
      bad: (n) => 1 / n,
      one: (n) => 1 / Math.sqrt(n),
      two: () => 1,
      left: (n, x) => Math.min(Math.sqrt(n) * x, 1 / Math.sqrt(n)),
      goes: [1, 1, 1, 0, 1],
    },
    wave: {
      f: (n, x) => Math.sin(TAU * n * x),
      bad: () => 2 / 3,
      one: () => 2 / Math.PI,
      two: () => 1 / 2,
      left: (n, x) => (1 - Math.cos(TAU * n * x)) / (TAU * n),
      goes: [0, 0, 0, 0, 1],
      low: -1.15,
      top: 1.15,
    },
    power: {
      f: (n, x) => x ** n,
      bad: (n) => 1 - 2 ** (-1 / n),
      one: (n) => 1 / (n + 1),
      two: (n) => 1 / (2 * n + 1),
      left: (n, x) => x ** (n + 1) / (n + 1),
      goes: [1, 1, 1, 1, 1],
      top: 1.15,
    },
  };
  let kind = "typewriter";
  let x0 = 0.62;

  const at = (k, n) => [k.f(n, x0), k.bad(n), k.one(n), k.two(n), k.left(n, x0)];

  function draw() {
    const k = kinds[kind];
    const n = +range.value;
    const w = Math.max(280, plot.clientWidth || 700);
    const h = w < 520 ? 190 : 230;
    const low = k.low ?? 0;
    const top = k.top ?? Math.max(1.15, k.f(n, 0.5 / n) * 1.12);
    const X = (x) => 6 + x * (w - 12);
    const Y = (v) => h - 22 - ((v - low) / (top - low)) * (h - 32);
    let path = "";
    if (k.jumps) {
      const [a, b] = k.jumps(n);
      const v = k.f(n, (a + b) / 2);
      path = `M${X(0)} ${Y(0)}H${X(a)}V${Y(v)}H${X(b)}V${Y(0)}H${X(1)}`;
    } else {
      const m = 1200;
      for (let i = 0; i <= m; i++) path += (i ? "L" : "M") + X(i / m).toFixed(1) + " " + Y(k.f(n, i / m)).toFixed(1);
    }
    const v0 = k.f(n, x0);
    plot.setAttribute("viewBox", `0 0 ${w} ${h}`);
    plot.style.height = h + "px";
    plot.innerHTML =
      `<path class="grid" d="M${X(0)} ${Y(0)}H${X(1)}"/><path class="fill" d="${path}L${X(1)} ${Y(0)}H${X(0)}Z"/><path class="fn" d="${path}"/>` +
      `<path class="at" d="M${X(x0)} 4V${h - 20}"/><circle cx="${X(x0)}" cy="${Y(v0)}" r="6"/>` +
      `<text x="${X(0)}" y="${h - 4}">0</text><text x="${X(1)}" y="${h - 4}" text-anchor="end">1</text><text class="you" x="${X(x0)}" y="${h - 4}" text-anchor="middle">${x0.toFixed(2)}</text>`;
    const now = at(k, n);
    const all = Array.from({ length: N }, (_, i) => at(k, i + 1));
    box.querySelectorAll(".gauge").forEach((g, i) => {
      const s = g.querySelector("svg");
      const lo = Math.min(0, ...all.map((a) => a[i]));
      const hi = Math.max(1e-9, ...all.map((a) => a[i]));
      const gx = (m) => 2 + (Math.log(m) / Math.log(N)) * 196;
      const gy = (v) => 40 - ((v - lo) / (hi - lo)) * 36;
      const line = (from, to) =>
        all
          .slice(from - 1, to)
          .map((a, m) => (m ? "L" : "M") + gx(from + m).toFixed(1) + " " + gy(a[i]).toFixed(1))
          .join("");
      s.innerHTML = `<path class="grid" d="M2 ${gy(0)}H198"/><path class="rest" d="${line(1, N)}"/><path class="fn" d="${line(1, n)}"/><circle cx="${gx(n)}" cy="${gy(now[i])}" r="4"/>`;
      g.querySelector("output").textContent = Math.abs(now[i]) >= 10 ? now[i].toFixed(0) : now[i].toFixed(3).replace("-0.000", "0.000");
      const verdict = g.querySelector("b");
      verdict.textContent = k.goes[i] ? "goes to 0" : "does not go to 0";
      verdict.className = k.goes[i] ? "yes" : "no";
    });
    $(".n").textContent = n;
    for (const b of box.querySelectorAll("[data-kind]")) b.setAttribute("aria-pressed", String(b.dataset.kind === kind));
  }

  const move = (e) => {
    const r = plot.getBoundingClientRect();
    x0 = Math.min(0.99, Math.max(0.01, (e.clientX - r.left - 6) / (r.width - 12)));
    draw();
  };
  plot.addEventListener("pointerdown", (e) => {
    plot.setPointerCapture(e.pointerId);
    move(e);
  });
  plot.addEventListener("pointermove", (e) => e.buttons && move(e));
  range.addEventListener("input", draw);
  for (const b of box.querySelectorAll("[data-kind]")) {
    b.addEventListener("click", () => {
      kind = b.dataset.kind;
      draw();
    });
  }
  let timer;
  const play = $(".play");
  play.addEventListener("click", () => {
    if (timer) {
      clearInterval(timer);
      timer = 0;
    } else {
      if (+range.value >= N) range.value = 1;
      timer = setInterval(() => {
        range.value = +range.value + 1;
        draw();
        if (+range.value >= N) play.click();
      }, 90);
    }
    play.textContent = timer ? "Stop" : "Let it run";
  });
  new ResizeObserver(draw).observe(plot.parentNode);
  draw();
})();
