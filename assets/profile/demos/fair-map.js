// A Counter-Strike map with two walls that look for their own length, and the chance of the defenders through a round.
// The map and the rounds. One unit is 64 units of the game, and north, where the defenders start, is up.
function makeFair(change) {
  const W = 72;
  const H = 56;
  const OPEN = [
    [28, 1, 42, 7], // attackers start
    [42, 2, 46, 6],
    [46, 2, 52, 18], // room with wall A
    [52, 2, 56, 6],
    [56, 2, 61, 34], // long lane to A
    [50, 33, 68, 48], // site A
    [24, 2, 28, 6],
    [18, 2, 24, 18], // room with wall B
    [13, 2, 18, 6],
    [9, 2, 13, 24],
    [9, 20, 20, 24],
    [16, 24, 20, 35], // tunnel to B
    [6, 34, 24, 48], // site B
    [37, 7, 41, 20],
    [29, 20, 43, 34], // middle
    [30, 34, 34, 46],
    [31, 46, 46, 54], // defenders start
    [43, 30, 53, 35],
    [21, 30, 29, 35],
    [46, 47, 54, 51],
    [18, 47, 31, 51],
  ];
  const BOXES = [
    [57, 40, 60, 42],
    [63, 36, 65, 38],
    [53, 43, 55, 45],
    [13, 40, 16, 43],
    [20, 38, 22, 40],
    [8, 37, 10, 39],
    [33, 25, 39, 29],
  ];
  const ROOM = 16; // height of the rooms with the two walls
  const WALL = { A: 49, B: 21, y: 2 };
  const LMAX = 14;

  // ---------------------------------------------------------------- where you can stand and what you can see
  const open = new Uint8Array(W * H);
  const fill = (list, v) =>
    list.forEach(([a, b, c, d]) => {
      for (let y = b; y < d; y++) for (let x = a; x < c; x++) open[y * W + x] = v;
    });
  fill(OPEN, 1);
  fill(BOXES, 0);
  const free = (x, y) => x >= 0 && y >= 0 && x < W && y < H && open[(y | 0) * W + (x | 0)] === 1;
  function clear(ax, ay, bx, by, r) {
    const d = Math.hypot(bx - ax, by - ay);
    const n = Math.max(1, Math.ceil(d / 0.2));
    const ux = d ? (-(by - ay) / d) * r : 0;
    const uy = d ? ((bx - ax) / d) * r : 0;
    for (let i = 0; i <= n; i++) {
      const x = ax + ((bx - ax) * i) / n;
      const y = ay + ((by - ay) * i) / n;
      if (!free(x, y) || (r && (!free(x + ux, y + uy) || !free(x - ux, y - uy)))) return false;
    }
    return true;
  }
  const hidden = (x, y) => y < 18 && ((x >= 42 && x < 56) || (x >= 13 && x < 28));
  const index = new Int32Array(W * H).fill(-1);
  const cells = [];
  for (let k = 0; k < W * H; k++)
    if (open[k]) {
      index[k] = cells.length;
      cells.push(k);
    }
  const C = cells.length;
  const see = new Uint8Array(C * C);
  for (let i = 0; i < C; i++) {
    const ax = (cells[i] % W) + 0.5;
    const ay = ((cells[i] / W) | 0) + 0.5;
    if (hidden(ax, ay)) continue;
    for (let j = i; j < C; j++) {
      const bx = (cells[j] % W) + 0.5;
      const by = ((cells[j] / W) | 0) + 0.5;
      if (!hidden(bx, by) && clear(ax, ay, bx, by, 0)) see[i * C + j] = see[j * C + i] = 1;
    }
  }

  // ---------------------------------------------------------------- the places that players walk to
  const names = {};
  const PX = [];
  const PY = [];
  const node = (name, x, y) => {
    names[name] = PX.length;
    PX.push(x);
    PY.push(y);
  };
  // starts
  [35, 33, 37, 31, 39].forEach((x, i) => node("t" + i, x, i < 3 ? 5 : 3));
  [38, 35, 41, 33, 44].forEach((x, i) => node("c" + i, x, 51.5));
  // corners and doors
  node("a0", 45.5, 4);
  node("aTip", 49, 4);
  node("a1", 52.5, 4);
  node("a2", 58.5, 5);
  node("a3", 58.5, 33);
  node("b0", 24.5, 4);
  node("bTip", 21, 4);
  node("b1", 17.5, 4);
  node("b2", 11, 5);
  node("b3", 11, 22);
  node("b4", 18, 22);
  node("b5", 18, 34.5);
  node("m0", 39, 8);
  node("m1", 39, 21);
  node("m2", 31.5, 24);
  node("m3", 41, 31);
  node("m4", 32, 33);
  node("m5", 32, 45);
  node("ma", 45, 32.5);
  node("ma2", 51.6, 34.2);
  node("mb", 27, 32.5);
  node("mb2", 22.4, 34.2);
  node("ca", 47, 49);
  node("ca2", 52, 48);
  node("cb", 29, 49);
  node("cb2", 20, 48);
  // site A
  node("Abomb", 61.5, 43.5);
  node("A1", 61.2, 47);
  node("A2", 52, 41.5);
  node("A3", 66, 41);
  node("A4", 55.5, 36.5);
  node("A5", 62, 38.5);
  node("A6", 51.5, 46);
  node("A7", 56, 42.5);
  node("A8", 66.5, 46.5);
  node("A9", 61.2, 39.2);
  // site B
  node("Bbomb", 10.5, 44);
  node("B1", 18, 46.5);
  node("B2", 8, 41.5);
  node("tun", 18.6, 27);
  node("B3", 22.8, 42);
  node("B4", 14.5, 37);
  node("B5", 11.5, 41);
  node("B6", 7.5, 46.5);
  node("B7", 17.5, 43.5);
  node("B8", 22.5, 46.5);
  node("B9", 12, 38.5);
  // middle
  node("mid", 32.8, 36);
  const K = PX.length;
  const N = names;

  // What each side does. Attackers 0 to 3 go together, and attacker 4 comes through the middle.
  const PLAN = [
    { lane: [N.a3, N.a1], mid: [N.m3], bomb: N.Abomb, push: [N.Abomb, N.A9, N.A5, N.A4, N.A4], keep: [N.A8, N.A3, N.A5, N.A7, N.A4] },
    { lane: [N.b5, N.b1], mid: [N.m2], bomb: N.Bbomb, push: [N.Bbomb, N.B9, N.B5, N.B4, N.B4], keep: [N.B6, N.B2, N.B9, N.B7, N.B4] },
  ];
  const POST = [N.A1, N.A2, N.B1, N.tun, N.mid]; // defenders: two on A, two on B, one in the middle
  const HELP = [
    [N.A1, N.A2, N.A6, N.ca2, N.ma2],
    [N.B8, N.cb2, N.B1, N.tun, N.mb2],
  ];

  // ---------------------------------------------------------------- the clock and the duels
  const RULE = {
    dt: 0.1,
    speed: 215 / 64,
    round: 115,
    plant: 3.2,
    fuse: 40,
    defuse: 5,
    gap: 0.55, // seconds between two attackers who go together
    rate: 0.95, // shots that kill, for each second, at close range
    reach: 24, // the distance at which this has halved
    moving: 0.35,
    ready: 0.4,
    hold: 1.3, // how much better you get when you hold an angle
    settle: 4,
    call: 1.5, // seconds until the middle rotates, and until the other site sends one
    far: 5,
    ...change,
  };

  // Shortest ways between all places, for walls of length la and lb.
  const base = new Float64Array(K * K).fill(Infinity);
  const tipA = N.aTip;
  const tipB = N.bTip;
  const roomA = (i) => i === N.a0 || i === N.a1 || i === tipA;
  const roomB = (i) => i === N.b0 || i === N.b1 || i === tipB;
  for (let i = 0; i < K; i++)
    for (let j = 0; j < K; j++) {
      if (i === j) base[i * K + j] = 0;
      else if (i !== tipA && j !== tipA && i !== tipB && j !== tipB && !(roomA(i) && roomA(j)) && !(roomB(i) && roomB(j)))
        if (clear(PX[i], PY[i], PX[j], PY[j], 0.3)) base[i * K + j] = Math.hypot(PX[i] - PX[j], PY[i] - PY[j]);
    }
  // The rooms may only be crossed around the walls.
  for (let i = 0; i < K; i++)
    for (let j = 0; j < K; j++) {
      const [a, b] = PX[i] < PX[j] ? [i, j] : [j, i];
      if (PY[a] < 18 && PY[b] < 18 && ((PX[a] < 49 && PX[b] > 49) || (PX[a] < 21 && PX[b] > 21)) && i !== j) base[i * K + j] = Infinity;
    }
  function build(la, lb) {
    const X = Float64Array.from(PX);
    const Y = Float64Array.from(PY);
    // The way around the end of a wall. A wall that ends below the direct line is in nobody's way.
    Y[tipA] = Math.max(4, WALL.y + la + 0.5);
    Y[tipB] = Math.max(4, WALL.y + lb + 0.5);
    const D = base.slice();
    const join = (i, j) => (D[i * K + j] = D[j * K + i] = Math.hypot(X[i] - X[j], Y[i] - Y[j]));
    join(N.a0, tipA);
    join(tipA, N.a1);
    join(N.b0, tipB);
    join(tipB, N.b1);
    const hop = new Int16Array(K * K);
    for (let i = 0; i < K; i++) for (let j = 0; j < K; j++) hop[i * K + j] = j;
    for (let k = 0; k < K; k++)
      for (let i = 0; i < K; i++) {
        const a = D[i * K + k];
        if (a === Infinity) continue;
        for (let j = 0; j < K; j++)
          if (a + D[k * K + j] < D[i * K + j] - 1e-12) {
            D[i * K + j] = a + D[k * K + j];
            hop[i * K + j] = hop[i * K + k];
          }
      }
    return { la, lb, X, Y, D, hop };
  }

  // ---------------------------------------------------------------- random numbers with a seed (xoshiro128**)
  function dice(seed) {
    let z = seed >>> 0;
    const mix = () => {
      z = (z + 0x9e3779b9) | 0;
      let t = z ^ (z >>> 16);
      t = Math.imul(t, 0x21f0aaad);
      t ^= t >>> 15;
      t = Math.imul(t, 0x735a2d97);
      return (t ^ (t >>> 15)) >>> 0;
    };
    let a = mix(),
      b = mix(),
      c = mix(),
      d = mix();
    return () => {
      const r = Math.imul(b, 5);
      const out = Math.imul((r << 7) | (r >>> 25), 9) >>> 0;
      const t = b << 9;
      c ^= a;
      d ^= b;
      b ^= c;
      a ^= d;
      c ^= t;
      d = (d << 11) | (d >>> 21);
      return out / 4294967296;
    };
  }

  // ---------------------------------------------------------------- one round
  // Ten players, nine numbers each: x, y, the place behind, the place ahead, the goal, alive, steps without moving,
  // seconds to wait at the start, and how many places an attacker still has to pass before the site.
  // Then: time, site, planted at, work on the bomb, first contact, winner (0 nobody, 1 defenders, 2 attackers).
  const S = 9;
  const G = 90;
  const SIZE = 96;
  function start(map, site) {
    const s = new Float64Array(SIZE);
    for (let i = 0; i < 10; i++) {
      const at = i < 5 ? N.t0 + i : N.c0 + i - 5;
      const o = i * S;
      s[o] = map.X[at];
      s[o + 1] = map.Y[at];
      s[o + 2] = s[o + 3] = at;
      s[o + 5] = 1;
      s[o + 7] = i < 5 ? (i < 4 ? i * RULE.gap : 0) : 0;
      const via = i < 4 ? PLAN[site].lane : PLAN[site].mid;
      s[o + 8] = i < 5 ? via.length : 0;
      s[o + 4] = i < 5 ? via[via.length - 1] : POST[i - 5];
    }
    s[G + 1] = site;
    s[G + 2] = -1;
    s[G + 4] = -1;
    return s;
  }
  function send(map, s, o, goal) {
    if (s[o + 4] === goal) return;
    s[o + 4] = goal;
    const a = s[o + 2];
    const b = s[o + 3];
    const x = s[o];
    const y = s[o + 1];
    const viaA = Math.hypot(map.X[a] - x, map.Y[a] - y) + map.D[a * K + goal];
    const viaB = Math.hypot(map.X[b] - x, map.Y[b] - y) + map.D[b * K + goal];
    if (viaA < viaB) {
      s[o + 2] = b;
      s[o + 3] = a;
    }
  }
  function walk(map, s, o, way) {
    const goal = s[o + 4];
    let moved = false;
    while (way > 1e-9) {
      const b = s[o + 3];
      const dx = map.X[b] - s[o];
      const dy = map.Y[b] - s[o + 1];
      const d = Math.hypot(dx, dy);
      if (d > way) {
        s[o] += (dx / d) * way;
        s[o + 1] += (dy / d) * way;
        return true;
      }
      s[o] = map.X[b];
      s[o + 1] = map.Y[b];
      way -= d;
      if (d > 0) moved = true;
      if (b === goal) return moved;
      s[o + 2] = b;
      s[o + 3] = map.hop[b * K + goal];
    }
    return moved;
  }
  // How well you shoot after so many steps without moving.
  const skill = Float64Array.from({ length: 2400 }, (_, i) => {
    const t = i * RULE.dt;
    return RULE.moving + (1 - RULE.moving) * (1 - Math.exp(-t / RULE.ready)) + RULE.hold * (1 - Math.exp(-t / RULE.settle));
  });
  const seen = new Int32Array(10);
  const far = new Float64Array(10);
  const cell = new Int32Array(10);

  // One step. When somebody dies, tell(victim, killer) is called.
  function step(map, s, rnd, tell) {
    const dt = RULE.dt;
    const site = s[G + 1];
    const plan = PLAN[site];
    const t = (s[G] += dt);
    let T = 0;
    let CT = 0;
    for (let i = 0; i < 10; i++) {
      seen[i] = -1;
      far[i] = 1e9;
      const o = i * S;
      if (!s[o + 5]) continue;
      if (i < 5) T++;
      else CT++;
      cell[i] = index[(s[o + 1] | 0) * W + (s[o] | 0)];
    }
    // Everybody looks at the nearest enemy they can see.
    for (let i = 0; i < 5; i++) {
      if (!s[i * S + 5]) continue;
      for (let j = 5; j < 10; j++) {
        if (!s[j * S + 5] || !see[cell[i] * C + cell[j]]) continue;
        const d = Math.hypot(s[i * S] - s[j * S], s[i * S + 1] - s[j * S + 1]);
        if (d < far[i]) {
          far[i] = d;
          seen[i] = j;
        }
        if (d < far[j]) {
          far[j] = d;
          seen[j] = i;
        }
        if (i < 4 && s[G + 4] < 0) s[G + 4] = t;
      }
    }
    // Shots.
    let dead = 0;
    for (let i = 0; i < 10; i++) {
      if (seen[i] < 0) continue;
      const q = far[i] / RULE.reach;
      const rate = (RULE.rate * skill[s[i * S + 6]]) / (1 + q * q);
      if (rnd() < 1 - Math.exp(-rate * dt)) {
        dead |= 1 << seen[i];
        if (tell) kills.push(seen[i], i);
      }
    }
    if (dead) {
      for (let i = 0; i < 10; i++)
        if (dead & (1 << i)) {
          s[i * S + 5] = 0;
          if (i < 5) T--;
          else CT--;
        }
      if (tell) {
        tell(kills);
        kills.length = 0;
      }
    }
    const planted = s[G + 2] >= 0;
    // Who has won?
    if (!CT) return (s[G + 5] = 2);
    if (!T && !planted) return (s[G + 5] = 1);
    if (planted && t - s[G + 2] >= RULE.fuse) return (s[G + 5] = 2);
    if (!planted && t >= RULE.round) return (s[G + 5] = 1);

    // Where do they want to go?
    let carrier = -1;
    if (!planted) {
      for (let i = 0; i < 5; i++)
        if (s[i * S + 5]) {
          if (carrier < 0) carrier = i;
          if (!s[i * S + 8]) send(map, s, i * S, carrier === i ? plan.bomb : plan.push[i === 0 ? 1 : i]);
        }
    } else for (let i = 0; i < 5; i++) if (s[i * S + 5]) send(map, s, i * S, plan.keep[i]);
    const c = s[G + 4];
    for (let j = 5; j < 10; j++) {
      const o = j * S;
      if (!s[o + 5]) continue;
      const k = j - 5;
      if (planted) send(map, s, o, plan.bomb);
      else if (c >= 0 && k !== (site ? 2 : 0) && k !== (site ? 3 : 1)) {
        const wait = k === 4 ? RULE.call : k === (site ? 0 : 2) ? RULE.far : 1e9;
        if (t >= c + wait) send(map, s, o, HELP[site][k]);
      }
    }
    // Whoever sees an enemy stops and shoots. The others walk.
    let work = false;
    for (let i = 0; i < 10; i++) {
      const o = i * S;
      if (!s[o + 5]) continue;
      if (s[o + 7] > 0) {
        s[o + 7] -= dt;
        continue;
      }
      const moved = seen[i] < 0 && walk(map, s, o, RULE.speed * dt);
      s[o + 6] = moved ? 0 : s[o + 6] + 1;
      if (s[o + 8] && s[o] === map.X[s[o + 4]] && s[o + 1] === map.Y[s[o + 4]]) {
        const left = --s[o + 8];
        if (left) send(map, s, o, (i < 4 ? plan.lane : plan.mid)[left - 1]);
      }
      if (seen[i] < 0 && !moved && s[o] === map.X[plan.bomb] && s[o + 1] === map.Y[plan.bomb]) if (planted ? i >= 5 : i === carrier) work = true;
    }
    s[G + 3] = work ? s[G + 3] + dt : 0;
    if (!planted && s[G + 3] >= RULE.plant) {
      s[G + 2] = t;
      s[G + 3] = 0;
    } else if (planted && s[G + 3] >= RULE.defuse) return (s[G + 5] = 1);
    return 0;
  }
  const kills = [];

  const scratch = new Float64Array(SIZE);
  // The chance of the defenders from a given moment on, from n new endings.
  function chance(map, s, rnd, n) {
    if (s[G + 5]) return s[G + 5] === 1 ? 1 : 0;
    let wins = 0;
    for (let k = 0; k < n; k++) {
      scratch.set(s);
      while (!step(map, scratch, rnd));
      if (scratch[G + 5] === 1) wins++;
    }
    return wins / n;
  }
  function round(map, site, rnd) {
    const s = start(map, site);
    while (!step(map, s, rnd));
    return s;
  }
  return {
    W,
    H,
    OPEN,
    BOXES,
    WALL,
    ROOM,
    LMAX,
    RULE,
    PX,
    PY,
    names,
    K,
    S,
    G,
    SIZE,
    open,
    free,
    clear,
    see,
    index,
    C,
    seen,
    build,
    dice,
    start,
    step,
    chance,
    round,
    hidden,
  };
}
if (typeof module !== "undefined") module.exports = makeFair;

