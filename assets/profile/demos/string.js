// The contents of a page as a string at its left side. Every section is a knot, and a bead shows where you are.
// The string is a real one: it follows the wave equation, so it can be plucked.
(function () {
  const main = document.querySelector("main.demo-page");
  if (!main) return;
  const story = main.querySelector(".story");
  const widget = main.querySelector(".demo-widget");
  const heads = Array.from(main.querySelectorAll(".explanation h2"));
  const items = [];
  if (story) items.push({ name: "The story", target: story, chapters: Array.from(story.querySelectorAll("li")) });
  if (widget) items.push({ name: "Try it", target: widget });
  heads.forEach((h) => items.push({ name: h.textContent.trim(), target: h }));
  if (items.length < 3) return;
  items.forEach((item, i) => (item.target.id ||= `part-${i + 1}`));

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const REST = 34;
  const NODES = 96;
  const STEP = 1 / 720;
  const nav = document.createElement("nav");
  nav.className = "string-toc";
  nav.setAttribute("aria-label", "On this page");
  nav.innerHTML =
    '<canvas aria-hidden="true"></canvas><ol></ol><button type="button" class="string-sound" aria-pressed="false" aria-label="Sound of the string" title="Sound of the string">♪</button>';
  const [canvas, list, sound] = nav.children;
  items.forEach((item, i) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#" + item.target.id;
    a.textContent = item.name;
    a.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      visit(i);
    });
    li.append(a);
    list.append(li);
    item.link = a;
    (item.chapters || []).forEach((c, k) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "string-chapter";
      const title = c.querySelector("h2").textContent;
      b.setAttribute("aria-label", `Chapter ${k + 1}: ${title}`);
      b.innerHTML = `<span>${k + 1}. ${title}</span>`;
      b.addEventListener("click", () => {
        story.goTo && story.goTo(k);
        visit(i);
      });
      li.append(b);
      (item.dots ||= []).push({ button: b });
    });
  });
  document.body.append(nav);

  const u = new Float64Array(NODES);
  const v = new Float64Array(NODES);
  const state = {
    h: 0,
    now: -1,
    bead: 0,
    speed: 0,
    goal: 0,
    lock: -1,
    resting: 0,
    held: -1,
    mouse: null,
    before: null,
    chapter: 0,
    frame: 0,
    time: 0,
    left: 0,
    sound: false,
    colors: null,
  };

  function place() {
    const room = innerHeight - 120;
    const chapters = items[0].dots ? items[0].dots.length : 0;
    const need = (gap, dot) => 2 * gap + gap * (items.length - 1) + Math.max(0, chapters * dot + 16 - gap);
    const gap = Math.min(40, Math.max(27, (40 * room) / need(40, 13)));
    const dot = gap > 34 ? 13 : 10;
    const tall = items.map((item) => item.link.offsetHeight);
    let y = gap;
    items.forEach((item, i) => {
      item.y = y;
      item.link.parentElement.style.top = y + "px";
      (item.dots || []).forEach((d, k) => {
        d.y = y + 17 + k * dot;
        d.button.style.top = 17 + k * dot + "px";
        d.button.style.height = dot + "px";
      });
      const room = i + 1 < items.length ? Math.max(gap, (tall[i] + tall[i + 1]) / 2 + 1) : gap;
      y += i === 0 && chapters ? Math.max(room, chapters * dot + 26) : room;
    });
    state.h = y;
    nav.style.height = state.h + "px";
    const dpr = devicePixelRatio || 1;
    canvas.width = 2 * REST * dpr;
    canvas.height = state.h * dpr;
    canvas.style.width = 2 * REST + "px";
    canvas.style.height = state.h + "px";
    canvas.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
    follow(true);
  }

  // Where on the page are we? The reading line sits high in the window and sinks to its bottom edge at the end.
  function follow(jump) {
    const max = document.documentElement.scrollHeight - innerHeight;
    const end = Math.min(1, Math.max(0, (scrollY - (max - innerHeight * 0.8)) / (innerHeight * 0.8)));
    const line = scrollY + innerHeight * (0.3 + 0.7 * end);
    const tops = items.map((item) => item.target.getBoundingClientRect().top + scrollY);
    if (state.lock >= 0 && state.resting && Math.abs(scrollY - state.resting) > 5) state.lock = -1;
    let now = 0;
    tops.forEach((t, i) => t <= line && (now = i));
    let goal;
    if (line < tops[0]) goal = items[0].y;
    else {
      const next = now + 1 < items.length ? tops[now + 1] : max + innerHeight;
      const y2 = now + 1 < items.length ? items[now + 1].y : state.h;
      goal = items[now].y + (y2 - items[now].y) * Math.min(1, (line - tops[now]) / Math.max(1, next - tops[now]));
    }
    if (state.lock >= 0) {
      now = state.lock;
      goal = items[now].y;
    }
    state.goal = goal;
    if (jump || still.matches) state.bead = goal;
    if (now !== state.now) {
      state.now = now;
      items.forEach((item, i) => {
        item.link.classList.toggle("is-now", i === now);
        if (i === now) item.link.setAttribute("aria-current", "true");
        else item.link.removeAttribute("aria-current");
      });
    }
    wake();
  }

  function visit(i) {
    state.lock = i;
    state.resting = 0;
    pluck(items[i].y, 15);
    ring(items[i].y);
    const target = items[i].target;
    history.replaceState(null, "", "#" + target.id);
    scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + scrollY - 28), behavior: still.matches ? "auto" : "smooth" });
    follow();
    settle();
  }
  // Keep the chosen section marked until the page has come to rest and the reader moves on.
  let rest = 0;
  function settle() {
    clearTimeout(rest);
    rest = setTimeout(() => state.lock >= 0 && !state.resting && (state.resting = Math.max(1, scrollY)), 180);
  }

  const node = (y) => Math.min(NODES - 2, Math.max(1, Math.round((y / state.h) * (NODES - 1))));
  const at = (y) => {
    const s = Math.min(NODES - 1.001, Math.max(0, (y / state.h) * (NODES - 1)));
    const j = Math.floor(s);
    return u[j] + (u[j + 1] - u[j]) * (s - j);
  };
  // A pluck pulls the string into a corner and lets it go.
  function pluck(y, size) {
    if (still.matches) return;
    const j = node(y);
    for (let i = 0; i < NODES; i++) u[i] += size * (i <= j ? i / j : (NODES - 1 - i) / (NODES - 1 - j));
    wake();
  }

  function swing(dt) {
    const steps = Math.min(40, Math.round(dt / STEP));
    const pull = (0.86 / STEP) ** 2;
    const mouse = state.mouse;
    let lean = -1;
    if (mouse && state.held < 0 && mouse.x > REST + 12) {
      items.forEach((item) => Math.abs(item.y - mouse.y) < 15 && (lean = node(item.y)));
    }
    for (let s = 0; s < steps; s++) {
      for (let i = 1; i < NODES - 1; i++) {
        const bend = u[i - 1] - 2 * u[i] + u[i + 1];
        const drag = v[i - 1] - 2 * v[i] + v[i + 1];
        v[i] += (pull * bend - 3.2 * v[i] + 26 * drag) * STEP;
      }
      if (lean > 0) v[lean] += (7 - u[lean]) * 9000 * STEP;
      for (let i = 1; i < NODES - 1; i++) u[i] += v[i] * STEP;
      if (state.held > 0) {
        u[state.held] = mouse.x - REST;
        v[state.held] = 0;
      }
    }
    const last = state.bead;
    // The bead hangs on a soft spring and runs after the page.
    state.speed += ((state.goal - state.bead) * 190 - state.speed * 25) * dt;
    state.bead += state.speed * dt;
    items.forEach((item) => {
      if ((last - item.y) * (state.bead - item.y) < 0 && Math.abs(state.speed) > 12) {
        v[node(item.y)] += Math.sign(state.speed) * Math.min(900, 260 + Math.abs(state.speed));
        ring(item.y, 0.35);
      }
    });
  }

  function paint() {
    const ctx = canvas.getContext("2d");
    const css = getComputedStyle(document.documentElement);
    const c = (state.colors ||= Object.fromEntries(["accent", "line", "muted", "page"].map((k) => [k, css.getPropertyValue("--" + k).trim()])));
    const { h, bead } = state;
    ctx.clearRect(0, 0, 2 * REST, h);
    const trace = (from, to) => {
      ctx.beginPath();
      ctx.moveTo(REST + at(from), from);
      for (let y = from + 3; y < to; y += 3) ctx.lineTo(REST + at(y), y);
      ctx.lineTo(REST + at(to), to);
    };
    ctx.lineCap = "round";
    ctx.strokeStyle = c.line;
    ctx.lineWidth = 1.4;
    trace(0, h);
    ctx.stroke();
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 1.8;
    trace(0, Math.max(0.1, Math.min(h, bead)));
    ctx.stroke();
    // A blurred copy of the string where it moves fast, as the eye sees it.
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < NODES; i++) ctx.lineTo(REST - u[i], (i / (NODES - 1)) * h);
    ctx.stroke();
    ctx.globalAlpha = 1;
    const dot = (x, y, r, fill, stroke) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 7);
      ctx.fillStyle = fill;
      ctx.fill();
      if (!stroke) return;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    };
    dot(REST, 1.5, 1.5, c.line);
    dot(REST, h - 1.5, 1.5, c.line);
    items.forEach((item) => {
      const x = REST + at(item.y);
      const passed = item.y <= bead + 1;
      dot(x, item.y, 3.6, passed ? c.accent : c.page, passed ? c.accent : c.muted);
      (item.dots || []).forEach((d, k) =>
        dot(x - 13 + at(d.y) - at(item.y), d.y + 6, k === state.chapter ? 3 : 1.7, k === state.chapter ? c.accent : c.muted)
      );
    });
    // The bead gets longer when it runs.
    const x = REST + at(bead);
    const fast = Math.min(7, Math.abs(state.speed) / 90);
    ctx.globalAlpha = 0.07;
    for (let r = 17; r > 7; r -= 2.5) dot(x, bead, r, c.accent);
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.ellipse(x, bead, 6.2 - fast * 0.28, 6.2 + fast, 0, 0, 7);
    ctx.fillStyle = c.accent;
    ctx.fill();
    dot(x, bead, 2, c.page);

    // The names ride on the string, and the ones near the pointer come forward.
    const { mouse } = state;
    items.forEach((item) => {
      const near = mouse ? Math.exp(-(((mouse.y - item.y) / 38) ** 2)) : 0;
      // The site's minifier breaks calc() with variables, so the arithmetic is done here.
      item.link.style.setProperty("--tint", (100 * near).toFixed(1) + "%");
      item.link.style.setProperty("--dim", (0.82 + 0.18 * near).toFixed(3));
      item.link.style.setProperty("--pop", Math.min(1, Math.max(0, 20 * near - 14.4)).toFixed(3));
      item.link.style.transform = `translate(${(at(item.y) * 0.7 + near * 3).toFixed(2)}px, -50%)`;
    });
  }

  function wake() {
    if (!state.frame) {
      state.time = performance.now();
      state.frame = requestAnimationFrame(tick);
    }
  }
  function tick(time) {
    state.frame = 0;
    const dt = Math.min(0.05, Math.max(0.001, (time - state.time) / 1000));
    state.time = time;
    if (still.matches) return paint();
    swing(dt);
    paint();
    let energy = Math.abs(state.goal - state.bead) + Math.abs(state.speed) / 20;
    for (let i = 0; i < NODES; i++) energy = Math.max(energy, Math.abs(u[i]), Math.abs(v[i]) / 60);
    if (energy > 0.05 || state.mouse) state.frame = requestAnimationFrame(tick);
    else {
      u.fill(0);
      v.fill(0);
      paint();
    }
  }

  // A pointer that crosses the string takes it along until it slips off.
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !state.h) return;
    const box = canvas.getBoundingClientRect();
    if (!box.width) return;
    const p = { x: e.clientX - box.left, y: e.clientY - box.top };
    const inside = p.x > -30 && p.y > -20 && p.y < state.h + 20 && (p.x < 2 * REST + 6 || nav.contains(e.target));
    const old = state.before;
    state.before = p;
    if (!inside) {
      if (state.held > 0) ring((state.held / (NODES - 1)) * state.h);
      state.held = -1;
      if (state.mouse) {
        state.mouse = null;
        wake();
      }
      return;
    }
    state.mouse = p;
    const off = p.x - REST;
    if (state.held < 0 && old && !still.matches && p.y > 8 && p.y < state.h - 8 && (old.x - REST) * off <= 0 && old.x !== p.x) state.held = node(p.y);
    if (state.held > 0) {
      if (Math.abs(off) > 24) {
        ring(p.y);
        state.held = -1;
      } else state.held = node(p.y);
    }
    wake();
  });
  document.documentElement.addEventListener("pointerleave", () => {
    state.mouse = null;
    state.held = -1;
    wake();
  });

  // The sound is a plucked string too: noise that runs round in a loop and loses its high notes (Karplus and Strong, 1983).
  let audio = null;
  function ring(y, strength = 1) {
    if (!state.sound) return;
    audio ||= new AudioContext();
    if (audio.state === "suspended") audio.resume();
    const scale = [0, 2, 4, 7, 9];
    const k = Math.round((1 - y / state.h) * 12);
    const tone = 196 * 2 ** ((12 * Math.floor(k / 5) + scale[k % 5]) / 12);
    const rate = audio.sampleRate;
    const loop = Math.round(rate / tone);
    const buffer = audio.createBuffer(1, rate * 1.6, rate);
    const out = buffer.getChannelData(0);
    for (let i = 0; i < out.length; i++)
      out[i] = i < loop ? Math.random() * 2 - 1 : 0.498 * (out[i - loop] + out[i - loop + 1 > 0 ? i - loop + 1 : 0]);
    const source = audio.createBufferSource();
    const soft = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.buffer = buffer;
    soft.type = "lowpass";
    soft.frequency.value = 1800;
    gain.gain.value = 0.16 * strength;
    source.connect(soft).connect(gain).connect(audio.destination);
    source.start();
  }
  function setSound(on) {
    state.sound = on;
    sound.setAttribute("aria-pressed", String(on));
    try {
      localStorage.setItem("string-sound", on ? "1" : "");
    } catch {}
  }
  sound.addEventListener("click", () => {
    setSound(!state.sound);
    pluck(state.h * 0.6, 14);
    ring(state.h * 0.6);
  });
  try {
    if (localStorage.getItem("string-sound")) setSound(true);
  } catch {}

  const showChapter = (k) => {
    state.chapter = k;
    (items[0].dots || []).forEach((d, i) => d.button.classList.toggle("is-now", i === k));
    wake();
  };
  if (story) {
    story.addEventListener("chapter", (e) => {
      showChapter(e.detail);
      pluck(items[0].dots[e.detail].y, -7);
    });
    showChapter(0);
  }
  addEventListener("scroll", () => (follow(), settle()), { passive: true });
  addEventListener("resize", place);
  new ResizeObserver(() => follow()).observe(main);
  new MutationObserver(() => {
    state.colors = null;
    wake();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  place();
  document.fonts.ready.then(() => {
    place();
    pluck(state.h * 0.45, 9);
  });
})();
