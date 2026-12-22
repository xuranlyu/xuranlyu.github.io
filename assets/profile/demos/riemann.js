// Walk in the complex plane and watch the same walk on a Riemann surface above it.
(function () {
  const root = document.getElementById("riemann-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const plane = $("plane");
  const canvas = $("surface");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const TAU = 2 * Math.PI;

  // ---------------------------------------------------------------- complex numbers as [re, im]
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const div = (a, b) => {
    const d = b[0] * b[0] + b[1] * b[1];
    return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
  };
  const abs = (a) => Math.hypot(a[0], a[1]);
  const polar = (r, t) => [r * Math.cos(t), r * Math.sin(t)];
  const rootOf = (a, n, k = 0) => polar(Math.pow(abs(a), 1 / n), (Math.atan2(a[1], a[0]) + TAU * k) / n);
  const nearest = (list, q) => list.reduce((best, p) => (abs(sub(p, q)) < abs(sub(best, q)) ? p : best));

  // ---------------------------------------------------------------- Jacobi's functions, parameter m = k²
  function jacobi(u, m) {
    const a = [1];
    const c = [Math.sqrt(m)];
    let b = Math.sqrt(1 - m);
    let n = 0;
    while (Math.abs(c[n]) > 1e-15 && n < 12) {
      a.push((a[n] + b) / 2);
      c.push((a[n] - b) / 2);
      b = Math.sqrt(a[n] * b);
      n++;
    }
    let phi = Math.pow(2, n) * a[n] * u;
    for (let i = n; i > 0; i--) phi = (phi + Math.asin((c[i] / a[i]) * Math.sin(phi))) / 2;
    const s = Math.sin(phi);
    return [s, Math.cos(phi), Math.sqrt(1 - m * s * s)];
  }
  function quarter(m) {
    let [a, b] = [1, Math.sqrt(1 - m)];
    for (let i = 0; i < 12; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)];
    return Math.PI / (2 * a);
  }
  // sn, cn and dn at x + iy from their values at x (parameter m) and at y (parameter 1 - m).
  function joined([s, c, d], [s1, c1, d1], m) {
    const D = Math.max(c1 * c1 + m * s * s * s1 * s1, 1e-9);
    return [
      [(s * d1) / D, (c * d * s1 * c1) / D],
      [(c * c1) / D, (-s * d * s1 * d1) / D],
      [(d * c1 * d1) / D, (-m * s * c * s1) / D],
    ];
  }

  // ---------------------------------------------------------------- the surfaces
  // Each one is described by a single complex number q that never has to choose: q gives both z and w.
  const power = (n, R) => ({
    R,
    H: 1.5 * Math.pow(R, 1 / n),
    C: 0.62 * Math.pow(R, 1 / n),
    grid: 0,
    start: [1, 0],
    q0: [1, 0],
    points: [{ z: [0, 0], name: "0" }],
    at: (q) => {
      let z = q;
      for (let i = 1; i < n; i++) z = mul(z, q);
      return { z, w: q, flat: [q[0] / Math.pow(R, 1 / n), q[1] / Math.pow(R, 1 / n), 0] };
    },
    follow: (z, q) =>
      nearest(
        Array.from({ length: n }, (_, k) => rootOf(z, n, k)),
        q
      ),
    others: (q) => Array.from({ length: n - 1 }, (_, k) => mul(q, polar(1, (TAU * (k + 1)) / n))),
    mesh: (s, t) => polar(Math.pow(R, 1 / n) * s, TAU * t),
    edge: (t) => polar(Math.pow(R, 1 / n), TAU * t),
    answers: String(n),
  });

  const LOG = { low: 0.1, R: 1.5, turns: 2.25 };
  const surfaces = {
    root: power(2, 1.5),
    cube: power(3, 1.5),
    log: {
      R: LOG.R,
      H: 1.32 * TAU * LOG.turns,
      C: 1.6,
      grid: 0,
      tall: true,
      low: LOG.low,
      start: [1, 0],
      q0: [0, 0],
      points: [{ z: [0, 0], name: "0" }],
      at: (q) => ({ z: polar(Math.exp(q[0]), q[1]), w: q, flat: [q[1] / (TAU * LOG.turns), (q[0] + 0.95) / 4, 0] }),
      follow: (z, q) => {
        const t = Math.atan2(z[1], z[0]);
        return [Math.log(abs(z)), t + TAU * Math.round((q[1] - t) / TAU)];
      },
      others: (q) => [-2, -1, 1, 2].map((k) => [q[0], q[1] + TAU * k]),
      mesh: (s, t) => [Math.log(LOG.low) + s * Math.log(LOG.R / LOG.low), TAU * 4 * (2 * t - 1)],
      edge: (t) => [Math.log(LOG.R), TAU * 4 * (2 * t - 1)],
      answers: "without end",
    },
    cubic: {
      R: 3.4,
      H: 3.1,
      C: 0.8,
      grid: 1,
      start: [0, 0],
      q0: [0, 0],
      points: [
        { z: [-2, 0], name: "A" },
        { z: [2, 0], name: "B" },
      ],
      at: (q) => ({ z: sub(mul(mul(q, q), q), [3 * q[0], 3 * q[1]]), w: q, flat: [q[0] / 2.25, q[1] / 2.25, 0] }),
      roots: (z) => {
        const r = rootOf(sub(mul(z, z), [4, 0]), 2);
        let u = [(z[0] + r[0]) / 2, (z[1] + r[1]) / 2];
        u = rootOf(u, 3);
        return [0, 1, 2].map((k) => {
          const v = mul(u, polar(1, (TAU * k) / 3));
          return add(v, div([1, 0], v));
        });
      },
      follow: (z, q) => nearest(surfaces.cubic.roots(z), q),
      others: (q) => {
        const all = surfaces.cubic.roots(surfaces.cubic.at(q).z);
        const mine = nearest(all, q);
        return all.filter((p) => p !== mine);
      },
      reach: (t) => {
        let [a, b] = [1.001, 3];
        if (abs(surfaces.cubic.at(polar(a, t)).z) > 3.4) a = 0.2;
        for (let i = 0; i < 40; i++) {
          const c = (a + b) / 2;
          if (abs(surfaces.cubic.at(polar(c, t)).z) > 3.4) b = c;
          else a = c;
        }
        return a;
      },
      mesh: (s, t) => polar(s * (surfaces.cubic.rim[Math.round(t * 720)] ??= surfaces.cubic.reach(TAU * t)), TAU * t),
      rim: [],
      edge: (t) => polar(surfaces.cubic.reach(TAU * t), TAU * t),
      answers: "3",
    },
    pendulum: { R: 1.9, H: 3.6, C: 1.3, grid: 1, answers: "2", open: true },
  };

  // w² = (1 - z²)(z - a). The height z of a pendulum and the speed of that height, for one amplitude.
  const WIRE = Math.sqrt(67 / 9.809);
  function setAmplitude(degrees) {
    const S = surfaces.pendulum;
    const a = Math.cos((degrees * Math.PI) / 180);
    const m = (1 - a) / 2;
    const [K, L] = [quarter(m), quarter(1 - m)];
    const value = (jx, jy) => {
      const [s, c, d] = joined(jx, jy, m);
      const z = mul(s, s);
      const w = mul(mul(s, c), d);
      return { z: [1 - 2 * m * z[0], -2 * m * z[1]], w: [-2 * Math.SQRT2 * m * w[0], -2 * Math.SQRT2 * m * w[1]] };
    };
    let tilt = 0;
    const ring = (q) => {
      const [A, B] = [(Math.PI * q[0]) / K, (Math.PI * q[1]) / L + tilt];
      const r = 0.64 + 0.31 * Math.cos(B);
      return [-r * Math.sin(A), r * Math.cos(A), 0.31 * Math.sin(B)];
    };
    const lift = 0.62;
    // A loop around two of the points that passes through the start and stays clear of the third.
    const oval = (centre, half, gap) => {
      const wide = half + Math.min(0.36, 0.5 * gap);
      return [centre, wide, lift / Math.sqrt(1 - (half / wide) ** 2)];
    };
    Object.assign(S, {
      a,
      m,
      K,
      L,
      degrees,
      value,
      ring,
      start: [a, lift],
      points: [
        { z: [-1, 0], name: "top" },
        { z: [a, 0], name: "turn", over: true },
        { z: [1, 0], name: "bottom" },
      ],
      right: oval((1 + a) / 2, (1 - a) / 2, 1 + a),
      left: oval((a - 1) / 2, (1 + a) / 2, 1 - a),
      one: [a, Math.min(lift, 0.5 * (1 - a), 0.5 * (1 + a)), lift],
      keep: 0.2 * Math.min(1 - a, 1 + a, 0.38),
      at: (q) => ({ ...value(jacobi(q[0], m), jacobi(q[1], 1 - m)), flat: ring(q) }),
      others: (q) => [[-q[0], -q[1]]],
      follow: (z, q) => {
        let p = q;
        for (let i = 0; i < 5; i++) {
          const now = S.at(p);
          const step = div(sub(z, now.z), [Math.SQRT2 * now.w[0], Math.SQRT2 * now.w[1]]);
          p = add(p, step);
          if (abs(step) < 1e-12) break;
        }
        return p;
      },
      edge: (t) => {
        let [near, far] = [0.02, 1.4];
        const place = (r) => add([0, L], polar(r, TAU * t));
        for (let i = 0; i < 40; i++) {
          const c = (near + far) / 2;
          if (abs(S.at(place(c)).z) > S.R) near = c;
          else far = c;
        }
        return place(far);
      },
    });
    S.H = 1.36 * Math.max(...Array.from({ length: 97 }, (_, i) => Math.abs(S.at(S.edge(i / 96)).w[0])));
    // The start lies straight above the turning point. Walk there from a place where q is known.
    let q = [K, 0.05 * L];
    const from = S.at(q).z;
    for (let i = 1; i <= 200; i++)
      q = S.follow([from[0] + ((a - from[0]) * i) / 200, from[1] + ((Math.sign(from[1]) * lift - from[1]) * i) / 200], q);
    S.q0 = S.at(q).z[1] > 0 ? q : [q[0], -q[1]];
    // Turn the ring about its own core until the start lies on top.
    tilt = 1.25 - (Math.PI * S.q0[1]) / L;
  }
  setAmplitude(Number($("angle").value));

  // ---------------------------------------------------------------- walks
  const ellipse =
    ([cx, , ,], wide, high, from, way) =>
    (t) => [cx + wide * Math.cos(from + way * TAU * t), high * Math.sin(from + way * TAU * t)];
  const round = (t) => polar(1, TAU * t);
  const aroundB = (way) => ellipse([1.45], 1.45, 1.05, Math.PI, way);
  const aroundA = (way) => ellipse([-1.45], 1.45, 1.05, 0, way);
  const oval = (key, way) => {
    const [c, wide, high] = surfaces.pendulum[key];
    return ellipse([c], wide, high, Math.atan2(surfaces.pendulum.start[1] / high, (surfaces.pendulum.a - c) / wide), way);
  };
  const walks = {
    root: { once: ["Once around", () => [round]], twice: ["Twice around", () => [round, round]] },
    cube: { once: ["Once around", () => [round]], thrice: ["Three times around", () => [round, round, round]] },
    log: { once: ["Once around", () => [round]], back: ["Once the other way", () => [(t) => round(-t)]] },
    cubic: {
      ab: ["Around A, then B", () => [aroundA(1), aroundB(1)]],
      ba: ["Around B, then A", () => [aroundB(1), aroundA(1)]],
      four: ["A, B, A back, B back", () => [aroundA(1), aroundB(1), aroundA(-1), aroundB(-1)]],
    },
    pendulum: {
      swing: ["Let it swing", null],
      right: ["Around turn and bottom", () => [oval("right", 1)]],
      left: ["Around top and turn", () => [oval("left", -1)]],
      one: ["Around one of them", () => [oval("one", 1)]],
    },
  };

  const state = {
    key: "root",
    q: [1, 0],
    z: [1, 0],
    trail: [],
    wind: [],
    fold: 0,
    yaw: -0.62,
    pitch: 0.42,
    swing: false,
    busy: 0,
    frame: 0,
    walked: false,
  };
  const S = () => surfaces[state.key];

  // Go in a straight line to a new z, in steps so small that the nearest answer is always the right one.
  function go(target) {
    const s = S();
    const from = state.z;
    const far = Math.max(1, Math.ceil(abs(sub(target, from)) / ((s.open ? 0.005 : 0.012) * s.R)));
    for (let i = 1; i <= far; i++) {
      let z = [from[0] + ((target[0] - from[0]) * i) / far, from[1] + ((target[1] - from[1]) * i) / far];
      s.points.forEach((p) => {
        const d = sub(z, p.z);
        const keep = s.keep || 0.04 * s.R;
        if (abs(d) < keep) z = add(p.z, polar(keep, abs(d) > 1e-9 ? Math.atan2(d[1], d[0]) : Math.atan2(state.z[1] - p.z[1], state.z[0] - p.z[0])));
      });
      if (abs(z) > 0.985 * s.R) z = polar(0.985 * s.R, Math.atan2(z[1], z[0]));
      if (s.low && abs(z) < 1.05 * s.low) z = polar(1.05 * s.low, Math.atan2(z[1], z[0]));
      s.points.forEach((p, k) => {
        const [d, e] = [sub(state.z, p.z), sub(z, p.z)];
        const turn = div(e, d);
        state.wind[k] += Math.atan2(turn[1], turn[0]);
      });
      state.q = s.follow(z, state.q);
      state.z = z;
      state.trail.push(state.q);
    }
    if (state.trail.length > 2400) state.trail.splice(0, state.trail.length - 2400);
    state.walked = true;
  }

  function home() {
    const s = S();
    state.z = s.start.slice();
    state.q = s.q0.slice();
    state.trail = [state.q];
    state.wind = s.points.map(() => 0);
    state.walked = false;
    state.swing = false;
  }

  function stop() {
    cancelAnimationFrame(state.busy);
    state.busy = 0;
    state.swing = false;
    root.querySelectorAll("[data-walk]").forEach((b) => press(b, false));
  }
  const press = (b, on) => {
    b.classList.toggle("is-on", on);
    b.setAttribute("aria-pressed", String(on));
  };

  function walk(name) {
    stop();
    const parts = walks[state.key][name][1];
    press(root.querySelector(`[data-walk="${name}"]`), true);
    if (!parts) return swing();
    // Stay on the sheet if the last walk ended at the start, so that a second walk goes on from there.
    const atStart = abs(sub(state.z, S().start)) < 1e-6 && (state.key === "root" || state.key === "cube" || state.key === "log");
    if (atStart) {
      state.trail = [state.q];
      state.wind = S().points.map(() => 0);
    } else home();
    const before = state.q;
    const path = parts();
    const finish = () => {
      go(S().start);
      state.z = S().start.slice();
      state.q = S().follow(state.z, state.q);
      press(root.querySelector(`[data-walk="${name}"]`), false);
      draw();
      say(before);
    };
    if (calm.matches) {
      path.forEach((p) => {
        for (let i = 1; i <= 240; i++) go(p(i / 240));
      });
      return finish();
    }
    const began = performance.now();
    const each = 3200;
    let done = 0;
    const step = (now) => {
      const t = Math.min(path.length, Math.max(0, now - began) / each);
      while (done < t - 1e-9) {
        const next = Math.min(t, done + 0.01);
        const part = Math.min(path.length - 1, Math.floor(next - 1e-9));
        go(path[part](ease(next - part)));
        done = next;
      }
      if (t >= path.length) {
        state.busy = 0;
        return finish();
      }
      draw();
      state.busy = requestAnimationFrame(step);
    };
    say();
    state.busy = requestAnimationFrame(step);
  }
  const ease = (t) => t * t * (3 - 2 * t) * 0.55 + t * 0.45;

  // The real swing. Time is q itself, so nothing has to be followed.
  function swing() {
    home();
    state.swing = true;
    let before = 0;
    let time = 0;
    const put = () => {
      const s = S();
      state.q = [s.K + time, 0];
      state.z = s.at(state.q).z;
      const n = 160;
      const far = Math.min(time, 2 * s.K);
      state.trail = Array.from({ length: n }, (_, i) => [s.K + time - far + (far * i) / (n - 1), 0]);
    };
    if (calm.matches) {
      time = 2.6 * S().K;
      put();
      draw();
      return say();
    }
    const step = (now) => {
      if (before) time += Math.min(0.05, (now - before) / 1000) * 1.35;
      before = now;
      if (visible) {
        put();
        draw();
      }
      state.busy = requestAnimationFrame(step);
    };
    say();
    state.busy = requestAnimationFrame(step);
  }

  // ---------------------------------------------------------------- words and numbers
  const minus = (text) => text.replace(/-/g, "−");
  function number([x, y], digits = 2) {
    const tidy = (v) => (Math.abs(v) < 0.5 * Math.pow(10, -digits) ? 0 : v);
    [x, y] = [tidy(x), tidy(y)];
    if (y === 0) return minus(x.toFixed(digits));
    if (x === 0) return minus(`${y.toFixed(digits)} i`);
    return minus(`${x.toFixed(digits)} ${y < 0 ? "-" : "+"} ${Math.abs(y).toFixed(digits)} i`);
  }
  const seconds = (v) => minus(Math.abs(v) < 0.005 ? "0" : Math.abs(v).toFixed(1));

  function say(before) {
    const s = S();
    let text = "";
    if (state.swing)
      text = `The real motion, with Foucault’s 67 metres. From the turning point down and up to the next one takes ${seconds(2 * s.K * WIRE)} seconds.`;
    else if (!before)
      text =
        state.busy || state.walked
          ? ""
          : s.open
            ? "Drag the dot in the plane, or press one of the walks."
            : "Drag the dot around the marked point, or press a walk.";
    else {
      const [a, b] = [s.at(before).w, s.at(state.q).w];
      const same = abs(sub(a, b)) < 1e-3;
      const turns = Math.round((b[1] - a[1]) / TAU);
      text = same ? "Back at the start, and on the same answer. " : `Back at the start, but w was ${number(a)} and now it is ${number(b)}.`;
      if (state.key === "log")
        text = `Back at the start, but w was ${number(a)} and now it is ${number(b)}. The difference is ${turns === 1 ? "" : turns === -1 ? "−" : minus(`${turns} times `)}2πi.`;
      if (s.open && same) {
        const time = sub(state.q, before);
        const [x, y] = [time[0] * WIRE, time[1] * WIRE];
        if (Math.abs(x) > 0.01 && Math.abs(y) < 0.01)
          text += `The walk took ${seconds(x)} seconds, exactly as long as the ball needs for one swing across.`;
        else if (Math.abs(y) > 0.01 && Math.abs(x) < 0.01)
          text += `The walk took ${seconds(y)} seconds times i. So long would one swing across take if gravity pulled upwards.`;
      }
    }
    $("say").textContent = text;
  }

  function numbers() {
    const s = S();
    const w = s.at(state.q).w;
    $("z").textContent = number(state.z);
    $("w").textContent = number(w);
    $("answers").textContent = s.answers;
    const time = sub(state.q, s.q0);
    $("extra-name").textContent = s.open ? "time used, in seconds" : "times around";
    $("extra").textContent = s.open
      ? state.swing
        ? minus(((state.q[0] - s.K) * WIRE).toFixed(1))
        : number([time[0] * WIRE, time[1] * WIRE], 1)
      : s.points.map((p, k) => `${s.points.length > 1 ? p.name + ": " : ""}${minus((state.wind[k] / TAU).toFixed(2))}`).join(", ");
  }

  // ---------------------------------------------------------------- the plane
  function colors() {
    const cs = getComputedStyle(document.documentElement);
    const get = (name) => cs.getPropertyValue(name).trim();
    return {
      ink: get("--ink"),
      text: get("--text"),
      muted: get("--muted"),
      line: get("--line"),
      accent: get("--accent"),
      clay: get("--clay"),
      panel: get("--panel"),
      page: get("--page"),
    };
  }
  let paint = colors();

  function fit(element) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const [w, h] = [element.clientWidth, element.clientHeight];
    const [W, H] = [Math.round(w * dpr), Math.round(h * dpr)];
    if (element.width !== W || element.height !== H) [element.width, element.height] = [W, H];
    return [w, h, dpr];
  }
  let view = { x: 0, y: 0, s: 1 };

  function drawPlane() {
    const [w, h, dpr] = fit(plane);
    const s = S();
    const ctx = plane.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    view = { x: w / 2, y: h / 2, s: (Math.min(w, h) / 2 - 8) / s.R };
    const at = (z) => [view.x + z[0] * view.s, view.y - z[1] * view.s];
    ctx.lineWidth = 1;
    ctx.strokeStyle = paint.line;
    ctx.save();
    ctx.beginPath();
    ctx.arc(view.x, view.y, s.R * view.s, 0, TAU);
    ctx.stroke();
    ctx.clip();
    ctx.beginPath();
    if (s.grid) {
      const gap = s.R > 3 ? 1 : 0.5;
      for (let v = -Math.floor(s.R / gap) * gap; v <= s.R; v += gap) {
        ctx.moveTo(...at([v, -s.R]));
        ctx.lineTo(...at([v, s.R]));
        ctx.moveTo(...at([-s.R, v]));
        ctx.lineTo(...at([s.R, v]));
      }
    } else {
      for (let r = 0.5; r < s.R; r += 0.5) {
        ctx.moveTo(view.x + r * view.s, view.y);
        ctx.arc(view.x, view.y, r * view.s, 0, TAU);
      }
      for (let k = 0; k < 6; k++) {
        ctx.moveTo(...at(polar(s.R, (k * Math.PI) / 6)));
        ctx.lineTo(...at(polar(-s.R, (k * Math.PI) / 6)));
      }
    }
    ctx.stroke();
    ctx.restore();

    ctx.font = `13px ${getComputedStyle(document.body).fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    // The way walked.
    ctx.lineJoin = ctx.lineCap = "round";
    ctx.strokeStyle = paint.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    const skip = Math.max(1, Math.floor(state.trail.length / 900));
    state.trail.forEach((q, i) => {
      if (i % skip && i !== state.trail.length - 1) return;
      const p = at(s.at(q).z);
      if (i) ctx.lineTo(...p);
      else ctx.moveTo(...p);
    });
    ctx.stroke();
    // The points that matter.
    s.points.forEach((p) => {
      const [x, y] = at(p.z);
      ctx.fillStyle = paint.clay;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, TAU);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = paint.panel;
      const under = p.over ? -26 : 10;
      ctx.strokeText(p.name, x, y + under);
      ctx.fillText(p.name, x, y + under);
    });
    if (!state.swing) {
      ctx.strokeStyle = paint.ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(...at(s.start), 11, 0, TAU);
      ctx.stroke();
    }
    ctx.fillStyle = paint.ink;
    ctx.strokeStyle = paint.panel;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(...at(state.z), 7, 0, TAU);
    ctx.fill();
    ctx.stroke();
    if (s.open) drawBall(ctx, w, h);
  }

  // The pendulum itself, small, in the corner of the plane.
  function drawBall(ctx, w, h) {
    const s = S();
    const len = Math.min(38, w / 10);
    const [x, y] = [len + 12, h - len - 14];
    const real = Math.abs(state.z[1]) < 1e-6;
    const angle = state.swing ? 2 * Math.asin(Math.sqrt(s.m) * jacobi(state.q[0], s.m)[0]) : Math.acos(Math.max(-1, Math.min(1, state.z[0])));
    const reach = (s.degrees * Math.PI) / 180;
    ctx.lineWidth = 1;
    ctx.strokeStyle = paint.muted;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.arc(x, y, len, Math.PI / 2 - reach, Math.PI / 2 + reach);
    ctx.stroke();
    ctx.setLineDash([]);
    if (!real) return;
    const [bx, by] = [x + len * Math.sin(angle), y + len * Math.cos(angle)];
    ctx.strokeStyle = paint.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(bx, by);
    ctx.stroke();
    ctx.fillStyle = paint.ink;
    ctx.beginPath();
    ctx.arc(bx, by, 6, 0, TAU);
    ctx.fill();
  }

  // ---------------------------------------------------------------- the surface
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true });
  const VERTEX = `#version 300 es
    in vec4 zw; in vec3 easy; in float far;
    uniform float R, H, fold, tall, centre, shift; uniform vec4 cam; uniform vec2 size;
    out vec2 vz; out float vc; out float vs; out float vf; out vec3 vp;
    void main() {
      float high = tall > 0.5 ? zw.w - centre : zw.z;
      vec3 b = easy; b.x -= tall > 0.5 ? shift : 0.0;
      vec3 p = mix(vec3(zw.xy / R, high / H), b, fold);
      float x = p.x * cam.x + p.y * cam.y, d = -p.x * cam.y + p.y * cam.x;
      vp = vec3(x, p.z * cam.z + d * cam.w, p.z * cam.w - d * cam.z);
      vz = zw.xy; vc = tall > 0.5 ? zw.z : zw.w; vs = zw.w - centre; vf = far;
      gl_Position = vec4(vp.xy * size, -vp.z * 0.3, 1.0);
    }`;
  const FRAGMENT = `#version 300 es
    precision highp float;
    in vec2 vz; in float vc; in float vs; in float vf; in vec3 vp;
    uniform float C, cut, gap, grid, tall, reach, R; uniform vec3 up, down, zero; uniform float dim;
    out vec4 colour;
    float line(float v) { float w = max(fwidth(v), 1e-5); return 1.0 - smoothstep(0.55, 1.45, abs(fract(v - 0.5) - 0.5) / w); }
    void main() {
      float r = length(vz);
      if (vf > cut) discard;
      if (tall > 0.5 && abs(vs) > reach) discard;
      float t = vc / sqrt(vc * vc + C * C) * 1.15;
      vec3 c = mix(zero, t > 0.0 ? up : down, min(abs(t), 1.0));
      vec3 n = normalize(cross(dFdx(vp), dFdy(vp)));
      if (n.z < 0.0) n = -n;
      float light = 0.60 + 0.42 * max(dot(n, normalize(vec3(-0.5, 0.75, 0.62))), 0.0) + 0.10 * n.z;
      float g;
      if (grid > 0.5) g = max(line(vz.x / gap), line(vz.y / gap));
      else { float a = atan(vz.y, vz.x) * 6.0 / 3.14159265; g = max(line(r / gap), r > 0.04 && abs(abs(a) - 6.0) > 0.4 ? line(a) : 0.0); }
      if (vf > R / (1.0 + R)) g = 0.0;
      c = mix(c * light, vec3(0.06, 0.10, 0.16), 0.20 * g);
      colour = vec4(c * dim, 1.0);
    }`;
  const VERTEX2 = `#version 300 es
    in vec3 place; in vec2 side; out vec2 v; void main() { v = side; gl_Position = vec4(place, 1.0); }`;
  const FRAGMENT2 = `#version 300 es
    precision highp float; in vec2 v; uniform vec4 ink; uniform float ball; out vec4 colour;
    void main() {
      float a = ink.a;
      if (ball > 0.5) { float r = length(v); a *= 1.0 - smoothstep(1.0 - fwidth(r) * 1.5, 1.0, r); }
      if (a < 0.01) discard;
      colour = vec4(ink.rgb * a, a);
    }`;
  let sheet = null;
  let brush = null;

  function program(vertex, fragment, names) {
    const p = gl.createProgram();
    [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ].forEach(([type, text]) => {
      const part = gl.createShader(type);
      gl.shaderSource(part, text);
      gl.compileShader(part);
      if (!gl.getShaderParameter(part, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(part));
      gl.attachShader(p, part);
    });
    gl.linkProgram(p);
    const u = {};
    names.forEach((n) => (u[n] = gl.getUniformLocation(p, n)));
    return { p, u, at: (n) => gl.getAttribLocation(p, n) };
  }

  const [ACROSS, ALONG] = [150, 360];
  if (gl) {
    sheet = program(VERTEX, FRAGMENT, [
      "R",
      "H",
      "fold",
      "tall",
      "centre",
      "shift",
      "cam",
      "size",
      "C",
      "cut",
      "gap",
      "grid",
      "reach",
      "up",
      "down",
      "zero",
      "dim",
    ]);
    brush = program(VERTEX2, FRAGMENT2, ["ink", "ball"]);
    sheet.vao = gl.createVertexArray();
    sheet.points = gl.createBuffer();
    sheet.faces = gl.createBuffer();
    gl.bindVertexArray(sheet.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, sheet.points);
    gl.enableVertexAttribArray(sheet.at("zw"));
    gl.vertexAttribPointer(sheet.at("zw"), 4, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(sheet.at("easy"));
    gl.vertexAttribPointer(sheet.at("easy"), 3, gl.FLOAT, false, 32, 16);
    gl.enableVertexAttribArray(sheet.at("far"));
    gl.vertexAttribPointer(sheet.at("far"), 1, gl.FLOAT, false, 32, 28);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, sheet.faces);
    const faces = new Uint32Array(6 * ACROSS * ALONG);
    let n = 0;
    for (let i = 0; i < ACROSS; i++)
      for (let j = 0; j < ALONG; j++) {
        const a = i * (ALONG + 1) + j;
        const b = a + ALONG + 1;
        faces.set([a, b, a + 1, a + 1, b, b + 1], n);
        n += 6;
      }
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, faces, gl.STATIC_DRAW);
    sheet.count = n;
    brush.vao = gl.createVertexArray();
    brush.points = gl.createBuffer();
    gl.bindVertexArray(brush.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, brush.points);
    gl.enableVertexAttribArray(brush.at("place"));
    gl.vertexAttribPointer(brush.at("place"), 3, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(brush.at("side"));
    gl.vertexAttribPointer(brush.at("side"), 2, gl.FLOAT, false, 20, 12);
    gl.bindVertexArray(null);
  }

  let rim = [];
  function build() {
    const s = S();
    rim = Array.from({ length: 481 }, (_, i) => s.edge(i / 480));
    if (!gl) return;
    const data = new Float32Array(8 * (ACROSS + 1) * (ALONG + 1));
    let n = 0;
    const put = (o) => {
      // What lies outside the picture is kept close to its edge, so that it can close the hole at infinity.
      const r = abs(o.z);
      const k = r > s.R ? (s.R / r) * (1 + 0.1 * (1 - s.R / r)) : 1;
      const j = r > s.R ? Math.pow(s.R / r, 1.5) : 1;
      data.set([o.z[0] * k, o.z[1] * k, o.w[0] * j, o.w[1] * j, ...o.flat, r / (1 + r)], n);
      n += 8;
    };
    if (s.open) {
      const us = Array.from({ length: ACROSS + 1 }, (_, i) => (2 * s.K * i) / ACROSS);
      const vs = Array.from({ length: ALONG + 1 }, (_, j) => 0.99999 * s.L * ((2 * j) / ALONG - 1));
      const ju = us.map((u) => jacobi(u, s.m));
      const jv = vs.map((v) => jacobi(v, 1 - s.m));
      us.forEach((u, i) => vs.forEach((v, j) => put({ ...s.value(ju[i], jv[j]), flat: s.ring([u, v]) })));
    } else for (let i = 0; i <= ACROSS; i++) for (let j = 0; j <= ALONG; j++) put(s.at(s.mesh(i / ACROSS, j / ALONG)));
    gl.bindBuffer(gl.ARRAY_BUFFER, sheet.points);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
  }

  let frame = null;
  function camera() {
    const [w, h, dpr] = fit(canvas);
    const m = state.fold * state.fold * (3 - 2 * state.fold);
    const pitch = Math.min(1.5, state.pitch + 0.42 * m);
    const s = S();
    const scale = 0.86 * Math.min(1, w / h);
    const centre = s.tall ? state.q[1] : 0;
    return {
      w,
      h,
      dpr,
      m,
      centre,
      shift: centre / (TAU * LOG.turns),
      cam: [Math.cos(state.yaw), Math.sin(state.yaw), Math.cos(pitch), Math.sin(pitch)],
      size: [(scale * h) / w, scale],
      cut: s.open ? 1.004 * (s.R / (1 + s.R)) + (1.01 - s.R / (1 + s.R)) * Math.pow(Math.max(0, (m - 0.4) / 0.6), 1.5) : 2,
    };
  }

  // Where a point of the surface lands on the screen.
  function project(o) {
    const s = S();
    const f = frame;
    const high = s.tall ? o.w[1] - f.centre : o.w[0];
    const mix = (a, b) => a + (b - a) * f.m;
    const x0 = mix(o.z[0] / s.R, o.flat[0] - (s.tall ? f.shift : 0));
    const y0 = mix(o.z[1] / s.R, o.flat[1]);
    const h0 = mix(high / s.H, o.flat[2]);
    const [cy, sy, cp, sp] = f.cam;
    const d = -x0 * sy + y0 * cy;
    return [(x0 * cy + y0 * sy) * f.size[0], (h0 * cp + d * sp) * f.size[1], -(h0 * sp - d * cp) * 0.3];
  }

  function stroke(points, width, ink, hidden, bias = 0.006) {
    if (points.length < 2) return;
    const f = frame;
    const out = [];
    const [ax, ay] = [width / f.w, width / f.h];
    let last = null;
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const a = points[Math.max(0, i - 1)];
      const b = points[Math.min(points.length - 1, i + 1)];
      const [dx, dy] = [(b[0] - a[0]) * f.w, (b[1] - a[1]) * f.h];
      const len = Math.hypot(dx, dy);
      const n = len > 1e-9 ? [-dy / len, dx / len] : last || [0, 1];
      last = n;
      out.push(p[0] + n[0] * ax, p[1] + n[1] * ay, p[2] - bias, 0, 0, p[0] - n[0] * ax, p[1] - n[1] * ay, p[2] - bias, 0, 0);
    }
    pour(out, gl.TRIANGLE_STRIP, ink, hidden, 0);
  }
  function dot(p, size, ink, hidden, bias = 0.02) {
    const [ax, ay] = [size / frame.w, size / frame.h];
    const out = [];
    [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ].forEach(([x, y]) => out.push(p[0] + x * ax, p[1] + y * ay, p[2] - bias, x, y));
    pour(out, gl.TRIANGLE_STRIP, ink, hidden, 1);
  }
  function pour(list, kind, ink, hidden, ball) {
    gl.useProgram(brush.p);
    gl.bindVertexArray(brush.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, brush.points);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(list), gl.STREAM_DRAW);
    gl.uniform1f(brush.u.ball, ball);
    gl.depthMask(false);
    if (hidden) {
      gl.depthFunc(gl.GREATER);
      gl.uniform4f(brush.u.ink, ...ink.slice(0, 3), hidden);
      gl.drawArrays(kind, 0, list.length / 5);
    }
    gl.depthFunc(gl.LEQUAL);
    gl.uniform4f(brush.u.ink, ...ink);
    gl.drawArrays(kind, 0, list.length / 5);
    gl.depthMask(true);
  }

  function drawSurface() {
    if (!gl) return;
    const s = S();
    frame = camera();
    const f = frame;
    const dark = document.documentElement.dataset.theme === "dark";
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.BLEND);
    gl.useProgram(sheet.p);
    const u = sheet.u;
    const set = {
      R: s.R,
      H: s.H,
      fold: f.m,
      tall: s.tall ? 1 : 0,
      centre: f.centre,
      shift: f.shift,
      C: s.C,
      cut: f.cut,
      gap: s.R > 3 ? 1 : 0.5,
      grid: s.grid,
      reach: TAU * LOG.turns,
      dim: dark ? 0.94 : 1,
    };
    Object.entries(set).forEach(([k, v]) => gl.uniform1f(u[k], v));
    gl.uniform4f(u.cam, ...f.cam);
    gl.uniform2f(u.size, ...f.size);
    gl.uniform3f(u.up, 0.25, 0.47, 0.72);
    gl.uniform3f(u.down, 0.82, 0.45, 0.29);
    gl.uniform3f(u.zero, 0.97, 0.95, 0.9);
    gl.bindVertexArray(sheet.vao);
    gl.drawElements(gl.TRIANGLES, sheet.count, gl.UNSIGNED_INT, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const INK = [0.09, 0.15, 0.23];
    const PAPER = [0.99, 0.99, 0.97];
    // The edge, where the picture stops and the surface goes on.
    let edge = rim;
    if (s.tall)
      edge = rim.map((q) => [q[0], q[1] + state.q[1] - ((state.q[1] / TAU) % 1) * TAU]).filter((q) => Math.abs(q[1] - f.centre) < TAU * LOG.turns);
    if (!(s.open && f.m > 0.05))
      stroke(
        edge.map((q) => project(s.at(q))),
        3,
        [...(dark ? [0.62, 0.6, 0.57] : INK), dark ? 1 : 0.75],
        0,
        0.005
      );
    if (state.bare) return;
    const skip = Math.max(1, Math.floor(state.trail.length / 700));
    let kept = state.trail.filter((_, i) => i % skip === 0 || i === state.trail.length - 1);
    if (s.tall) kept = kept.filter((q) => Math.abs(q[1] - f.centre) < TAU * LOG.turns);
    const way = kept.map((q) => project(s.at(q)));
    const hidden = dark ? [0.95, 0.93, 0.9] : INK;
    stroke(way, 9, [...PAPER, 0.9], 0, 0.014);
    stroke(way, 5, [...INK, 1], 0, 0.02);
    // The part of the way that lies behind a sheet, faintly.
    gl.depthFunc(gl.GREATER);
    veil(way, 3, [...hidden, 0.3]);
    // All the answers over this z, one above the other.
    const here = s.at(state.q);
    const others = s.others(state.q).map((q) => s.at(q));
    if (f.m < 0.02) {
      const span = [here, ...others].map((o) => (s.tall ? o.w[1] - f.centre : o.w[0]));
      const make = (h) => project({ z: state.z, w: s.tall ? [0, h + f.centre] : [h, 0], flat: [0, 0, 0] });
      const limit = s.tall ? TAU * LOG.turns : Infinity;
      const [lo, hi] = [Math.max(-limit, Math.min(...span)), Math.min(limit, Math.max(...span))];
      stroke([make(lo), make(hi)], 1.6, [...INK, 0.8], 0.35, 0.004);
    }
    others.forEach((o) => {
      if (s.tall && Math.abs(o.w[1] - f.centre) > TAU * LOG.turns) return;
      const p = project(o);
      dot(p, 14, [...INK, 1], 0.3, 0.022);
      dot(p, 10, [...PAPER, 1], 0.25, 0.024);
    });
    const p = project(here);
    dot(p, 21, [...PAPER, 1], 0.25, 0.028);
    dot(p, 16, [0.67, 0.34, 0.2, 1], 0.55, 0.03);
    gl.bindVertexArray(null);
  }
  function veil(points, width, ink) {
    if (points.length < 2) return;
    const keep = gl.depthFunc;
    const f = frame;
    const out = [];
    let last = [0, 1];
    points.forEach((p, i) => {
      const a = points[Math.max(0, i - 1)];
      const b = points[Math.min(points.length - 1, i + 1)];
      const [dx, dy] = [(b[0] - a[0]) * f.w, (b[1] - a[1]) * f.h];
      const len = Math.hypot(dx, dy);
      if (len > 1e-9) last = [-dy / len, dx / len];
      out.push(
        p[0] + (last[0] * width) / f.w,
        p[1] + (last[1] * width) / f.h,
        p[2] - 0.01,
        0,
        0,
        p[0] - (last[0] * width) / f.w,
        p[1] - (last[1] * width) / f.h,
        p[2] - 0.01,
        0,
        0
      );
    });
    gl.useProgram(brush.p);
    gl.bindVertexArray(brush.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, brush.points);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(out), gl.STREAM_DRAW);
    gl.uniform1f(brush.u.ball, 0);
    gl.uniform4f(brush.u.ink, ...ink);
    gl.depthMask(false);
    keep.call(gl, gl.GREATER);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, out.length / 5);
    keep.call(gl, gl.LEQUAL);
    gl.depthMask(true);
  }

  function draw() {
    drawPlane();
    drawSurface();
    numbers();
  }

  // ---------------------------------------------------------------- controls
  const words = {
    root: [
      "w² = z",
      "Two answers for every z. The height of the surface is the real part of w, and the colour is the imaginary part. Where the sheets seem to cut through each other the colours differ, so they do not meet there.",
    ],
    cube: ["w³ = z", "Three answers for every z. The height is the real part of w, and the colour is the imaginary part."],
    log: [
      "eʷ = z",
      "Endlessly many answers for every z. The height is the imaginary part of w, and you see only a piece of the staircase. It goes on in both directions.",
    ],
    cubic: [
      "w³ − 3w = z",
      "Three answers for every z, and two points to walk around. The height is the real part of w, and the colour is the imaginary part.",
    ],
    pendulum: [
      "w² = (1 − z²)(z − a)",
      "The number z says how low the ball hangs, from −1 at the top to 1 at the bottom. The number w says how fast z is changing. A real pendulum stays on the line between “turn” and “bottom”.",
    ],
  };
  function choose(key) {
    stop();
    state.key = key;
    root.querySelectorAll("[data-surface]").forEach((b) => press(b, b.dataset.surface === key));
    const list = $("walks");
    list.replaceChildren(
      ...Object.entries(walks[key]).map(([name, [label]]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.walk = name;
        b.textContent = label;
        b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", () => (name === "swing" && state.swing ? (stop(), home(), draw(), say()) : walk(name)));
        return b;
      })
    );
    $("angle-row").hidden = key !== "pendulum";
    $("equation").textContent = words[key][0];
    $("caption").textContent = words[key][1];
    home();
    build();
    draw();
    say();
  }
  root.querySelectorAll("[data-surface]").forEach((b) => b.addEventListener("click", () => choose(b.dataset.surface)));

  $("angle").addEventListener("input", () => {
    const again = state.swing;
    setAmplitude(Number($("angle").value));
    $("angle-out").textContent = `${$("angle").value}°`;
    if (state.key !== "pendulum") return;
    build();
    if (again) return say();
    stop();
    home();
    draw();
    say();
  });
  $("fold").addEventListener("input", () => {
    state.fold = Number($("fold").value) / 100;
    if (!state.busy) draw();
  });

  const reach = (ev) => {
    const box = plane.getBoundingClientRect();
    return [(ev.clientX - box.left - view.x) / view.s, (view.y - ev.clientY + box.top) / view.s];
  };
  let held = null;
  plane.addEventListener("pointerdown", (ev) => {
    if (state.busy) {
      const swinging = state.swing;
      stop();
      if (swinging) home();
    }
    if (abs(sub(state.z, S().start)) < 1e-6) {
      state.trail = [state.q];
      state.wind = S().points.map(() => 0);
      state.before = state.q;
    }
    held = ev.pointerId;
    plane.setPointerCapture(ev.pointerId);
    go(reach(ev));
    draw();
    $("say").textContent = "";
  });
  plane.addEventListener("pointermove", (ev) => {
    if (held !== ev.pointerId) return;
    go(reach(ev));
    draw();
  });
  const settle = () => {
    // Close to the ring counts as home.
    if (abs(sub(state.z, S().start)) * view.s > 16) return;
    go(S().start);
    state.z = S().start.slice();
    state.q = S().follow(state.z, state.q);
    draw();
    say(state.before || S().q0);
  };
  plane.addEventListener("lostpointercapture", () => {
    held = null;
    settle();
  });
  plane.addEventListener("keydown", (ev) => {
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[ev.key];
    if (!step) return;
    ev.preventDefault();
    if (state.busy) {
      stop();
      home();
    }
    go([state.z[0] + 0.06 * S().R * step[0], state.z[1] + 0.06 * S().R * step[1]]);
    $("say").textContent = "";
    draw();
  });

  let last = null;
  canvas.addEventListener("pointerdown", (ev) => {
    last = [ev.clientX, ev.clientY];
    canvas.setPointerCapture(ev.pointerId);
  });
  const turn = (dx, dy) => {
    state.yaw += dx;
    state.pitch = Math.max(-0.3, Math.min(1.5, state.pitch + dy));
    if (!state.busy) draw();
  };
  canvas.addEventListener("pointermove", (ev) => {
    if (!last) return;
    turn((last[0] - ev.clientX) * -0.009, (ev.clientY - last[1]) * 0.009);
    last = [ev.clientX, ev.clientY];
  });
  canvas.addEventListener("lostpointercapture", () => (last = null));
  canvas.addEventListener("keydown", (ev) => {
    const step = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, -0.1], ArrowDown: [0, 0.1] }[ev.key];
    if (!step) return;
    ev.preventDefault();
    turn(...step);
  });

  let visible = true;
  new IntersectionObserver((list) => (visible = list[list.length - 1].isIntersecting)).observe(root);
  window.addEventListener("resize", () => !state.busy && draw());
  document.fonts.ready.then(() => !state.busy && draw());
  new MutationObserver(() => {
    paint = colors();
    draw();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (!gl)
    $("caption").after(
      Object.assign(document.createElement("p"), {
        className: "demo-caption",
        textContent: "This browser cannot draw the surface. The plane and the numbers still work.",
      })
    );
  choose("root");
  root.riemann = { state, surfaces, draw, drawSurface, choose, walk };
})();
