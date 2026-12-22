(() => {
  const box = document.getElementById("ft-lab");
  if (!box) return;
  const $ = (s) => box.querySelector(s);
  const range = $("input");
  const buttons = [...box.querySelectorAll("button")];
  const svg = $("svg");
  let data;
  let past = false;

  const big = [
    [1e18, "quintillion"],
    [1e15, "quadrillion"],
    [1e12, "trillion"],
    [1e9, "billion"],
    [1e6, "million"],
  ];
  const money = (v) => {
    const b = big.find((x) => v >= x[0]);
    if (!b) return "$" + Math.round(v).toLocaleString("en-US");
    const q = v / b[0];
    return "$" + (q < 100 ? Number(q.toPrecision(2)) : Math.round(q)) + " " + b[1];
  };

  function draw() {
    const i = +range.value;
    const mine = past ? data.honest[i] : data.cheat[i];
    const stats = past ? data.hs[i] : data.cs[i];
    const w = Math.max(280, svg.clientWidth || 700);
    const h = w < 520 ? 270 : 330;
    const top = 20;
    const x = (t) => 46 + ((t - 1933) / 94) * (w - 56);
    const y = (v) => h - 26 - ((v + 1) / 21) * (h - 40);
    const line = (a) => a.map((v, k) => (k ? "L" : "M") + x(data.t[k]).toFixed(1) + " " + y(v).toFixed(1)).join("");
    let s = "";
    const ticks = [
      [0, "$1"],
      [6, "million"],
      [12, "trillion"],
      [18, "10¹⁸"],
    ];
    for (const [v, name] of ticks) {
      s += `<path class="grid" d="M46 ${y(v)}H${w - 10}"/><text x="0" y="${y(v) + 4}">${name}</text>`;
    }
    for (let t = 1940; t <= 2020; t += w < 520 ? 40 : 20) {
      s += `<text x="${x(t)}" y="${h - 4}" text-anchor="middle">${t}</text>`;
    }
    s += `<path class="hold" d="${line(data.hold)}"/><path class="rule" d="${line(mine)}"/>`;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.style.height = h + "px";
    svg.innerHTML = s;
    svg.setAttribute("aria-label", `One dollar becomes ${money(stats[2])} with the rule and ${money(data.holds[2])} without it`);
    $("output").textContent = data.L[i] + " days";
    $(".mine").textContent = money(stats[2]);
    $(".sharpe").textContent = stats[0].toFixed(2);
    range.setAttribute("aria-valuetext", data.L[i] + " days");
    for (const b of buttons) b.setAttribute("aria-pressed", String((b.value === "past") === past));
  }

  fetch(box.dataset.src)
    .then((r) => r.json())
    .then((d) => {
      data = d;
      range.max = d.L.length - 1;
      range.value = d.L.indexOf(40);
      $(".held").textContent = money(d.holds[2]);
      $(".held-sharpe").textContent = d.holds[0].toFixed(2);
      range.addEventListener("input", draw);
      for (const b of buttons) {
        b.addEventListener("click", () => {
          past = b.value === "past";
          draw();
        });
      }
      new ResizeObserver(draw).observe(svg.parentNode);
      draw();
    });
})();