// Worked out before: the chance on each site for walls of length 0 to 14, how the line spreads out, and where people die.
const DATA = {
  la: 8.875,
  lb: 7.25,
  pa: [0.4407, 0.4375, 0.4332, 0.4606, 0.4516, 0.4473, 0.456, 0.4692, 0.4916, 0.5039, 0.5192, 0.5248, 0.537, 0.5496, 0.5497],
  pb: [0.4548, 0.454, 0.4584, 0.4535, 0.4651, 0.4862, 0.4925, 0.4988, 0.4999, 0.511, 0.5193, 0.5249, 0.5299, 0.554, 0.533],
  land: [
    [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0.079, 0.286, 0.218, 0.37, 0.046, 0, 0, 0],
    [0, 0, 0.007, 0.186, 0.202, 0.188, 0.317, 0.047, 0.04, 0.011, 0.002],
    [0.002, 0.017, 0.061, 0.13, 0.236, 0.136, 0.245, 0.096, 0.021, 0.022, 0.033],
    [0.014, 0.033, 0.038, 0.134, 0.231, 0.114, 0.268, 0.086, 0.007, 0.036, 0.038],
    [0.028, 0.036, 0.035, 0.121, 0.176, 0.166, 0.278, 0.078, 0.008, 0.034, 0.041],
    [0.053, 0.033, 0.073, 0.163, 0.163, 0.121, 0.109, 0.083, 0.067, 0.055, 0.079],
    [0.133, 0.098, 0.084, 0.106, 0.101, 0.046, 0.081, 0.056, 0.031, 0.076, 0.188],
    [0.156, 0.128, 0.099, 0.086, 0.048, 0.056, 0.07, 0.025, 0.023, 0.066, 0.243],
    [0.233, 0.123, 0.089, 0.052, 0.029, 0.057, 0.041, 0.013, 0.014, 0.064, 0.284],
    [0.258, 0.133, 0.082, 0.037, 0.02, 0.051, 0.027, 0.013, 0.014, 0.03, 0.335],
    [0.288, 0.108, 0.09, 0.032, 0.017, 0.049, 0.021, 0.016, 0.004, 0.009, 0.366],
    [0.351, 0.069, 0.071, 0.025, 0.01, 0.039, 0.022, 0.013, 0.002, 0.001, 0.396],
    [0.379, 0.059, 0.076, 0.014, 0.004, 0.033, 0.013, 0.002, 0.001, 0.001, 0.419],
    [0.383, 0.059, 0.075, 0.014, 0.003, 0.029, 0.011, 0.001, 0.001, 0, 0.424],
    [0.392, 0.063, 0.064, 0.021, 0.003, 0.011, 0.011, 0.002, 0, 0, 0.433],
    [0.404, 0.047, 0.074, 0.017, 0.002, 0.004, 0.006, 0.003, 0, 0, 0.443],
    [0.447, 0.006, 0.053, 0.007, 0.015, 0.021, 0.002, 0.003, 0, 0, 0.446],
    [0.454, 0.003, 0.045, 0.004, 0.021, 0.023, 0.001, 0.002, 0, 0, 0.448],
    [0.457, 0.003, 0.051, 0.004, 0.015, 0.016, 0.004, 0, 0, 0, 0.45],
    [0.458, 0.006, 0.058, 0.004, 0.01, 0.006, 0, 0, 0, 0, 0.458],
    [0.448, 0.012, 0.072, 0.006, 0, 0.001, 0, 0, 0, 0, 0.462],
    [0.449, 0.01, 0.073, 0.005, 0, 0, 0, 0, 0, 0, 0.463],
    [0.457, 0.007, 0.064, 0.006, 0, 0, 0, 0, 0, 0, 0.467],
    [0.489, 0.003, 0.028, 0.007, 0, 0, 0, 0, 0, 0, 0.472],
    [0.496, 0.003, 0.018, 0.004, 0, 0, 0, 0, 0, 0, 0.48],
  ],
  towers: [
    [18, 36, 0.002],
    [60, 46, 0.0033],
    [32, 32, 0.0015],
    [48, 32, 0.0006],
    [58, 26, 0.0208],
    [52, 40, 0.0164],
    [48, 48, 0.0055],
    [56, 4, 0.0163],
    [44, 32, 0.0012],
    [40, 28, 0.0023],
    [48, 34, 0.0017],
    [50, 46, 0.0041],
    [56, 34, 0.0006],
    [32, 22, 0.0028],
    [14, 22, 0.0219],
    [18, 26, 0.015],
    [16, 22, 0.0165],
    [18, 46, 0.0134],
    [32, 36, 0.0022],
    [18, 34, 0.0062],
    [22, 34, 0.004],
    [30, 48, 0.003],
    [50, 48, 0.0032],
    [58, 32, 0.0146],
    [50, 34, 0.0121],
    [60, 42, 0.0096],
    [46, 48, 0.0007],
    [62, 38, 0.0006],
    [46, 32, 0.0011],
    [54, 36, 0.0036],
    [8, 40, 0.0006],
    [16, 38, 0.001],
    [12, 44, 0.0057],
    [26, 48, 0.0019],
    [20, 34, 0.0021],
    [12, 38, 0.0102],
    [10, 44, 0.0043],
    [24, 48, 0.0009],
    [24, 46, 0.0006],
    [16, 42, 0.0015],
    [60, 40, 0.0013],
    [28, 48, 0.0003],
    [56, 42, 0.0019],
    [22, 46, 0.0003],
    [10, 42, 0.0005],
    [66, 40, 0.0005],
    [16, 40, 0.0005],
    [56, 36, 0.0007],
  ],
  pillar: [
    [51, 35, 0.623],
    [55, 35, 0.522],
    [59, 35, 0.677],
    [63, 35, 0.596],
    [51, 37, 0.585],
    [55, 37, 0.635],
    [59, 37, 0.516],
    [63, 37, 0.609],
    [51, 39, 0.683],
    [55, 39, 0.615],
    [59, 39, 0.522],
    [63, 39, 0.568],
    [51, 41, 0.516],
    [55, 41, 0.564],
    [59, 41, 0.471],
    [63, 41, 0.529],
    [51, 43, 0.59],
    [55, 43, 0.538],
    [59, 43, 0.544],
    [63, 43, 0.53],
    [51, 45, 0.497],
    [55, 45, 0.515],
    [59, 45, 0.581],
    [63, 45, 0.515],
    [53, 35, 0.703],
    [57, 35, 0.682],
    [61, 35, 0.595],
    [65, 35, 0.583],
    [53, 37, 0.623],
    [57, 37, 0.606],
    [61, 37, 0.593],
    [65, 37, 0.517],
    [53, 39, 0.859],
    [57, 39, 0.595],
    [61, 39, 0.589],
    [65, 39, 0.535],
    [53, 41, 0.693],
    [57, 41, 0.546],
    [61, 41, 0.547],
    [65, 41, 0.544],
    [57, 43, 0.559],
    [61, 43, 0.599],
    [65, 43, 0.538],
    [53, 45, 0.542],
    [57, 45, 0.504],
    [61, 45, 0.595],
    [65, 45, 0.549],
  ],
};

