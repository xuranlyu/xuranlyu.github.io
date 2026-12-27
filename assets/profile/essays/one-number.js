(() => {
  const box = document.getElementById("on-lab");
  if (!box) return;
  const $ = (s) => box.querySelector(s);
  const range = $("input");
  const sizes = [...box.querySelectorAll(".sizes button")];
  const pathSvg = $(".path");
  const lawSvg = $(".law");
  const top = 2.5;
  const bins = 25;
  let n = 1024;
  let steps = [];
  let z = [];
  let size = 0;
  let count = new Array(bins).fill(0);
  let walks = 0;
  let curve = null;

  const toss = () => Array.from({ length: n }, () => (Math.random() < 0.5 ? -1 : 1));
  const total = (a) => {
    let x = 0;
    let s = 0;
    for (const v of a) {
      x += v;
      s += x * x;
    }
    return s / n ** 2;
  };
  const coef = (a) =>
    Array.from({ length: +range.max }, (_, k) => {
      const w = (k + 0.5) * Math.PI;
      let s = 0;
      for (let j = 0; j < n; j++) s += a[j] * Math.cos((w * j) / n);
      return (Math.SQRT2 * s) / (w * Math.sqrt(n));
    });
  const add = (v) => {
    walks++;
    if (v < top) count[Math.floor((v / top) * bins)]++;
  };
  const f = (v) => v.toFixed(3);

  function drawPath() {
    const K = +range.value;
    const w = Math.max(280, pathSvg.clientWidth || 700);
    const h = w < 520 ? 220 : 270;
    const r = Math.sqrt(n);
    const walk = [0];
    for (const v of steps) walk.push(walk[walk.length - 1] + v / r);
    const sum = [];
    for (let i = 0; i <= 240; i++) {
      let y = 0;
      for (let k = 0; k < K; k++) y += z[k] * Math.SQRT2 * Math.sin(((k + 0.5) * Math.PI * i) / 240);
      sum.push(y);
    }
    const hi = Math.max(0.3, ...walk, ...sum);
    const lo = Math.min(-0.3, ...walk, ...sum);
    const X = (t) => 1 + t * (w - 2);
    const Y = (v) => 8 + ((hi - v) / (hi - lo)) * (h - 34);
    let d = `M${X(0)} ${Y(0).toFixed(1)}`;
    for (let t = 1; t <= n; t++) d += `V${Y(walk[t]).toFixed(1)}H${X(t / n).toFixed(1)}`;
    const e = sum.map((v, i) => (i ? "L" : "M") + X(i / 240).toFixed(1) + " " + Y(v).toFixed(1)).join("");
    pathSvg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    pathSvg.style.height = h + "px";
    pathSvg.innerHTML =
      `<path class="grid" d="M0 ${Y(0).toFixed(1)}H${w}"/><path class="walk" d="${d}"/><path class="waves" d="${e}"/>` +
      `<text x="0" y="${h - 2}">0</text><text x="${w}" y="${h - 2}" text-anchor="end">${n.toLocaleString("en-US")} tosses</text>`;
    const part = z.slice(0, K).reduce((s, v) => s + v * v, 0);
    const bound = 2 / (Math.PI ** 2 * K);
    const which = K === 1 ? "The first wave has" : `The first ${K} waves have`;
    $(".said").innerHTML =
      `The number of this walk is <b>${f(size)}</b>. ${which} <b class="w">${f(part)}</b> of it, and ${f(Math.max(0, +f(size) - +f(part)))} is left. ` +
      `On average at most ${f(bound)} is left, for any number of tosses.`;
    $("output").textContent = K;
    pathSvg.setAttribute(
      "aria-label",
      `A walk of ${n} tosses with the number ${f(size)}, and the sum of its first ${K} waves, which have ${f(part)}`
    );
  }

  function drawLaw() {
    if (!curve) return;
    const w = Math.max(280, lawSvg.clientWidth || 700);
    const h = w < 520 ? 190 : 220;
    const X = (v) => (v / top) * w;
    const Y = (v) => h - 22 - (v / 2.9) * (h - 30);
    const wide = top / bins;
    let s = "";
    count.forEach((c, i) => {
      const v = c / walks / wide;
      if (c)
        s += `<rect class="bar" x="${(X(i * wide) + 0.5).toFixed(1)}" y="${Y(Math.min(v, 2.9)).toFixed(1)}" width="${(X(wide) - 1).toFixed(1)}" height="${(Y(0) - Y(Math.min(v, 2.9))).toFixed(1)}"/>`;
    });
    s += `<path class="limit" d="M0 ${Y(0)}${curve.x.map((v, i) => `L${X(v).toFixed(1)} ${Y(curve.y[i]).toFixed(1)}`).join("")}"/><path class="grid" d="M0 ${Y(0)}H${w}"/>`;
    for (let v = 0; v <= top; v += 0.5)
      s += `<text x="${X(v)}" y="${h - 4}" text-anchor="${v === 0 ? "start" : v === top ? "end" : "middle"}">${v}</text>`;
    lawSvg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    lawSvg.style.height = h + "px";
    lawSvg.innerHTML = s;
    $(".count").textContent = walks === 1 ? "One walk so far, and the limit." : `${walks.toLocaleString("en-US")} walks so far, and the limit.`;
  }

  function again() {
    steps = toss();
    size = total(steps);
    z = coef(steps);
    add(size);
    drawPath();
    drawLaw();
  }
  function restart() {
    count = new Array(bins).fill(0);
    walks = 0;
    for (const b of sizes) b.setAttribute("aria-pressed", String(+b.value === n));
    again();
  }

  range.addEventListener("input", drawPath);
  $(".toss").addEventListener("click", again);
  $(".more").addEventListener("click", () => {
    for (let i = 0; i < 200; i++) add(total(toss()));
    drawLaw();
  });
  for (const b of sizes) {
    b.addEventListener("click", () => {
      n = +b.value;
      restart();
    });
  }
  let width = 0;
  new ResizeObserver(() => {
    if (pathSvg.clientWidth === width) return;
    width = pathSvg.clientWidth;
    drawPath();
    drawLaw();
  }).observe(box);
  restart();
  fetch(box.dataset.src)
    .then((r) => r.json())
    .then((d) => {
      curve = d;
      drawLaw();
    });
})();
