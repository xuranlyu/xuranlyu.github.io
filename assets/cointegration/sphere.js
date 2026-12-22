// Three simulated prices, and the sphere of all hedges coloured by the generalised Rayleigh quotient of the Johansen problem.
(() => {
  const root = document.getElementById("sphere-lab");
  if (!root) return;
  const $ = (s) => root.querySelector(s);
  const T = 200;
  const canvas = $("canvas");
  const plot = $("svg");
  const NAMES = { df: "Fixed", eg1: "EG 1", eg2: "EG 2", top: "Johansen", yours: "Yours" };
  let mode = "coint";
  let seed = 42;
  let chosen = "top";
  let data = null;
  let [yaw, pitch] = [-0.65, 0.38];

  const dice = (a) => () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const normal = (r) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

  // ---------------------------------------------------------------- matrices of size three
  const I = [0, 1, 2];
  const make = (f) => I.map((i) => I.map((j) => f(i, j)));
  const times = (A, B) => make((i, j) => A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j]);
  const flip = (A) => make((i, j) => A[j][i]);
  const on = (A, v) => I.map((i) => A[i][0] * v[0] + A[i][1] * v[1] + A[i][2] * v[2]);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  function inverse(A) {
    const rows = [cross(A[1], A[2]), cross(A[2], A[0]), cross(A[0], A[1])];
    const d = dot(A[0], rows[0]);
    return make((i, j) => rows[j][i] / d);
  }
  function unit(c) {
    const s = (c[0] < -1e-9 ? -1 : 1) / Math.hypot(...c);
    return c.map((x) => x * s);
  }

  // ---------------------------------------------------------------- prices, moments and the four hedges
  function simulate() {
    const r = dice(seed + (mode === "coint" ? 101 : 997));
    const X = [[0, 0, 0]];
    let [f, g, z] = [0, 0, 0];
    for (let t = 1; t <= T; t++) {
      const e = [normal(r), normal(r), normal(r)];
      if (mode === "coint") {
        f += e[0];
        g += 0.25 * e[0] + e[1];
        z = 0.58 * z + 1.35 * e[2] + 0.35 * e[0];
        X.push([0.85 * f + 0.55 * g + z, f, g]);
      } else X.push(X[t - 1].map((x, j) => x + e[j]));
    }
    const centred = (rows) => {
      const m = I.map((j) => rows.reduce((s, x) => s + x[j], 0) / rows.length);
      return rows.map((x) => x.map((v, j) => v - m[j]));
    };
    const moment = (A, B) => make((i, j) => A.reduce((s, a, t) => s + a[i] * B[t][j], 0) / A.length);
    const D = centred(X.slice(1).map((x, t) => x.map((v, j) => v - X[t][j])));
    const L = centred(X.slice(0, T));
    const Y = centred(X);
    const [S00, S11, S01, G] = [moment(D, D), moment(L, L), moment(D, L), moment(Y, Y)];
    const H = times(flip(S01), times(inverse(S00), S01));

    // The top of the hill: apply S11⁻¹ H again and again.
    const step = times(inverse(S11), H);
    let c = [0.6, -0.5, -0.4];
    for (let k = 0; k < 4000; k++) {
      const next = unit(on(step, c));
      const moved = Math.hypot(...next.map((x, j) => x - c[j]));
      c = next;
      if (moved < 1e-13) break;
    }
    // Least squares in levels, price k on the other two, is the row k of the inverse moment matrix.
    const least = inverse(G);
    data = { Y, S00, S11, S01, H, hedges: { df: unit([1, -1, 0]), eg1: unit(least[0]), eg2: unit(least[1]), top: c } };
    data.peak = look(c).best;
  }
  function look(c) {
    const a = dot(c, on(data.S11, c));
    const q = dot(c, on(data.S01, c)) / Math.sqrt(dot(c, on(data.S00, c)) * a);
    return { own: q * q, best: dot(c, on(data.H, c)) / a, tau: (Math.sqrt(T - 2) * q) / Math.sqrt(1 - q * q) };
  }

  // ---------------------------------------------------------------- the sphere
  const turn = (p) => {
    const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
    const x = cy * p[0] + sy * p[2];
    const z = -sy * p[0] + cy * p[2];
    return [x, cp * p[1] - sp * z, sp * p[1] + cp * z];
  };
  const back = (q) => {
    const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
    const y = cp * q[1] + sp * q[2];
    const z = -sp * q[1] + cp * q[2];
    return [cy * q[0] - sy * z, y, sy * q[0] + cy * z];
  };
  const RAMP = [
    [52, 60, 140],
    [31, 130, 142],
    [70, 184, 118],
    [250, 196, 62],
  ];
  let size = { w: 320, h: 300, R: 120 };
  function draw(quick) {
    const w = canvas.clientWidth || 320;
    const h = Math.round(Math.min(330, w * 0.92));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const R = Math.min(w, h) * 0.41;
    size = { w, h, R };
    canvas.style.height = h + "px";
    const [W, Hh] = [Math.round(w * dpr), Math.round(h * dpr)];
    if (canvas.width !== W || canvas.height !== Hh) [canvas.width, canvas.height] = [W, Hh];
    const g = canvas.getContext("2d");
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, W, Hh);
    // One colour for each point of the picture. Coarser while it turns.
    const fine = quick ? Math.max(1, dpr / 2) : dpr;
    const n = Math.ceil(2 * R * fine) + 2;
    const image = new ImageData(n, n);
    const band = new Int8Array(n * n).fill(-1);
    const { H, S11, peak } = data;
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const x = (i + 0.5 - n / 2) / (R * fine);
        const y = -(j + 0.5 - n / 2) / (R * fine);
        const rr = x * x + y * y;
        if (rr > 1.02) continue;
        const z = Math.sqrt(Math.max(0, 1 - rr));
        const [a, b, c] = back([x, y, z]);
        const top = H[0][0] * a * a + H[1][1] * b * b + H[2][2] * c * c + 2 * (H[0][1] * a * b + H[0][2] * a * c + H[1][2] * b * c);
        const low = S11[0][0] * a * a + S11[1][1] * b * b + S11[2][2] * c * c + 2 * (S11[0][1] * a * b + S11[0][2] * a * c + S11[1][2] * b * c);
        const v = Math.min(1, Math.max(0, top / low / peak));
        const s = v * 3;
        const k = Math.min(2, Math.floor(s));
        const light = 0.66 + 0.34 * Math.max(0, -0.35 * x + 0.45 * y + 0.82 * z);
        const at = 4 * (j * n + i);
        for (let q = 0; q < 3; q++) image.data[at + q] = (RAMP[k][q] + (s - k) * (RAMP[k + 1][q] - RAMP[k][q])) * light;
        image.data[at + 3] = 255 * Math.min(1, Math.max(0, (1 - Math.sqrt(rr)) * R * fine + 0.5));
        band[j * n + i] = Math.floor(v * 5);
      }
    // Lines of equal height, like on a map.
    for (let j = 0; j < n - 1; j++)
      for (let i = 0; i < n - 1; i++) {
        const b = band[j * n + i];
        const [r, d] = [band[j * n + i + 1], band[(j + 1) * n + i]];
        if (b < 0 || r < 0 || d < 0 || (b === r && b === d)) continue;
        for (let q = 0; q < 3; q++) image.data[4 * (j * n + i) + q] = image.data[4 * (j * n + i) + q] * 0.62 + 97;
      }
    const layer = document.createElement("canvas");
    layer.width = layer.height = n;
    layer.getContext("2d").putImageData(image, 0, 0);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.drawImage(layer, w / 2 - n / fine / 2, h / 2 - n / fine / 2, n / fine, n / fine);

    const css = getComputedStyle(canvas);
    const ink = css.getPropertyValue("--ink").trim();
    g.font = "12px " + css.fontFamily;
    g.textAlign = "center";
    g.textBaseline = "middle";
    I.forEach((k) => {
      const tip = turn(I.map((i) => (i === k ? 1 : 0)));
      if (tip[2] < -0.25) return;
      const [x, y] = [w / 2 + R * tip[0], h / 2 - R * tip[1]];
      g.strokeStyle = g.fillStyle = ink;
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + R * 0.13 * tip[0], y - R * 0.13 * tip[1]);
      g.stroke();
      if (Math.hypot(tip[0], tip[1]) > 0.35) g.fillText(["c₁", "c₂", "c₃"][k], x + R * 0.22 * tip[0], y - R * 0.22 * tip[1]);
    });
    const spots = Object.keys(data.hedges)
      .map((key) => {
        let p = turn(data.hedges[key]);
        if (p[2] < 0) p = p.map((v) => -v);
        return { key, x: w / 2 + R * p[0], y: h / 2 - R * p[1] };
      })
      .sort((a, b) => a.y - b.y);
    g.textAlign = "left";
    let taken = [];
    // The chosen hedge comes last, so that no other point hides it.
    spots.sort((a, b) => (a.key === chosen) - (b.key === chosen));
    for (const { key, x, y } of spots) {
      const own = key === chosen;
      g.beginPath();
      g.arc(x, y, own ? 6.5 : 4.5, 0, 2 * Math.PI);
      g.fillStyle = own ? "#ac481a" : "#fff";
      g.fill();
      g.lineWidth = own ? 2.2 : 1.6;
      g.strokeStyle = own ? "#fff" : "#1b2436";
      g.stroke();
      g.font = `${own ? 600 : 500} 12px ${css.fontFamily}`;
      const wide = g.measureText(NAMES[key]).width;
      const left = x + 11 + wide > w - 2;
      const tx = left ? x - 11 - wide : x + 11;
      let ty = y;
      while (taken.some((b) => Math.abs(b.y - ty) < 14 && tx < b.x + b.w + 4 && b.x < tx + wide + 4)) ty += 3;
      taken.push({ x: tx, y: ty, w: wide });
      g.lineWidth = 3.4;
      g.lineJoin = "round";
      g.strokeStyle = "rgba(16, 22, 36, 0.78)";
      g.strokeText(NAMES[key], tx, ty);
      g.fillStyle = "#fff";
      g.fillText(NAMES[key], tx, ty);
    }
  }
  function face(c) {
    if (turn(c)[2] < 0) c = c.map((v) => -v);
    yaw = Math.atan2(-c[0], c[2]);
    pitch = Math.max(-1.1, Math.min(1.1, Math.atan2(c[1], Math.hypot(c[0], c[2])) * 0.65));
  }

  // ---------------------------------------------------------------- numbers and the spread
  const n2 = (v) => v.toFixed(2).replace("-", "−");
  function read() {
    const c = data.hedges[chosen];
    $("tbody").innerHTML = Object.keys(NAMES)
      .map((key) => {
        const h = data.hedges[key];
        const v = h && look(h);
        const cell = (s, cls = "") => `<td${cls && ` class="${cls}"`}>${s}</td>`;
        return (
          `<tr><th scope="row"><button type="button" data-hedge="${key}" aria-pressed="${key === chosen}"${h ? "" : " disabled"}>${NAMES[key]}</button></th>` +
          (h
            ? cell(n2(v.tau), v.tau < -2.87 ? "rejected" : "") + cell(v.own.toFixed(3)) + cell(v.best.toFixed(3))
            : cell("tap the sphere").replace("<td", '<td colspan="3"')) +
          "</tr>"
        );
      })
      .join("");
    const z = data.Y.map((x) => dot(x, c));
    const sd = Math.sqrt(z.reduce((s, v) => s + v * v, 0) / z.length);
    let crossings = 0;
    for (let t = 1; t < z.length; t++) crossings += z[t - 1] <= 0 !== z[t] <= 0;
    const w = Math.max(260, plot.clientWidth || 320);
    const h = 132;
    const X = (t) => 22 + (t / T) * (w - 24);
    const Y = (v) => h / 2 - (Math.max(-3.3, Math.min(3.3, v)) / 3.3) * (h / 2 - 6);
    plot.setAttribute("viewBox", `0 0 ${w} ${h}`);
    plot.style.height = h + "px";
    plot.innerHTML =
      [2, 0, -2]
        .map(
          (v) =>
            `<path d="M22 ${Y(v)}H${w - 2}" fill="none" stroke="var(--line)"${v ? ' stroke-dasharray="4 4"' : ""}/><text x="0" y="${Y(v) + 4}">${n2(v).replace(".00", "")}</text>`
        )
        .join("") +
      `<path d="M${z.map((v, t) => X(t).toFixed(1) + " " + Y(v / sd).toFixed(1)).join("L")}" fill="none" stroke="var(--clay)" stroke-width="1.6" stroke-linejoin="round"/>`;
    $(".weights").textContent = `Spread for c = (${c.map(n2).join(", ")}), scaled to variance 1. It crosses its mean ${crossings} times.`;
    $(".peak").textContent = data.peak.toFixed(3);
    root.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
  }
  function show() {
    draw();
    read();
  }
  function fresh() {
    simulate();
    if (chosen === "yours") chosen = "top";
    face(data.hedges.top);
    show();
  }

  // ---------------------------------------------------------------- hands
  let grab = null;
  let frame = 0;
  const later = (quick) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => draw(quick));
  };
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    grab = { x: e.clientX, y: e.clientY, moved: false };
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!grab) return;
    const [dx, dy] = [e.clientX - grab.x, e.clientY - grab.y];
    if (!grab.moved && Math.hypot(dx, dy) < 4) return;
    grab = { x: e.clientX, y: e.clientY, moved: true };
    yaw += dx * 0.011;
    pitch = Math.max(-1.35, Math.min(1.35, pitch + dy * 0.011));
    later(true);
  });
  const drop = (e) => {
    if (!grab) return;
    const tapped = !grab.moved && e.type === "pointerup";
    grab = null;
    if (!tapped) return later();
    const b = canvas.getBoundingClientRect();
    const x = (e.clientX - b.left - size.w / 2) / size.R;
    const y = -(e.clientY - b.top - size.h / 2) / size.R;
    if (x * x + y * y > 1) return;
    data.hedges.yours = unit(back([x, y, Math.sqrt(1 - x * x - y * y)]));
    chosen = "yours";
    show();
  };
  canvas.addEventListener("pointerup", drop);
  canvas.addEventListener("pointercancel", drop);
  canvas.addEventListener("keydown", (e) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!d) return;
    e.preventDefault();
    yaw += d[0] * 0.12;
    pitch = Math.max(-1.35, Math.min(1.35, pitch + d[1] * 0.12));
    later();
  });
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.mode) {
      mode = b.dataset.mode;
      fresh();
    } else if (b.dataset.hedge) {
      chosen = b.dataset.hedge;
      face(data.hedges[chosen]);
      show();
      root.querySelector(`[data-hedge="${chosen}"]`).focus({ preventScroll: true });
    } else if (b.classList.contains("again")) {
      seed += 17;
      fresh();
    }
  });
  new ResizeObserver(() => data && show()).observe(root);
  new MutationObserver(() => data && show()).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  root.hidden = false;
  fresh();
})();
