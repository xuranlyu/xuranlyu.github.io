// Lets bath toys drift through the Markov chain of the ocean's drifting buoys.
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

  const root = document.getElementById("ducks-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const TOYS = 28800;
  const [WEST, SOUTH, NORTH, STRETCH] = [20, -68, 71, 1.25];
  const SPILL = [44.7, 178.1];
  const SITKA = [57.05, -135.33];
  const PATCHES = [
    [32.5, -140],
    [-30, -100],
    [29.5, -44],
    [-30, -15],
    [-30, 73],
  ];
  const state = { sea: null, start: "spill", place: SPILL, k: 0, v: null, clean: null, visited: 0, saved: [], playing: 0 };
  const mod = (x) => (((x - WEST) % 360) + 360) % 360;
  const far = ([a, b], lat, lon) => {
    const q = Math.PI / 180;
    return 6371 * Math.acos(Math.min(1, Math.sin(a * q) * Math.sin(lat * q) + Math.cos(a * q) * Math.cos(lat * q) * Math.cos((b - lon) * q)));
  };

  // The file: numbers of cells and of links, then positions, targets, links per cell, chances on a log scale, areas.
  function unpack(buffer) {
    const [n, m] = new Uint32Array(buffer, 0, 2);
    let o = 8;
    const take = (Type, k) => {
      const x = new Type(buffer.slice(o, o + k * Type.BYTES_PER_ELEMENT));
      o += k * Type.BYTES_PER_ELEMENT;
      return x;
    };
    const lat = Float32Array.from(take(Int16Array, n), (x) => x / 100);
    const lon = Float32Array.from(take(Int16Array, n), (x) => x / 100);
    const to = take(Uint16Array, m);
    const links = take(Uint8Array, n);
    const chance = Float32Array.from(take(Uint8Array, m), (q) => 0.004 * 250 ** (q / 255));
    const area = Float64Array.from(take(Uint8Array, n));
    const total = area.reduce((a, b) => a + b, 0);
    for (let i = 0, e = 0; i < n; i++) {
      let sum = 0;
      for (let j = 0; j < links[i]; j++) sum += chance[e + j];
      for (let j = 0; j < links[i]; j++) chance[e + j] /= sum;
      e += links[i];
    }
    const near = [];
    const patch = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      if (far(SITKA, lat[i], lon[i]) < 300) near.push(i);
      if (PATCHES.some((c) => far(c, lat[i], lon[i]) < 1500)) patch[i] = 1;
    }
    return { n, lat, lon, to, links, chance, share: area.map((a) => a / total), near, patch };
  }

  // Five days pass: every cell sends its toys to the cells that real buoys went to from there.
  function drift(v) {
    const { n, to, links, chance } = state.sea;
    const out = new Float64Array(n);
    for (let i = 0, e = 0; i < n; i++) {
      const x = v[i];
      const end = e + links[i];
      if (x > 1e-12) for (; e < end; e++) out[to[e]] += x * chance[e];
      e = end;
    }
    return out;
  }
  function begin() {
    const { n, lat, lon, share } = state.sea;
    let v = new Float64Array(n);
    if (state.start === "even") v = share.slice();
    else {
      let best = [Infinity, 0];
      for (let i = 0; i < n; i++) {
        const d = far(state.place, lat[i], lon[i]);
        if (d < best[0]) best = [d, i];
      }
      v[best[1]] = 1;
    }
    Object.assign(state, { k: 0, v, clean: v.slice(), visited: 0 });
    state.saved = [{ k: 0, v, clean: state.clean, visited: 0 }];
  }
  function go(k) {
    if (k < state.k) Object.assign(state, state.saved.filter((s) => s.k <= k).pop());
    while (state.k < k) {
      state.v = drift(state.v);
      if (state.start === "spill") {
        state.clean = drift(state.clean);
        state.sea.near.forEach((i) => {
          state.visited += state.clean[i];
          state.clean[i] = 0;
        });
      }
      state.k++;
      if (state.k % 73 === 0 && state.k > state.saved[state.saved.length - 1].k)
        state.saved.push({ k: state.k, v: state.v, clean: state.clean.slice(), visited: state.visited });
    }
  }

  // For each spot of the picture, the nearest cell.
  const [GW, GH] = [720, Math.round((NORTH - SOUTH) * 2 * STRETCH)];
  function grid() {
    const { n, lat, lon } = state.sea;
    const cell = new Int32Array(GW * GH).fill(-1);
    const gap = new Float32Array(GW * GH).fill(1.15);
    for (let i = 0; i < n; i++) {
      const [x, y] = [mod(lon[i]) * 2, (NORTH - lat[i]) * 2 * STRETCH];
      const thin = Math.max(0.17, Math.cos((lat[i] * Math.PI) / 180));
      const [rx, ry] = [2.3 / thin, 2.3 * STRETCH];
      for (let b = Math.max(0, Math.ceil(y - ry)); b <= Math.min(GH - 1, y + ry); b++)
        for (let a = Math.ceil(x - rx); a <= x + rx; a++) {
          const d = ((a - x) / rx) ** 2 + ((b - y) / ry) ** 2;
          const j = b * GW + ((a + GW) % GW);
          if (d < gap[j]) {
            gap[j] = d;
            cell[j] = i;
          }
        }
    }
    return cell;
  }

  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  function ramp(dark) {
    const stops = (dark ? ["#17232b", "#1f4f63", "#3f93a8", "#a9dfd6", "#fff3c9"] : ["#eef4f6", "#b9d9e2", "#5ba3ba", "#1d5c7c", "#0b2338"]).map(rgb);
    return Array.from({ length: 256 }, (_, i) => {
      const x = (i / 255) * (stops.length - 1);
      const k = Math.min(stops.length - 2, Math.floor(x));
      return stops[k].map((a, j) => a + (stops[k + 1][j] - a) * (x - k));
    });
  }

  function map() {
    const canvas = $("map");
    canvas.dataset.h = Math.round((canvas.clientWidth * GH) / GW);
    const { ctx, w, h } = setup(canvas);
    const c = colors();
    if (!state.paint) {
      state.paint = document.createElement("canvas");
      state.paint.width = GW;
      state.paint.height = GH;
    }
    const g = state.paint.getContext("2d");
    const image = g.createImageData(GW, GH);
    const table = ramp(c.dark);
    // One colour per cell, from a tenth of a toy to 300 toys, in equal steps of the logarithm.
    const shade = Uint8Array.from(state.v, (x) => Math.max(0, Math.min(255, (255 * Math.log((x * TOYS) / 0.1)) / Math.log(3000))));
    state.cell.forEach((i, j) => {
      if (i < 0) return;
      const t = table[shade[i]];
      image.data[4 * j] = t[0];
      image.data[4 * j + 1] = t[1];
      image.data[4 * j + 2] = t[2];
      image.data[4 * j + 3] = 255;
    });
    g.putImageData(image, 0, 0);
    ctx.fillStyle = c.dark ? "#10181d" : "#f7f9fa";
    ctx.fillRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(state.paint, 0, 0, w, h);

    const X = (lon) => (mod(lon) / 360) * w;
    const Y = (lat) => ((NORTH - lat) / (NORTH - SOUTH)) * h;
    ctx.fillStyle = c.dark ? "#3a4042" : "#cfccc2";
    [-360, 0, 360].forEach((turn) => {
      ctx.beginPath();
      state.land.forEach((ring) => {
        for (let i = 0; i < ring.length; i += 2) {
          const [x, y] = [((ring[i] + turn - WEST) / 360) * w, Y(ring[i + 1])];
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.closePath();
      });
      ctx.fill("evenodd");
    });

    const mark = (lat, lon, name, side) => {
      ctx.beginPath();
      ctx.arc(X(lon), Y(lat), 4, 0, 7);
      ctx.fillStyle = c.clay;
      ctx.fill();
      ctx.strokeStyle = c.page;
      ctx.stroke();
      if (!name) return;
      ctx.textAlign = side < 0 ? "right" : "left";
      ctx.lineWidth = 3;
      ctx.strokeText(name, X(lon) + side * 8, Y(lat) + 4);
      ctx.fillStyle = c.ink;
      ctx.fillText(name, X(lon) + side * 8, Y(lat) + 4);
      ctx.lineWidth = 1;
    };
    if (state.start === "even") {
      ctx.strokeStyle = c.clay;
      ctx.lineWidth = 1.4;
      PATCHES.forEach(([lat, lon]) => {
        const ry = ((1500 / 111.2) * h) / (NORTH - SOUTH);
        ctx.beginPath();
        ctx.ellipse(X(lon), Y(lat), ((1500 / 111.2 / Math.cos((lat * Math.PI) / 180)) * w) / 360, ry, 0, 0, 7);
        ctx.stroke();
      });
    } else {
      mark(...state.place, state.start === "spill" ? "the spill" : "", -1);
      if (state.start === "spill") mark(...SITKA, "Sitka", 1);
    }
  }

  function when(k) {
    const months = Math.round(k / 6.0833);
    if (months < 1) return `${k * 5} days`;
    if (months < 24) return months === 1 ? "1 month" : `${months} months`;
    return `${(k / 73).toFixed(1)} years`;
  }
  function redraw() {
    if (!state.v) return;
    map();
    const { patch } = state.sea;
    let inside = 0;
    state.v.forEach((x, i) => patch[i] && (inside += x));
    $("steps-out").textContent = when(state.k);
    $("inside").textContent = (100 * inside).toFixed(0) + "%";
    const seen = state.visited * 100;
    $("visited").textContent =
      state.start !== "spill" ? "–" : seen === 0 || seen < 0.1 ? "none" : (seen < 10 ? seen.toFixed(1) : seen.toFixed(0)) + "%";
    root.querySelectorAll("[data-start]").forEach((b) => {
      const on = b.dataset.start === state.start;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  function stop() {
    cancelAnimationFrame(state.playing);
    state.playing = 0;
    $("play").textContent = "Let it drift";
  }
  const move = (k) => {
    go(k);
    redraw();
  };
  $("steps").addEventListener("input", () => {
    if (!state.v) return;
    stop();
    move(Math.round(Number($("steps").value)));
  });
  $("play").addEventListener("click", () => {
    if (state.playing || !state.v) return stop();
    if (state.k >= 730) move(0);
    $("play").textContent = "Stop";
    const step = () => {
      move(Math.min(730, state.k + 2));
      $("steps").value = state.k;
      if (state.k >= 730) return stop();
      state.playing = requestAnimationFrame(step);
    };
    state.playing = requestAnimationFrame(step);
  });
  function restart(start, place) {
    const k = state.k;
    Object.assign(state, { start, place });
    begin();
    move(k);
  }
  root.querySelectorAll("[data-start]").forEach((b) => b.addEventListener("click", () => state.sea && restart(b.dataset.start, SPILL)));
  $("map").addEventListener("click", (e) => {
    if (!state.v) return;
    const box = $("map").getBoundingClientRect();
    const lon = WEST + ((e.clientX - box.left) / box.width) * 360;
    const lat = NORTH - ((e.clientY - box.top) / box.height) * (NORTH - SOUTH);
    restart("point", [lat, lon > 180 ? lon - 360 : lon]);
  });

  const get = (name, how) => fetch(root.dataset.base + name).then((r) => (r.ok ? r[how]() : Promise.reject()));
  Promise.all([get("drift.bin", "arrayBuffer"), get("land.json", "json")])
    .then(([buffer, land]) => {
      state.sea = unpack(buffer);
      // Coastlines that cross the date line jump from 180 to -180. Undo the jumps.
      land.forEach((ring) => {
        for (let i = 2; i < ring.length; i += 2) ring[i] -= 360 * Math.round((ring[i] - ring[i - 2]) / 360);
        // A ring that starts just east of the date line ends up a whole turn away, so bring it back.
        let mean = 0;
        for (let i = 0; i < ring.length; i += 2) mean += (2 * ring[i]) / ring.length;
        for (let i = 0; i < ring.length; i += 2) ring[i] -= 360 * Math.round(mean / 360);
      });
      state.land = land;
      state.cell = grid();
      begin();
      $("status").textContent = "";
      onRedraw(redraw);
      redraw();
    })
    .catch(() => ($("status").textContent = "The buoy data did not load."));
})();