// ==================================================================== the page
(function () {
  if (typeof document === "undefined") return;
  const root = document.getElementById("fair-demo");
  if (!root) return;
  const F = makeFair();
  const { S, G, WALL, LMAX } = F;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const FORKS = 600;
  const UNIT = 64;

  const s = { la: 0, lb: 0, map: null, side: -1, yaw: -0.3, pitch: 0.9, pace: 3, seed: 20261227, seen: true };
  const rnd = F.dice((Math.random() * 2 ** 32) >>> 0);
  const fork = F.dice((Math.random() * 2 ** 32) >>> 0);

  // ---------------------------------------------------------------- colours and canvases
  function ink() {
    const cs = getComputedStyle(document.documentElement);
    const get = (n) => cs.getPropertyValue(n).trim();
    const dark = document.documentElement.dataset.theme === "dark";
    return {
      dark,
      ink: get("--ink"),
      muted: get("--muted"),
      line: get("--line"),
      accent: get("--accent"),
      clay: get("--clay"),
      gold: get("--gold"),
      wall: dark ? "#dcc078" : "#d09c2c",
      page: get("--page"),
      floor: dark ? "#34322f" : "#eef1f3",
      top: dark ? "#6b6760" : "#c5cdd4",
      sideA: dark ? "#4c4944" : "#a4aeb8",
      sideB: dark ? "#3f3c38" : "#b4bdc6",
      font: getComputedStyle(document.body).fontFamily,
    };
  }
  let C = ink();
  const rgb = (c) => {
    if (c[0] !== "#") return c.match(/\d+/g).map(Number);
    const h = c.replace("#", "");
    const f = h.length === 3 ? h.replace(/./g, "$&$&") : h;
    return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16));
  };
  const mix = (a, b, t) => {
    const [x, y] = [rgb(a), rgb(b)];
    return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(" ")})`;
  };
  function sheet(canvas) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h };
  }

  // ---------------------------------------------------------------- looking at things from the side
  // A parallel view: turn by yaw, tilt by pitch. Far things are drawn first.
  function camera(view, box, w, h, mid) {
    const [cx, cy, cz] = mid;
    const co = Math.cos(view.yaw);
    const si = Math.sin(view.yaw);
    const sp = Math.sin(view.pitch);
    const cp = Math.cos(view.pitch);
    const flat = (x, y, z) => [(x - cx) * co - (y - cy) * si, -((x - cx) * si + (y - cy) * co) * sp - (z - cz) * cp];
    let [x0, x1, y0, y1] = [1e9, -1e9, 1e9, -1e9];
    const reach = (x, y, z) => {
      const [a, b] = flat(x, y, z);
      x0 = Math.min(x0, a);
      x1 = Math.max(x1, a);
      y0 = Math.min(y0, b);
      y1 = Math.max(y1, b);
    };
    if (box[7])
      for (const [a, b, c, d] of F.OPEN) for (const x of [a - 1, c + 1]) for (const y of [b - 1, d + 1]) (reach(x, y, 0), reach(x, y, box[5]));
    else for (const x of [box[0], box[3]]) for (const y of [box[1], box[4]]) for (const z of [box[2], box[5]]) reach(x, y, z);
    const pad = box[6] || [10, 10, 10, 10];
    const k = Math.min((w - pad[1] - pad[3]) / (x1 - x0), (h - pad[0] - pad[2]) / (y1 - y0));
    const ox = pad[3] + (w - pad[1] - pad[3]) / 2 - (k * (x0 + x1)) / 2;
    const oy = pad[0] + (h - pad[0] - pad[2]) / 2 - (k * (y0 + y1)) / 2;
    const at = (x, y, z) => {
      const [a, b] = flat(x, y, z);
      return [ox + k * a, oy + k * b];
    };
    return { at, k, co, si, sp, cp, depth: (x, y) => (x - cx) * si + (y - cy) * co };
  }
  function poly(ctx, pts, fill, stroke) {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.strokeStyle = stroke || fill;
    ctx.lineWidth = stroke ? 0.8 : 0.6;
    ctx.stroke();
  }
  // A box on the floor. The two sides that face away are left out.
  function brick(ctx, cam, [x0, y0, x1, y1, z0, z1], top, sx, sy, edge) {
    const { at, co, si } = cam;
    if (Math.abs(si) > 1e-3) {
      const x = si > 0 ? x0 : x1;
      poly(ctx, [at(x, y0, z0), at(x, y1, z0), at(x, y1, z1), at(x, y0, z1)], sx, edge);
    }
    if (Math.abs(co) > 1e-3) {
      const y = co > 0 ? y0 : y1;
      poly(ctx, [at(x0, y, z0), at(x1, y, z0), at(x1, y, z1), at(x0, y, z1)], sy, edge);
    }
    poly(ctx, [at(x0, y0, z1), at(x1, y0, z1), at(x1, y1, z1), at(x0, y1, z1)], top, edge);
  }
  // Drag to turn, with a finger too. Up and down still scrolls the page on a phone.
  function turnable(canvas, view, redraw) {
    let from = null;
    canvas.style.touchAction = "pan-y";
    canvas.style.cursor = "grab";
    canvas.addEventListener("pointerdown", (e) => {
      from = [e.clientX, e.clientY, view.yaw, view.pitch];
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!from) return;
      view.yaw = from[2] - (e.clientX - from[0]) / 170;
      if (e.pointerType === "mouse") view.pitch = Math.min(1.45, Math.max(0.35, from[3] + (e.clientY - from[1]) / 220));
      redraw();
    });
    const end = () => {
      from = null;
      canvas.style.cursor = "grab";
    };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);
    canvas.tabIndex = 0;
    canvas.addEventListener("keydown", (e) => {
      const d = { ArrowLeft: [0.12, 0], ArrowRight: [-0.12, 0], ArrowUp: [0, 0.08], ArrowDown: [0, -0.08] }[e.key];
      if (!d) return;
      e.preventDefault();
      view.yaw += d[0];
      view.pitch = Math.min(1.45, Math.max(0.35, view.pitch + d[1]));
      redraw();
    });
  }

  // ---------------------------------------------------------------- the grey box
  const walls = [];
  for (let y = -1; y <= F.H; y++)
    for (let x = -1; x <= F.W; x++) {
      if (F.free(x, y)) continue;
      let near = false;
      for (let j = -1; j <= 1 && !near; j++) for (let i = -1; i <= 1; i++) if (F.free(x + i, y + j)) near = true;
      const box = F.BOXES.some(([a, b, c, d]) => x >= a && x < c && y >= b && y < d);
      if (near || box) walls.push([x, y, box ? 1.5 : 2.3, box]);
    }
  const solid = new Set(walls.map(([x, y]) => x + "," + y));
  const BOX = [0, 0, 0, F.W, F.H, 2];

  function floor(ctx, cam, tint) {
    for (const [a, b, c, d] of F.OPEN) poly(ctx, [cam.at(a, b, 0), cam.at(c, b, 0), cam.at(c, d, 0), cam.at(a, d, 0)], C.floor);
    if (!tint) return;
    const site = (x0, y0, x1, y1, name, x, y) => {
      poly(ctx, [cam.at(x0, y0, 0), cam.at(x1, y0, 0), cam.at(x1, y1, 0), cam.at(x0, y1, 0)], mix(C.floor, C.gold, C.dark ? 0.2 : 0.16));
      letter(ctx, cam, name, x, y, 6.5, mix(C.floor, C.gold, 0.6));
    };
    site(50, 33, 68, 48, "A", 64.6, 43.4);
    site(6, 34, 24, 48, "B", 10.6, 44.6);
  }
  // A letter that lies on the floor.
  function letter(ctx, cam, text, x, y, size, color) {
    const [ox, oy] = cam.at(x, y, 0);
    const [ax, ay] = cam.at(x + 1, y, 0);
    const [bx, by] = cam.at(x, y - 1, 0);
    ctx.save();
    ctx.transform(ax - ox, ay - oy, bx - ox, by - oy, ox, oy);
    ctx.font = `600 ${size}px ${C.font}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }
  // Everything that stands on the floor, from far to near. Extra things bring their own depth.
  function standing(ctx, cam, extra, faint) {
    const list = extra.slice();
    const sx = C.sideA;
    const sy = C.sideB;
    for (const [x, y, z, box] of walls) {
      const h = faint && !box ? faint : z;
      list.push([
        cam.depth(x + 0.5, y + 0.5),
        () => {
          const { at, co, si } = cam;
          const X = si > 0 ? x : x + 1;
          const Y = co > 0 ? y : y + 1;
          if (!solid.has((si > 0 ? x - 1 : x + 1) + "," + y)) poly(ctx, [at(X, y, 0), at(X, y + 1, 0), at(X, y + 1, h), at(X, y, h)], sx);
          if (!solid.has(x + "," + (co > 0 ? y - 1 : y + 1))) poly(ctx, [at(x, Y, 0), at(x + 1, Y, 0), at(x + 1, Y, h), at(x, Y, h)], sy);
          poly(ctx, [at(x, y, h), at(x + 1, y, h), at(x + 1, y + 1, h), at(x, y + 1, h)], box ? mix(C.top, C.ink, 0.12) : C.top);
        },
      ]);
    }
    list.sort((p, q) => q[0] - p[0]);
    for (const [, draw] of list) draw();
  }
  // The two walls that you can move, in pieces, so that they sort well with the rest.
  function movable(ctx, cam, x, len) {
    const out = [];
    for (let y = 0; y < len - 1e-6; y++) {
      const y0 = WALL.y + y;
      const y1 = WALL.y + Math.min(len, y + 1);
      out.push([
        cam.depth(x, (y0 + y1) / 2),
        () => brick(ctx, cam, [x - 0.4, y0, x + 0.4, y1, 0, 2.6], C.wall, mix(C.wall, "#000000", 0.3), mix(C.wall, "#000000", 0.18)),
      ]);
    }
    return out;
  }

  // ---------------------------------------------------------------- a round, worked out ahead of the picture
  let play = null;
  const past = [];
  function deal() {
    if (play && play.done && play.line.length > 1) past.push(play.line);
    while (past.length > 14) past.shift();
    const site = s.side < 0 ? (rnd() < 0.5 ? 0 : 1) : s.side;
    const st = F.start(s.map, site);
    const p = { site, frames: [st.slice()], fights: [], jobs: [], line: [], deaths: [], t: 0, ready: 0, done: false, end: 0, spent: 0 };
    let stale = false;
    let from = 0;
    let done = 0;
    let n = 0;
    p.jobs.push({ at: 0, n: 0 });
    while (!done) {
      const before = st.slice();
      let dead = null;
      done = F.step(s.map, st, rnd, (q) => (dead = q.slice()));
      n++;
      p.frames.push(st.slice());
      const looks = [];
      for (let i = 0; i < 10; i++) if (F.seen[i] >= 0) looks.push(i, F.seen[i]);
      p.fights.push(looks);
      if (dead) {
        // The line is flat as long as nobody sees anybody, so it only has to be computed again after a fight.
        if (stale) p.jobs.push({ at: n - 1, n: 0, from });
        p.jobs.push({ at: n, n: 0, jump: true });
        for (let i = 0; i < dead.length; i += 2)
          p.deaths.push({ n, who: dead[i], by: dead[i + 1], x: before[dead[i] * S], y: before[dead[i] * S + 1] });
        stale = false;
      } else if (looks.length || done) {
        if (!stale) from = n - 1;
        stale = true;
      }
      if (stale && (n % 5 === 0 || done)) {
        p.jobs.push({ at: n, n: 0, from });
        stale = false;
      }
    }
    p.end = n;
    p.winner = st[G + 5];
    play = p;
  }
  // Work on the line for a few milliseconds. Every point is the share of won rounds among new endings.
  function think(until) {
    while (play && play.ready < play.jobs.length && performance.now() < until) {
      const job = play.jobs[play.ready];
      const st = play.frames[job.at];
      if (st[G + 5]) {
        job.m = st[G + 5] === 1 ? 1 : 0;
        job.n = FORKS;
      } else {
        job.m = ((job.m || 0) * job.n + F.chance(s.map, st, fork, 40) * 40) / (job.n + 40);
        job.n += 40;
      }
      if (job.n < FORKS) continue;
      const last = play.line[play.line.length - 1];
      if (last) play.spent += (job.m - last.m) ** 2;
      play.line.push({ t: job.at / 10, m: job.m, jump: job.jump, from: job.jump ? job.at / 10 : job.from / 10 });
      play.ready++;
    }
    return play && play.ready < play.jobs.length;
  }

  // ---------------------------------------------------------------- many rounds without a picture
  const tally = [
    { n: 0, w: 0 },
    { n: 0, w: 0 },
  ];
  const ENOUGH = 8000;
  function count(until) {
    while (performance.now() < until) {
      const q = tally[0].n <= tally[1].n ? 0 : 1;
      if (tally[q].n >= ENOUGH) return false;
      for (let i = 0; i < 20; i++) tally[q].w += F.round(s.map, q, rnd)[G + 5] === 1;
      tally[q].n += 20;
    }
    return true;
  }

  // ---------------------------------------------------------------- let the map look for its own walls
  let tune = null;
  const STEPS = 700;
  function search(until) {
    while (tune && performance.now() < until) {
      const map = F.build(tune.L[0], tune.L[1]);
      tune.n++;
      for (const q of [0, 1]) {
        let w = 0;
        for (let i = 0; i < 20; i++) w += F.round(map, q, rnd)[G + 5] === 1;
        tune.L[q] = Math.min(LMAX, Math.max(0, tune.L[q] - (90 / (tune.n + 15)) * (w / 20 - 0.5)));
      }
      tune.path.push(tune.L.slice());
      if (tune.n >= STEPS) {
        const L = tune.L;
        tune = null;
        $("tune").textContent = "Search again";
        $("tune").classList.remove("is-on");
        walls2(L[0], L[1]);
        return false;
      }
    }
    if (tune) {
      s.la = tune.L[0];
      s.lb = tune.L[1];
      $("la").value = s.la;
      $("lb").value = s.lb;
      show();
    }
    return !!tune;
  }

  function walls2(la, lb) {
    s.la = la;
    s.lb = lb;
    s.map = F.build(la, lb);
    for (const t of tally) t.n = t.w = 0;
    $("la").value = la;
    $("lb").value = lb;
    past.length = 0;
    play = null;
    deal();
    show();
    wake();
  }

  // ---------------------------------------------------------------- pictures
  const percent = (x) => (100 * x).toFixed(1) + "%";
  function show() {
    $("la-out").textContent = Math.round(s.la * UNIT);
    $("lb-out").textContent = Math.round(s.lb * UNIT);
    ["pa", "pb"].forEach((name, q) => {
      const { n, w } = tally[q];
      $(name).textContent =
        n < 200 || tune ? "–" : `${percent(w / n)} ± ${((200 * Math.sqrt(0.25 / n)) | 0) >= 10 ? "10" : (200 * Math.sqrt(0.25 / n)).toFixed(1)}`;
    });
    const [a, b] = tally.map((t) => (t.n ? t.w / t.n : 0.5));
    const ok = tally[0].n >= 200 && tally[1].n >= 200 && !tune;
    const m = (a + b) / 2;
    $("budget").textContent = ok ? (m * (1 - m)).toFixed(3) : "–";
    $("spent").textContent = play && play.done ? play.spent.toFixed(3) : "–";
  }
  function person(ctx, cam, x, y, color, r) {
    const [a, b] = cam.at(x, y, 0);
    const [c, d] = cam.at(x, y, 1.7);
    ctx.fillStyle = C.dark ? "#0007" : "#17263a2e";
    ctx.beginPath();
    ctx.ellipse(a, b, r * 1.05, r * 1.05 * cam.sp, 0, 0, 7);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = r * 1.25;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(a, b - r * 0.4);
    ctx.lineTo(c, d);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(c, d - r * 0.35, r, 0, 7);
    ctx.fill();
    ctx.strokeStyle = C.page;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  function drawMap() {
    const canvas = $("map");
    const { ctx, w, h } = sheet(canvas);
    const cam = camera(s, [...BOX, [6, 6, 6, 6], true], w, h, [36, 28, 0]);
    const r = Math.max(3.6, cam.k * 0.72);
    floor(ctx, cam, true);
    const extra = [...movable(ctx, cam, WALL.A, s.la), ...movable(ctx, cam, WALL.B, s.lb)];
    if (play && !tune) {
      const n = Math.min(play.end, Math.floor(play.t * 10));
      const f = play.frames[n];
      const g = play.frames[Math.min(play.end, n + 1)];
      const u = play.t * 10 - n;
      const color = (i) => (i < 5 ? C.clay : C.accent);
      for (const d of play.deaths) {
        if (d.n > n) continue;
        const [a, b] = cam.at(d.x, d.y, 0);
        ctx.strokeStyle = color(d.who);
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (const k of [-1, 1]) {
          ctx.moveTo(a - r * 0.7, b - k * r * 0.5);
          ctx.lineTo(a + r * 0.7, b + k * r * 0.5);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      if (f[G + 2] >= 0) {
        const at = play.site ? F.names.Bbomb : F.names.Abomb;
        const [a, b] = cam.at(F.PX[at], F.PY[at], 0.2);
        const beat = (play.t * (1 + Math.max(0, play.t - f[G + 2]) / 12)) % 1;
        ctx.strokeStyle = C.gold;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 1 - beat;
        ctx.beginPath();
        ctx.ellipse(a, b, r * (0.8 + 2.2 * beat), r * (0.8 + 2.2 * beat) * cam.sp, 0, 0, 7);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = C.gold;
        ctx.fillRect(a - r * 0.55, b - r * 0.4, r * 1.1, r * 0.8);
      }
      for (let i = 0; i < 10; i++) {
        if (!f[i * S + 5]) continue;
        const x = f[i * S] + (g[i * S] - f[i * S]) * u;
        const y = f[i * S + 1] + (g[i * S + 1] - f[i * S + 1]) * u;
        extra.push([cam.depth(x, y), () => person(ctx, cam, x, y, color(i), r)]);
      }
      standing(ctx, cam, extra);
      const looks = play.fights[Math.min(play.end - 1, n)] || [];
      ctx.lineWidth = 1.1;
      for (let i = 0; i < looks.length; i += 2) {
        const [p, q] = [looks[i], looks[i + 1]];
        if (!f[p * S + 5] || !f[q * S + 5]) continue;
        const [a, b] = cam.at(f[p * S], f[p * S + 1], 1.7);
        const [c, d] = cam.at(f[q * S], f[q * S + 1], 1.7);
        ctx.strokeStyle = color(p);
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.moveTo(a, b);
        ctx.lineTo(c, d);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else standing(ctx, cam, extra);
  }
  function drawLine() {
    const { ctx, w, h } = sheet($("line"));
    const pad = [12, 12, 26, 46];
    const span = tune ? STEPS : Math.max(45, Math.ceil((play ? play.end / 10 : 0) / 15) * 15);
    const X = (t) => pad[3] + ((w - pad[1] - pad[3]) * t) / span;
    const Y = (m) => pad[0] + (h - pad[0] - pad[2]) * (1 - m);
    ctx.font = `12px ${C.font}`;
    ctx.fillStyle = C.muted;
    ctx.textBaseline = "middle";
    ctx.textAlign = "right";
    for (const [m, text] of tune
      ? [
          [0, "0"],
          [0.5, "448"],
          [1, "896"],
        ]
      : [
          [0, "0"],
          [0.5, "½"],
          [1, "1"],
        ]) {
      ctx.fillText(text, pad[3] - 9, Y(m));
      ctx.strokeStyle = C.line;
      ctx.lineWidth = 1;
      ctx.setLineDash(m === 0.5 ? [4, 4] : []);
      ctx.beginPath();
      ctx.moveTo(pad[3], Y(m));
      ctx.lineTo(w - pad[1], Y(m));
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    const every = tune ? 200 : 15;
    for (let t = 0; t <= span; t += every) ctx.fillText(tune ? String(t) : t + " s", Math.min(X(t), w - 16), h - 6);
    if (tune) {
      for (const q of [0, 1]) {
        ctx.strokeStyle = q ? C.accent : C.gold;
        ctx.lineWidth = 2;
        ctx.beginPath();
        tune.path.forEach((L, i) => ctx.lineTo(X(i), Y(L[q] / LMAX)));
        ctx.stroke();
        const L = tune.path[tune.path.length - 1][q];
        ctx.fillStyle = q ? C.accent : C.gold;
        ctx.textAlign = "left";
        ctx.fillText(q ? "wall B" : "wall A", Math.min(X(tune.n) + 6, w - 48), Y(L / LMAX) + (L >= tune.path[tune.path.length - 1][1 - q] ? -8 : 17));
      }
      return;
    }
    if (!play) return;
    const trace = (line, until) => {
      ctx.beginPath();
      let last = null;
      for (const p of line) {
        if (p.t > until + 1e-9) break;
        if (last) ctx.lineTo(X(Math.max(last.t, p.from)), Y(last.m));
        ctx.lineTo(X(p.t), Y(p.m));
        last = p;
      }
      if (last && until < 1e6) ctx.lineTo(X(Math.max(last.t, until)), Y(last.m));
      ctx.stroke();
      return last;
    };
    ctx.lineJoin = "round";
    ctx.strokeStyle = C.muted;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.28;
    past.forEach((l) => trace(l, 1e9));
    ctx.globalAlpha = 1;
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 2.2;
    const last = trace(play.line, play.t);
    for (const d of play.deaths) {
      if (d.n / 10 > play.t) continue;
      const p = play.line.find((q) => q.jump && Math.abs(q.t - d.n / 10) < 1e-6);
      if (!p) continue;
      ctx.fillStyle = d.who < 5 ? C.clay : C.accent;
      ctx.beginPath();
      ctx.arc(X(p.t), Y(p.m), 4, 0, 7);
      ctx.fill();
    }
    if (last) {
      ctx.fillStyle = C.ink;
      ctx.beginPath();
      ctx.arc(X(Math.min(play.t, play.end / 10)), Y(last.m), 3, 0, 7);
      ctx.fill();
    }
  }
  const NOTE = $("note").textContent;
  function tell() {
    const c = $("caption");
    $("note").textContent = tune ? "The lengths of the two walls, step by step." : NOTE;
    if (tune) return (c.textContent = `Every step plays 20 rounds on each site and moves each wall a little. Step ${tune.n} of ${STEPS}.`);
    if (!play) return;
    const t = play.t;
    const n = Math.min(play.end, Math.floor(t * 10));
    const f = play.frames[n];
    let left = [0, 0];
    for (let i = 0; i < 10; i++) left[i < 5 ? 0 : 1] += f[i * S + 5];
    const where = play.site ? "B" : "A";
    if (play.done) {
      const why =
        play.winner === 1
          ? f[G + 2] >= 0
            ? "The bomb is defused. Blue wins."
            : "The attack on " + where + " is over. Blue wins."
          : left[1]
            ? "The bomb goes off. Brown wins."
            : "No defender is left. Brown wins.";
      c.textContent = why;
    } else if (f[G + 2] >= 0) c.textContent = `The bomb is down on ${where}. ${left[0]} against ${left[1]}.`;
    else c.textContent = `Brown attacks ${where}, ${left[0]} against ${left[1]}.`;
  }

  // ---------------------------------------------------------------- the clockwork
  let frame = 0;
  let clock = 0;
  let rest = 0;
  function tick(time) {
    frame = 0;
    const dt = Math.min(0.06, (time - clock) / 1000);
    clock = time;
    let busy = false;
    if (tune) busy = search(performance.now() + 14);
    else {
      const thinking = think(performance.now() + 9);
      const counting = !thinking || (play.ready > 6 && play.line[play.line.length - 1].t > play.t + 4) ? count(performance.now() + 7) : true;
      busy = thinking || counting;
      if (play && !play.done) {
        const known = play.ready < play.jobs.length ? play.jobs[play.ready].at / 10 - 0.05 : 1e9;
        const goal = calm.matches ? play.end / 10 : play.t + dt * s.pace;
        play.t = Math.max(play.t, Math.min(goal, known, play.end / 10));
        if (play.t >= play.end / 10 && !thinking) {
          play.done = true;
          rest = 2.2;
        }
        busy = true;
      } else if (play && !calm.matches) {
        rest -= dt;
        if (rest <= 0 && s.auto) deal();
        busy = busy || s.auto;
      }
      show();
    }
    tell();
    drawMap();
    drawLine();
    if (busy && s.seen) wake();
  }
  function wake() {
    if (frame || !s.seen) return;
    frame = requestAnimationFrame((t) => {
      if (t - clock > 200) clock = t - 16;
      tick(t);
    });
  }

  // ---------------------------------------------------------------- controls
  for (const [name, key] of [
    ["la", "la"],
    ["lb", "lb"],
  ])
    $(name).addEventListener("input", (e) => {
      if (tune) stop();
      const v = Number(e.target.value);
      const o = { la: s.la, lb: s.lb, [key]: v };
      walls2(o.la, o.lb);
    });
  function stop() {
    tune = null;
    $("tune").textContent = "Find the walls";
    $("tune").classList.remove("is-on");
  }
  root.querySelectorAll("[data-side]").forEach((b) =>
    b.addEventListener("click", () => {
      root.querySelectorAll("[data-side]").forEach((o) => {
        o.classList.toggle("is-on", o === b);
        o.setAttribute("aria-pressed", o === b);
      });
      s.side = Number(b.dataset.side);
      if (tune) return;
      deal();
      wake();
    })
  );
  $("next").addEventListener("click", () => {
    if (tune) {
      stop();
      return walls2(s.la, s.lb);
    }
    deal();
    wake();
  });
  $("tune").addEventListener("click", () => {
    if (tune) {
      stop();
      return walls2(s.la, s.lb);
    }
    tune = { L: [s.la, s.lb], n: 0, path: [[s.la, s.lb]] };
    $("tune").textContent = "Stop";
    $("tune").classList.add("is-on");
    wake();
  });
  s.auto = true;
  turnable($("map"), s, () => (drawMap(), wake()));
  new IntersectionObserver(([e]) => {
    s.seen = e.isIntersecting;
    if (s.seen) wake();
  }).observe(root);

  // ==================================================================== three things to turn, further down
  const views = [];
  function scene(id, view, draw) {
    const canvas = document.getElementById(id);
    if (!canvas) return;
    const go = () => {
      const a = sheet(canvas);
      if (a.w) draw(a, view);
    };
    turnable(canvas, view, go);
    views.push(go);
    go();
    return go;
  }

  // Where the variance is spent: towers on the map.
  scene("fair-towers", { yaw: -0.3, pitch: 0.75 }, ({ ctx, w, h }, view) => {
    const top = 17;
    const cam = camera(view, [0, 0, 0, F.W, F.H, 6, [70, 6, 6, 6], true], w, h, [36, 28, 0]);
    floor(ctx, cam, true);
    const max = Math.max(...DATA.towers.map((t) => t[2]));
    const extra = DATA.towers.map(([x, y, v]) => [
      cam.depth(x + 1, y + 1),
      () => {
        const t = v / max;
        const c = mix(mix(C.floor, C.accent, 0.35), C.clay, Math.min(1, t * 1.6));
        brick(ctx, cam, [x + 0.15, y + 0.15, x + 1.85, y + 1.85, 0, t * top], c, mix(c, "#000000", 0.28), mix(c, "#000000", 0.14));
      },
    ]);
    extra.push(...movable(ctx, cam, WALL.A, DATA.la), ...movable(ctx, cam, WALL.B, DATA.lb));
    standing(ctx, cam, extra, 1.1);
  });

  // How the line spreads out: for every second, how many rounds are at which height.
  scene("fair-land", { yaw: -0.72, pitch: 0.55 }, ({ ctx, w, h }, view) => {
    const land = DATA.land;
    const nt = land.length;
    const nb = land[0].length;
    const sx = 40 / nt;
    const sy = 26 / nb;
    const tall = 17;
    const cam = camera(view, [0, 0, 0, 40, 26, tall, [18, 34, 34, 34]], w, h, [20, 13, 0]);
    const { at } = cam;
    poly(ctx, [at(0, 0, 0), at(40, 0, 0), at(40, 26, 0), at(0, 26, 0)], C.floor);
    const list = [];
    land.forEach((row, i) =>
      row.forEach((v, j) => {
        if (v < 0.002) return;
        const m = (j + 0.5) / nb;
        const c = m < 0.5 ? mix(C.clay, C.muted, m * 1.5) : mix(C.muted, C.accent, 0.25 + (m - 0.5) * 1.5);
        list.push([
          cam.depth((i + 0.5) * sx, (j + 0.5) * sy),
          () =>
            brick(
              ctx,
              cam,
              [i * sx + 0.08, j * sy + 0.08, (i + 1) * sx - 0.08, (j + 1) * sy - 0.08, 0, Math.min(1, v) * tall],
              c,
              mix(c, "#000000", 0.28),
              mix(c, "#000000", 0.14)
            ),
        ]);
      })
    );
    list.sort((p, q) => q[0] - p[0]);
    list.forEach(([, d]) => d());
    label(ctx, cam, "0 s", 0, view, "t");
    label(ctx, cam, 1.5 * (nt - 1) + " s", 40, view, "t");
    label(ctx, cam, "0", 0, view, "m");
    label(ctx, cam, "½", 13, view, "m");
    label(ctx, cam, "1", 26, view, "m");
  });
  function label(ctx, cam, text, p, view, axis) {
    ctx.font = `12px ${C.font}`;
    ctx.fillStyle = C.muted;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    // Put it at the edge that is in front.
    const [x, y] = axis === "t" ? cam.at(p, cam.co > 0 ? -2.2 : 28.2, 0) : cam.at(cam.si > 0 ? -2.2 : 42.2, p, 0);
    ctx.fillText(text, x, y);
  }

  // The chance of the defenders above all pairs of walls.
  scene("fair-surface", { yaw: 0.62, pitch: 0.5 }, ({ ctx, w, h }, view) => {
    const n = DATA.pa.length - 1;
    const p = (i, j) => (DATA.pa[i] + DATA.pb[j]) / 2;
    const z = (v) => (v - 0.43) * 95;
    const cam = camera(view, [0, 0, 0, n, n, z(0.555), [14, 34, 36, 34]], w, h, [n / 2, n / 2, 0]);
    const { at } = cam;
    const list = [];
    const plane = z(0.5);
    const inner = (v) => (v > 0.5 ? mix(C.floor, C.accent, 0.35 + 9 * (v - 0.5)) : mix(C.floor, C.clay, 0.35 + 7 * (0.5 - v)));
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const c = (p(i, j) + p(i + 1, j) + p(i, j + 1) + p(i + 1, j + 1)) / 4;
        list.push([
          cam.depth(i + 0.5, j + 0.5),
          () => {
            const q = [
              [i, j],
              [i + 1, j],
              [i + 1, j + 1],
              [i, j + 1],
            ];
            poly(
              ctx,
              q.map(([a, b]) => at(a, b, z(p(a, b)))),
              inner(c),
              C.dark ? "#ffffff22" : "#17263a26"
            );
          },
        ]);
      }
    poly(ctx, [at(0, 0, 0), at(n, 0, 0), at(n, n, 0), at(0, n, 0)], C.floor, C.line);
    list.sort((a, b) => b[0] - a[0]);
    list.forEach(([, d]) => d());
    // The curve of maps that are fair on average, and the one map that is fair on both sites.
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 2.4;
    const line = [];
    for (let k = 0; k <= 140; k++) {
      const i = (k / 140) * n;
      const a = lerp(DATA.pa, i);
      let j = null;
      for (let q = 0; q < n; q++) {
        const [u, v] = [1 - a - DATA.pb[q], 1 - a - DATA.pb[q + 1]];
        if (u >= 0 && v <= 0 && u !== v) j = q + u / (u - v);
      }
      if (j !== null) line.push([i, j]);
    }
    ctx.beginPath();
    line.forEach(([i, j]) => ctx.lineTo(...at(i, j, plane)));
    ctx.stroke();
    const [x, y] = at(DATA.la, DATA.lb, plane);
    ctx.fillStyle = C.gold;
    ctx.strokeStyle = C.page;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, 6.5, 0, 7);
    ctx.fill();
    ctx.stroke();
    ctx.font = `12px ${C.font}`;
    ctx.fillStyle = C.muted;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const ends = [
      [0, "0"],
      [n, "896"],
    ];
    for (const [v, text] of ends) {
      ctx.fillText(text, ...at(v, cam.co > 0 ? -1 : n + 1, 0));
      ctx.fillText(text, ...at(cam.si > 0 ? -1 : n + 1, v, 0));
    }
    ctx.fillStyle = C.ink;
    ctx.fillText("wall A", ...at(n / 2, cam.co > 0 ? -1.4 : n + 1.4, 0));
    ctx.fillText("wall B", ...at(cam.si > 0 ? -1.5 : n + 1.5, n / 2, 0));
  });
  // Site A, and what one pillar does in each place.
  scene("fair-pillar", { yaw: 0.5, pitch: 0.62 }, ({ ctx, w, h }, view) => {
    const [x0, y0, x1, y1] = [50, 33, 68, 48];
    const z = (p) => Math.max(0.05, (p - 0.47) * 34);
    const cam = camera(view, [x0, y0 - 5, 0, x1, y1, z(0.7), [16, 20, 24, 20]], w, h, [59, 40, 0]);
    const { at } = cam;
    poly(ctx, [at(56, y0 - 5, 0), at(61, y0 - 5, 0), at(61, y0, 0), at(56, y0, 0)], C.floor, C.line);
    poly(ctx, [at(x0, y0, 0), at(x1, y0, 0), at(x1, y1, 0), at(x0, y1, 0)], mix(C.floor, C.gold, C.dark ? 0.2 : 0.16), C.line);
    const list = DATA.pillar.map(([x, y, p]) => [
      cam.depth(x + 1, y + 1),
      () => {
        const c = p < 0.5 ? C.clay : mix(mix(C.floor, C.accent, 0.3), C.accent, Math.min(1, (p - 0.5) / 0.16));
        brick(ctx, cam, [x + 0.12, y + 0.12, x + 1.88, y + 1.88, 0, z(p)], c, mix(c, "#000000", 0.28), mix(c, "#000000", 0.14));
      },
    ]);
    list.push([cam.depth(54, 44), () => brick(ctx, cam, [53, 43, 55, 45, 0, 0.9], C.top, C.sideA, C.sideB)]);
    list.sort((p, q) => q[0] - p[0]);
    list.forEach(([, d]) => d());
    ctx.font = `12px ${C.font}`;
    ctx.fillStyle = C.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("entrance", ...at(58.5, y0 - 3, 0));
  });
  // Attackers against defenders in the open: the chance that the defenders win, for one to five on each side.
  const skillOf = document.getElementById("fair-skill");
  if (skillOf) {
    const hold = (n, m, r) => {
      const h = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
      for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) h[i][j] = !i ? 1 : !j ? 0 : (r * j * h[i - 1][j] + i * h[i][j - 1]) / (r * j + i);
      return h;
    };
    const go = scene("fair-numbers", { yaw: 0.62, pitch: 0.55 }, ({ ctx, w, h }, view) => {
      const q = Number(skillOf.value) / 100;
      const win = hold(5, 5, q / (1 - q));
      const tall = 4.4;
      const cam = camera(view, [0, 0, 0, 5, 5, tall, [22, 40, 40, 40]], w, h, [2.5, 2.5, 0]);
      const { at } = cam;
      poly(ctx, [at(0, 0, 0), at(5, 0, 0), at(5, 5, 0), at(0, 5, 0)], C.floor, C.line);
      const list = [];
      for (let i = 1; i <= 5; i++)
        for (let j = 1; j <= 5; j++) {
          const p = win[i][j];
          const now = i === 4 && j === 2;
          const c = now ? C.wall : p < 0.5 ? mix(C.clay, C.floor, 0.75 * p) : mix(C.accent, C.floor, 0.75 * (1 - p));
          list.push([
            cam.depth(i - 0.5, j - 0.5),
            () =>
              brick(
                ctx,
                cam,
                [i - 0.92, j - 0.92, i - 0.08, j - 0.08, 0, Math.max(0.03, p) * tall],
                c,
                mix(c, "#000000", 0.28),
                mix(c, "#000000", 0.14)
              ),
          ]);
        }
      list.sort((a, b) => b[0] - a[0]);
      list.forEach(([, d]) => d());
      ctx.font = `12px ${C.font}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = C.muted;
      for (let k = 1; k <= 5; k++) {
        ctx.fillText(k, ...at(k - 0.5, cam.co > 0 ? -0.3 : 5.3, 0));
        ctx.fillText(k, ...at(cam.si > 0 ? -0.3 : 5.3, k - 0.5, 0));
      }
      ctx.fillStyle = C.ink;
      ctx.fillText("attackers", ...at(2.5, cam.co > 0 ? -0.85 : 5.85, 0));
      ctx.fillText("defenders", ...at(cam.si > 0 ? -0.95 : 5.95, 2.5, 0));
      document.getElementById("fair-skill-out").textContent = Math.round(100 * q) + "%";
      document.getElementById("fair-two").textContent = Math.round(100 * win[4][2]) + "%";
    });
    skillOf.addEventListener("input", go);
  }
  function lerp(list, x) {
    const i = Math.min(list.length - 2, Math.floor(x));
    return list[i] + (list[i + 1] - list[i]) * (x - i);
  }

  const again = () => {
    C = ink();
    drawMap();
    drawLine();
    views.forEach((go) => go());
  };
  new MutationObserver(again).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  let wide = innerWidth;
  addEventListener("resize", () => {
    if (innerWidth === wide) return;
    wide = innerWidth;
    again();
  });
  document.fonts && document.fonts.ready.then(again);
  walls2(DATA.la, DATA.lb);
})();
