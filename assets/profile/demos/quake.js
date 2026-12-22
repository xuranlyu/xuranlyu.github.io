// Finds the inner core of the Earth from the arrival times of the 1929 Murchison earthquake.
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

  const root = document.getElementById("quake-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const state = { radius: 0, minutes: 21, d: null, now: null, bare: null, misses: [] };
  const [EARTH, CORE, DEG] = [6371, 3479.5, 180 / Math.PI];

  // The Earth as thin shells. Inside a shell r/v is a power of r, so angle and time have closed forms.
  function shell(a, b, va, vb) {
    const [ua, ub] = [a / va, b / vb];
    return { a, b, ua, ub, k: b > 0 ? Math.log(ua / ub) / Math.log(a / b) : 1 };
  }
  function ball(top, bottom, speed, n) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const [a, b] = [top - ((top - bottom) * i) / n, top - ((top - bottom) * (i + 1)) / n];
      out.push(b > 1e-6 ? shell(a, b, speed(a), speed(b)) : shell(a, 0, speed(a), 1));
    }
    return out;
  }
  const outerSpeed = (r) => state.d.core.reduce((sum, c, i) => sum + c * (r / CORE) ** (2 * i), 0);
  const innerSpeed = (radius) => (r) => state.d.inner[0] + state.d.inner[1] * (r / radius) ** 2;

  // One ray with constant p = r sin(angle) / v, from the surface down to its lowest point or to a mirror at the last shell.
  function descend(p, shells, mirror) {
    const [r, th, t] = [[shells[0].a], [0], [0]];
    let [angle, time] = [0, 0];
    for (const s of shells) {
      if (p >= s.ua) return null;
      const turns = s.b === 0 || p >= s.ub;
      const [c1, q1] = [Math.acos(p / s.ua), Math.sqrt(s.ua * s.ua - p * p)];
      if (turns) {
        // The lowest shell holds the bend of the ray, so follow it in small steps.
        for (let j = 1; j <= 8; j++) {
          const left = c1 * (1 - j / 8);
          r.push(s.a * (p / (s.ua * Math.cos(left))) ** (1 / s.k));
          th.push(angle + (c1 - left) / s.k);
          t.push(time + (q1 - p * Math.tan(left)) / s.k);
        }
        return { r, th, t };
      }
      angle += (c1 - Math.acos(p / s.ub)) / s.k;
      time += (q1 - Math.sqrt(s.ub * s.ub - p * p)) / s.k;
      r.push(s.b);
      th.push(angle);
      t.push(time);
    }
    return mirror ? { r, th, t } : null;
  }

  // The whole ray starts 20 km down, where the earthquake was, and ends at the surface.
  function ray(p, shells, mirror) {
    const half = descend(p, shells, mirror);
    if (!half) return null;
    const top = half.r.findIndex((r) => r <= EARTH - state.d.depth);
    const n = half.r.length - 1;
    const [th0, t0] = [half.th[top], half.t[top]];
    const [r, th, t] = [half.r.slice(top), half.th.slice(top).map((x) => x - th0), half.t.slice(top).map((x) => x - t0)];
    for (let i = n - 1; i >= 0; i--) {
      r.push(half.r[i]);
      th.push(2 * half.th[n] - half.th[i] - th0);
      t.push(2 * half.t[n] - half.t[i] - t0);
    }
    const angle = th[th.length - 1] * DEG;
    return { r, th, t, distance: angle > 180 ? 360 - angle : angle, time: t[t.length - 1] };
  }

  function model(radius) {
    const { mantle } = state.d;
    const crust = [];
    for (let i = 0; i + 1 < mantle.length; i++) {
      const [[z1, v1], [z2, v2]] = [mantle[i], mantle[i + 1]];
      if (z2 > z1) crust.push(shell(EARTH - z1, EARTH - z2, v1, v2));
    }
    const graze = crust[crust.length - 1].ub;
    const outer = ball(CORE, radius, outerSpeed, 60);
    const families = [
      { name: "P", shells: crust, from: graze, to: 1080 },
      { name: "K", shells: crust.concat(outer), from: radius > 0 ? radius / outerSpeed(radius) : 0, to: graze },
    ];
    if (radius > 0) {
      families.push({ name: "i", shells: crust.concat(outer), from: 0, to: Math.min(graze, radius / outerSpeed(radius)), mirror: true });
      families.push({
        name: "I",
        shells: crust.concat(outer, ball(radius, 0, innerSpeed(radius), 30)),
        from: 0,
        to: Math.min(graze, radius / innerSpeed(radius)(radius)),
      });
    }
    const at = (f, x) => ray(f.from + (f.to - f.from) * x, f.shells, f.mirror);
    families.forEach((f) => {
      f.curve = [];
      const N = 150;
      for (let i = 0; i <= N; i++) {
        const y = at(f, 0.5 - 0.4999 * Math.cos((Math.PI * i) / N));
        if (y) f.curve.push([y.distance, y.time]);
      }
      f.at = (x) => at(f, x);
    });
    return { radius, families };
  }

  // The first wave to reach a distance, among the ones that went through the core.
  function first(m, distance) {
    let best = Infinity;
    m.families.slice(1).forEach(({ curve }) => {
      for (let i = 0; i + 1 < curve.length; i++) {
        const [[d1, t1], [d2, t2]] = [curve[i], curve[i + 1]];
        if ((d1 - distance) * (d2 - distance) > 0 || d1 === d2) continue;
        best = Math.min(best, t1 + ((t2 - t1) * (distance - d1)) / (d2 - d1));
      }
    });
    return best;
  }
  function score(m) {
    let [sum, count, lost] = [0, 0, 0];
    state.d.far.forEach(([, distance, t]) => {
      const guess = first(m, distance) + state.d.shift;
      if (!isFinite(guess)) return lost++;
      sum += Math.abs(t - guess);
      count++;
    });
    return { miss: sum / count, lost };
  }
  root.quake = { model: (r) => model(r), first, score };

  // Rays for the picture, spread evenly over the ground they reach.
  function sketch(m) {
    const want = {
      P: [18, 30, 42, 54, 66, 78, 90, 98],
      K: [146, 150, 155, 160, 165, 170, 175],
      i: [104, 112, 120],
      I: [125, 130, 135, 140, 146, 152, 158, 164, 170, 176],
    };
    const rays = [];
    m.families.forEach((f) => {
      const line = [];
      for (let i = 0; i <= 240; i++) {
        const y = f.at(0.5 - 0.4999 * Math.cos((Math.PI * i) / 240));
        if (y) line.push(y);
      }
      want[f.name].forEach((d) => {
        let best = null;
        line.forEach((y) => {
          const gap = Math.abs(y.distance - d);
          // Of two rays to the same place, take the one that is there first.
          const rank = Math.max(gap, 0.8) + y.time / 1e4;
          if (gap < 3 && (!best || rank < best.rank)) best = { rank, y };
        });
        if (best) rays.push({ name: f.name, ...best.y });
      });
    });
    return rays;
  }

  function globe() {
    const canvas = $("globe");
    canvas.dataset.h = Math.min(440, Math.max(300, canvas.clientWidth * 0.98));
    const { ctx, w, h } = setup(canvas);
    const c = colors();
    const [cx, cy, R] = [w / 2, h / 2 + 4, Math.min(w / 2 - 20, h / 2 - 26)];
    const px = (r) => (r / EARTH) * R;
    const at = (r, angle, side) => [cx + side * px(r) * Math.sin(angle), cy - px(r) * Math.cos(angle)];
    const disc = (r, fill, line) => {
      ctx.beginPath();
      ctx.arc(cx, cy, px(r), 0, 7);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = line;
      ctx.stroke();
    };
    ctx.lineWidth = 1;
    disc(EARTH, c.page, c.line);
    disc(CORE, c.dark ? "#22303a" : "#e3ebf0", c.line);
    if (state.radius > 0) {
      ctx.beginPath();
      ctx.arc(cx, cy, px(state.radius), -Math.PI / 2, Math.PI / 2);
      ctx.closePath();
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = c.clay;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = c.clay;
      ctx.stroke();
    }
    ctx.strokeStyle = c.line;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, cy - R);
    ctx.lineTo(cx, cy + R);
    ctx.stroke();
    ctx.setLineDash([]);

    const colour = { P: c.muted, K: c.accent, i: c.clay, I: c.clay };
    const limit = state.minutes * 60;
    [
      [state.bareRays, -1],
      [state.rays, 1],
    ].forEach(([rays, side]) =>
      rays.forEach((y) => {
        ctx.strokeStyle = colour[y.name];
        ctx.lineWidth = y.name === "P" ? 0.9 : 1.3;
        ctx.beginPath();
        let last = null;
        for (let i = 0; i < y.r.length && y.t[i] <= limit; i++) {
          last = at(y.r[i], y.th[i], side);
          ctx.lineTo(...last);
        }
        ctx.stroke();
        if (last && limit < y.time) {
          ctx.beginPath();
          ctx.arc(...last, 2.2, 0, 7);
          ctx.fillStyle = colour[y.name];
          ctx.fill();
        }
      })
    );

    // The shadow, and the stations on the ground.
    const band = (from, to, side) => {
      ctx.beginPath();
      const [a, b] = [from / DEG - Math.PI / 2, to / DEG - Math.PI / 2];
      if (side > 0) ctx.arc(cx, cy, R + 13, a, b);
      else ctx.arc(cx, cy, R + 13, Math.PI - b, Math.PI - a);
      ctx.stroke();
    };
    ctx.strokeStyle = c.ink;
    ctx.lineWidth = 2;
    band(99.5, 144.7, -1);
    if (state.radius === 0) band(99.5, 144.7, 1);
    const dot = (distance, side, r, fill) => {
      ctx.beginPath();
      ctx.arc(cx + side * (R + 6) * Math.sin(distance / DEG), cy - (R + 6) * Math.cos(distance / DEG), r, 0, 7);
      ctx.fillStyle = fill;
      ctx.fill();
    };
    [-1, 1].forEach((side) => {
      state.d.near.forEach(([, d]) => dot(d, side, 1.6, c.muted));
      state.d.far.forEach(([, d]) => dot(d, side, d < 144 ? 3.4 : 1.6, d < 144 ? c.clay : c.muted));
    });
    ctx.fillStyle = c.ink;
    ctx.beginPath();
    ctx.arc(cx, cy - R, 5, 0, 7);
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillText("the earthquake", cx, cy - R - 11);
    ctx.fillStyle = c.muted;
    if (w > 620) {
      ctx.textAlign = "right";
      ctx.fillText("No inner core", cx - R - 30, 24);
      ctx.fillText("shadow", cx - R * 0.87 - 26, cy + R * 0.62);
      ctx.textAlign = "left";
      ctx.fillText(state.radius ? `Inner core of ${state.radius.toLocaleString("en-US")} km` : "No inner core", cx + R + 30, 24);
      ctx.fillStyle = c.clay;
      ctx.fillText("eight stations", cx + R * 0.76 + 26, cy + R * 0.76);
    }
  }

  function times() {
    const { ctx, w, h } = setup($("times"));
    const c = colors();
    const P = { l: 46, r: 12, t: 14, b: 30 };
    const [x0, x1, y0, y1] = [118, 180, 1100, 1240];
    const X = (d) => P.l + ((d - x0) / (x1 - x0)) * (w - P.l - P.r);
    const Y = (t) => h - P.b - ((t - y0) / (y1 - y0)) * (h - P.t - P.b);
    ctx.strokeStyle = c.line;
    ctx.fillStyle = c.muted;
    ctx.textAlign = "right";
    [1110, 1140, 1170, 1200, 1230].forEach((t) => {
      ctx.beginPath();
      ctx.moveTo(P.l, Y(t));
      ctx.lineTo(w - P.r, Y(t));
      ctx.stroke();
      ctx.fillText(`${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`, P.l - 7, Y(t) + 4);
    });
    ctx.textAlign = "center";
    [120, 130, 140, 150, 160, 170].concat(w > 500 ? [180] : []).forEach((d) => ctx.fillText(d + "°", Math.min(w - 16, X(d)), h - 10));
    ctx.save();
    ctx.beginPath();
    ctx.rect(P.l, P.t, w - P.l - P.r, h - P.t - P.b);
    ctx.clip();
    state.now.families.slice(1).forEach(({ name, curve }) => {
      ctx.strokeStyle = name === "K" ? c.accent : c.clay;
      ctx.lineWidth = 2;
      ctx.beginPath();
      curve.forEach(([d, t]) => ctx.lineTo(X(d), Y(t + state.d.shift)));
      ctx.stroke();
    });
    state.d.far.forEach(([, d, t]) => {
      ctx.beginPath();
      ctx.arc(X(d), Y(t), d < 144 ? 4 : 2.6, 0, 7);
      ctx.fillStyle = d < 144 ? c.clay : c.ink;
      ctx.globalAlpha = d < 144 ? 1 : 0.6;
      ctx.fill();
      ctx.globalAlpha = 1;
    });
    ctx.restore();
    const names = { SVE: "Sverdlovsk", BAK: "Baku" };
    ctx.fillStyle = c.ink;
    ctx.textAlign = "left";
    state.d.far.forEach(([s, d, t]) => names[s] && ctx.fillText(names[s], X(d) + 4, Y(t) + 17));
  }

  function valley() {
    const { ctx, w, h } = setup($("valley"));
    const c = colors();
    const P = { l: 46, r: 12, t: 12, b: 28 };
    const X = (r) => P.l + (r / 2000) * (w - P.l - P.r);
    const Y = (s) => h - P.b - (s / 26) * (h - P.t - P.b);
    ctx.strokeStyle = c.line;
    ctx.fillStyle = c.muted;
    ctx.textAlign = "right";
    [0, 10, 20].forEach((s) => {
      ctx.beginPath();
      ctx.moveTo(P.l, Y(s));
      ctx.lineTo(w - P.r, Y(s));
      ctx.stroke();
      ctx.fillText(s + " s", P.l - 7, Y(s) + 4);
    });
    ctx.textAlign = "center";
    [0, 500, 1000, 1500]
      .concat(w > 500 ? [2000] : [])
      .forEach((r) => ctx.fillText(r.toLocaleString("en-US") + (r ? "" : " km"), Math.min(w - 22, X(r) + (r ? 0 : 12)), h - 8));
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    state.misses.forEach(([r, s]) => ctx.lineTo(X(r), Y(s)));
    ctx.stroke();
    if (!state.radius) return;
    ctx.fillStyle = c.clay;
    ctx.beginPath();
    ctx.arc(X(state.radius), Y(state.score.miss), 5, 0, 7);
    ctx.fill();
  }

  function redraw() {
    if (!state.now) return;
    globe();
    times();
    valley();
    $("radius-out").textContent = state.radius ? state.radius.toLocaleString("en-US") + " km" : "none";
    $("minutes-out").textContent = Math.floor(state.minutes) + " min";
    $("lost").textContent = state.score.lost ? `${state.score.lost} of 60` : "none";
    $("miss").textContent = state.score.miss.toFixed(1) + " seconds";
    const core = Math.min(...state.now.families.slice(1).flatMap((f) => (f.name === "i" ? [0] : f.curve.map((x) => x[0]))));
    $("reach").textContent = core > 1 ? core.toFixed(0) + "° from the earthquake" : "everywhere";
  }

  $("radius").addEventListener("input", () => {
    if (!state.d) return;
    state.radius = Math.round(Number($("radius").value) / 20) * 20;
    state.now = model(state.radius);
    state.rays = sketch(state.now);
    state.score = score(state.now);
    redraw();
  });
  $("minutes").addEventListener("input", () => {
    state.minutes = Number($("minutes").value);
    redraw();
  });

  fetch(root.dataset.base + "quake.json")
    .then((r) => r.json())
    .then((d) => {
      state.d = d;
      state.now = model(0);
      state.rays = state.bareRays = sketch(state.now);
      state.score = score(state.now);
      for (let r = 50; r <= 2000; r += 50) state.misses.push([r, score(model(r)).miss]);
      $("status").textContent = "";
      onRedraw(redraw);
      redraw();
    })
    .catch(() => ($("status").textContent = "The readings did not load."));
})();
