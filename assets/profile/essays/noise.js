(() => {
  const box = document.getElementById("nz-lab");
  if (!box) return;
  const $ = (s) => box.querySelector(s);
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const svg = $("svg");
  const months = [...box.querySelectorAll(".months button")];
  const keep = new Set([0, 6, 7, 11]);
  let real;
  let now;
  let tried = 0;
  let beaten = 0;

  // One century: for each month its place in the year, its returns, and the totals per place in both halves.
  function century(d, order) {
    const half = [0, 1].map(() => ({ n: 0, s: Array(12).fill(0), q: Array(12).fill(0) }));
    const c = { half, h: [], b: [], m: [] };
    d.h.forEach((_, i) => {
      const k = order ? order[i] : i;
      const m = (d.start[1] - 1 + i) % 12;
      const side = half[i < d.cut ? 0 : 1];
      side.n += d.n[k];
      side.s[m] += d.s[k] / 1e4;
      side.q[m] += d.q[k] / 1e6;
      c.h.push(d.h[k]);
      c.b.push(d.b[k]);
      c.m.push(m);
    });
    for (const s of half) {
      s.all = [];
      for (let k = 1; k < 4095; k++) s.all.push(sharpe(s, k));
      s.hold = sharpe(s, 4095);
    }
    c.best = half[0].all.indexOf(Math.max(...half[0].all)) + 1;
    return c;
  }

  function sharpe(s, mask) {
    let a = 0;
    let b = 0;
    for (let m = 0; m < 12; m++) {
      if (mask & (1 << m)) {
        a += s.s[m];
        b += s.q[m];
      }
    }
    a /= s.n;
    return (a / Math.sqrt(b / s.n - a * a)) * Math.sqrt(252);
  }

  // Put the months of every year into a random order. The two unfinished years stay as they are.
  function mix(d) {
    const order = d.h.map((_, i) => i);
    for (let i = 6; i + 12 <= order.length; i += 12) {
      for (let j = 11; j > 0; j--) {
        const k = Math.floor(Math.random() * (j + 1));
        [order[i + j], order[i + k]] = [order[i + k], order[i + j]];
      }
    }
    return order;
  }

  const maskOf = (set) => [...set].reduce((a, m) => a + (1 << m), 0);
  const setOf = (mask) => names.map((_, m) => m).filter((m) => mask & (1 << m));
  const money = (v) => "$" + (v < 100 ? v.toFixed(2) : Math.round(v).toLocaleString("en-US"));

  function curve(held) {
    let v = 0;
    const out = [0];
    now.h.forEach((h, i) => out.push((v += (held(now.m[i]) ? h : now.b[i]) / 1e4)));
    return out;
  }

  function draw() {
    const mask = maskOf(keep);
    const mine = curve((m) => keep.has(m));
    const hold = curve(() => true);
    const w = Math.max(280, svg.clientWidth || 700);
    const h = w < 520 ? 250 : 300;
    const top = Math.max(...hold, ...mine, Math.log(30000));
    const x = (i) => 50 + (i / hold.length) * (w - 60);
    const y = (v) => h - 24 - ((v + 2) / (top + 2)) * (h - 34);
    const line = (a) => a.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join("");
    let s = `<rect class="later" x="${x(600)}" y="0" width="${x(1204) - x(600)}" height="${h - 24}"/>`;
    for (const v of [1, 100, 10000])
      s += `<path class="grid" d="M50 ${y(Math.log(v))}H${w - 10}"/><text x="0" y="${y(Math.log(v)) + 4}">$${v.toLocaleString("en-US")}</text>`;
    for (const [i, t] of [
      [0, 1926],
      [294, 1951],
      [600, 1976],
      [894, 2001],
      [1190, 2026],
    ])
      s += `<text x="${x(i)}" y="${h - 4}" text-anchor="${i > 1100 ? "end" : i ? "middle" : "start"}">${t}</text>`;
    s += `<path class="hold" d="${line(hold)}"/><path class="rule" d="${line(mine)}"/>`;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.style.height = h + "px";
    svg.innerHTML = s;
    svg.setAttribute(
      "aria-label",
      `One dollar becomes ${money(Math.exp(mine.at(-1)))} with the rule and ${money(Math.exp(hold.at(-1)))} if you always hold`
    );
    months.forEach((b, m) => b.setAttribute("aria-pressed", String(keep.has(m))));

    const trivial = mask === 0 || mask === 4095;
    now.half.forEach((side, i) => {
      const row = box.querySelectorAll("tbody tr")[i];
      const v = mask ? sharpe(side, mask) : 0;
      const rank = side.all.filter((a) => a > v).length + 1;
      row.children[1].textContent = v.toFixed(2);
      row.children[2].textContent = side.hold.toFixed(2);
      row.children[3].textContent = trivial ? "–" : rank.toLocaleString("en-US");
    });
  }

  function choose(list) {
    keep.clear();
    for (const m of list) keep.add(m);
    draw();
  }

  function say() {
    const best = setOf(now.best)
      .map((m) => names[m])
      .join(", ");
    const s = Math.max(...now.half[0].all);
    $(".note").textContent =
      now === real
        ? ""
        : `This century never happened. I put the months of every year into a random order. Its best rule is ${best}, with ${s.toFixed(2)} in the first half. Made so far: ${tried}. With a best rule above 0.66: ${beaten}.`;
  }

  fetch(box.dataset.src)
    .then((r) => r.json())
    .then((d) => {
      real = now = century(d);
      const top = Math.max(...real.half[0].all);
      months.forEach((b, m) =>
        b.addEventListener("click", () => {
          if (!keep.delete(m)) keep.add(m);
          draw();
        })
      );
      $("[value=best]").addEventListener("click", () => choose(setOf(now.best)));
      $("[value=winter]").addEventListener("click", () => choose([0, 1, 2, 3, 10, 11]));
      $("[value=mix]").addEventListener("click", () => {
        now = century(d, mix(d));
        tried++;
        if (Math.max(...now.half[0].all) >= top) beaten++;
        choose(setOf(now.best));
        say();
      });
      $("[value=real]").addEventListener("click", () => {
        now = real;
        choose(setOf(now.best));
        say();
      });
      new ResizeObserver(draw).observe(svg.parentNode);
      draw();
    });
})();
