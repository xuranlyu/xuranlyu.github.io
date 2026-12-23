// Two small labs for the notes on epistemology: a clock on the wall, and children with mud on their faces.
(() => {
  // ---------------------------------------------------------------- a clock on the wall
  function clocks(box) {
    const $ = (s) => box.querySelector(s);
    const plot = $(".plot");
    // Hours since noon, from 0 to 12. "shown" is what the clock on the wall says.
    const KINDS = {
      good: { shown: (t) => t, note: "The clock on the wall works. Wherever you look, it says what is the case." },
      still: {
        shown: () => 3,
        note: "This one has stopped at three. Look at it at three, and you believe something true. Look a little later, and you do not.",
      },
      slow: { shown: (t) => (t * 11) / 12, note: "Somebody set it right at noon, and it loses five minutes an hour. At first nobody notices." },
      back: {
        shown: (t) => 12 - t,
        note: "This one runs backwards. At six it is right, and just before and just after it is wrong, but it never says six at another time.",
      },
    };
    const OK = 5 / 60 + 1e-9;
    let kind = "still";
    let t = 3;
    const say = (h) => {
      const m = Math.round(h * 60);
      const hour = Math.floor(m / 60) % 12 || 12;
      return `${hour}:${String(m % 60).padStart(2, "0")}`;
    };
    const right = (x) => Math.abs(KINDS[kind].shown(x) - x) <= OK;

    function face(cx, cy, r, h, name, colour) {
      const hand = (turn, len, w) => {
        const a = 2 * Math.PI * turn;
        return `<path d="M${cx} ${cy}L${(cx + len * Math.sin(a)).toFixed(1)} ${(cy - len * Math.cos(a)).toFixed(1)}" stroke="${colour}" stroke-width="${w}" stroke-linecap="round"/>`;
      };
      let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colour}" stroke-width="2"/>`;
      for (let i = 0; i < 12; i++) {
        const a = (Math.PI * i) / 6;
        const q = i % 3 ? 0.88 : 0.8;
        s += `<path d="M${(cx + r * q * Math.sin(a)).toFixed(1)} ${(cy - r * q * Math.cos(a)).toFixed(1)}L${(cx + r * 0.95 * Math.sin(a)).toFixed(1)} ${(cy - r * 0.95 * Math.cos(a)).toFixed(1)}" stroke="${colour}" stroke-width="1.2"/>`;
      }
      return s + hand(h / 12, r * 0.5, 3.6) + hand(h % 1, r * 0.74, 2.2) + `<text x="${cx}" y="${cy + r + 19}" text-anchor="middle">${name}</text>`;
    }
    let frame = { left: 0, w: 1 };
    function draw() {
      const w = Math.max(280, plot.clientWidth);
      const small = w < 560;
      const side = small ? Math.min(w - 40, 300) : 270;
      const L = 40;
      const T = 14;
      const H = small ? side + T + 40 + 150 : side + T + 40;
      const { shown } = KINDS[kind];
      const x = (h) => L + (h / 12) * (side - 6);
      const y = (h) => T + side - 6 - (h / 12) * (side - 6);
      frame = { left: L, w: side - 6 };
      let s = "";
      for (const h of [0, 3, 6, 9, 12]) {
        const name = h || 12;
        s += `<path class="grid" d="M${x(h)} ${y(0)}V${y(12)}M${x(0)} ${y(h)}H${x(12)}"/>`;
        s += `<text x="${x(h)}" y="${y(0) + 18}" text-anchor="middle">${name}</text><text x="${x(0) - 8}" y="${y(h) + 4}" text-anchor="end">${name}</text>`;
      }
      s += `<text x="${(x(0) + x(12)) / 2}" y="${y(0) + 36}" text-anchor="middle">what time it is</text>`;
      s += `<text transform="translate(${L - 28} ${(y(0) + y(12)) / 2}) rotate(-90)" text-anchor="middle">what the clock says</text>`;
      s += `<path class="truth" d="M${x(0)} ${y(0)}L${x(12)} ${y(12)}"/>`;
      const line = (a, b) => {
        let d = "";
        for (let i = 0; i <= 40; i++) {
          const h = a + ((b - a) * i) / 40;
          d += `${i ? "L" : "M"}${x(h).toFixed(1)} ${y(shown(h)).toFixed(1)}`;
        }
        return d;
      };
      s += `<path class="fn" d="${line(0, 12)}"/>`;
      // The looks that could easily have happened instead of this one.
      const [a, b] = [Math.max(0, t - 0.5), Math.min(12, t + 0.5)];
      s += `<path class="near" d="${line(a, b)}"/>`;
      s += `<path class="at" d="M${x(t)} ${y(0)}V${y(12)}"/><circle cx="${x(t)}" cy="${y(shown(t))}" r="6"/>`;
      const r = small ? 44 : 58;
      const ink = "var(--ink)";
      if (small) {
        const cy = T + side + 40 + r + 8;
        s += face(w * 0.27, cy, r, shown(t), "on the wall", "var(--accent)") + face(w * 0.73, cy, r, t, "the real time", ink);
      } else {
        const free = w - (L + side);
        const cx = L + side + free / 2;
        const gap = Math.min(82, free / 4 + 4);
        s +=
          face(cx - gap, T + side / 2 - 8, r, shown(t), "on the wall", "var(--accent)") +
          face(cx + gap, T + side / 2 - 8, r, t, "the real time", ink);
      }
      plot.setAttribute("viewBox", `0 0 ${w} ${H}`);
      plot.style.height = `${H}px`;
      plot.innerHTML = s;

      const good = right(t);
      let safe = true;
      for (let i = -15; i <= 15; i++) {
        const h = t + i / 30;
        if (h >= 0 && h <= 12 && !right(h)) safe = false;
      }
      // Go to the nearest moment at which "it is what the clock says now" is false. Would you still believe it?
      const now = shown(t);
      let notice = null;
      if (good) {
        notice = true;
        for (const way of [-1, 1]) {
          let h = t;
          while (h > 0 && h < 12 && Math.abs(now - h) <= OK) h += way / 600;
          if (Math.abs(now - h) > OK && Math.abs(shown(h) - now) < 1 / 60) notice = false;
        }
      }
      const set = (name, v) => {
        const cell = $(`[data-is="${name}"]`);
        cell.textContent = v === null ? "–" : v ? "yes" : "no";
        cell.className = v ? "yes" : "no";
      };
      $("[data-is=belief]").textContent = `“It is ${say(now)}, give or take five minutes.”`;
      set("true", good);
      set("reason", true);
      set("safe", good ? safe : null);
      set("notice", notice);
      $(".note").textContent = KINDS[kind].note;
    }
    const move = (e) => {
      const r = plot.getBoundingClientRect();
      let h = ((e.clientX - r.left - frame.left) / frame.w) * 12;
      h = Math.max(0, Math.min(12, h));
      // It is hard to hit a moment with a finger, so full hours pull a little.
      const near = Math.round(h);
      t = Math.abs(h - near) < 0.12 ? near : h;
      draw();
    };
    plot.addEventListener("pointerdown", (e) => {
      const r = plot.getBoundingClientRect();
      if (e.clientX - r.left > frame.left + frame.w + 14) return;
      plot.setPointerCapture(e.pointerId);
      move(e);
    });
    plot.addEventListener("pointermove", (e) => plot.hasPointerCapture(e.pointerId) && move(e));
    box.querySelectorAll("[data-kind]").forEach((b) =>
      b.addEventListener("click", () => {
        kind = b.dataset.kind;
        t = { good: 3, still: 3, slow: 0.5, back: 6 }[kind];
        box.querySelectorAll("[data-kind]").forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
        draw();
      })
    );
    new ResizeObserver(draw).observe(box);
    draw();
  }

  // ---------------------------------------------------------------- mud
  function mud(box) {
    const $ = (s) => box.querySelector(s);
    const plot = $(".plot");
    const N = 3;
    const NAMES = ["Ann", "Ben", "Cao"];
    const COLOURS = ["var(--accent)", "var(--clay)", "var(--gold)"];
    let real = 0b011;
    let alive = new Set([0, 1, 2, 3, 4, 5, 6, 7]);
    let told = false;
    let asked = 0;
    let words = "";
    let over = false;
    // A child cannot tell two worlds apart if they differ only in its own face.
    const knows = (w, i) => !alive.has(w ^ (1 << i));
    const reset = () => {
      alive = new Set([0, 1, 2, 3, 4, 5, 6, 7]);
      told = false;
      asked = 0;
      over = false;
      words = "Every corner is a world. Three dots say who has mud in it, and a line joins two worlds that one child cannot tell apart.";
    };
    function draw() {
      const w = Math.max(280, plot.clientWidth);
      const small = w < 560;
      const cube = small ? Math.min(w, 330) : 340;
      const H = small ? 300 + 112 : 310;
      const cx = small ? w / 2 : w - cube / 2 - 6;
      const cy = small ? 112 + 152 : 155;
      const e = [
        [96, 18],
        [-52, 46],
        [0, -100],
      ];
      const at = (v) => {
        const p = [cx, cy];
        for (let i = 0; i < N; i++) {
          const s = v & (1 << i) ? 0.5 : -0.5;
          p[0] += s * e[i][0] * 1.5;
          p[1] += s * e[i][1] * 1.5;
        }
        return p;
      };
      let s = "";
      for (let v = 0; v < 8; v++)
        for (let i = 0; i < N; i++) {
          const q = v ^ (1 << i);
          if (q < v) continue;
          const on = alive.has(v) && alive.has(q);
          const [a, b] = [at(v), at(q)];
          s += `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${on ? COLOURS[i] : "var(--line)"}" stroke-width="${on ? 3 : 1}" ${on ? "" : 'stroke-dasharray="3 4"'}/>`;
        }
      for (let v = 0; v < 8; v++) {
        const [x, y] = at(v);
        const on = alive.has(v);
        s += `<g opacity="${on ? 1 : 0.35}">`;
        if (v === real) s += `<rect x="${x - 31}" y="${y - 18}" width="62" height="36" rx="18" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
        s += `<rect x="${x - 26}" y="${y - 13}" width="52" height="26" rx="13" fill="var(--page)" stroke="var(--line)"/>`;
        for (let i = 0; i < N; i++)
          s += `<circle cx="${x + (i - 1) * 15}" cy="${y}" r="5" fill="${v & (1 << i) ? "#7a5a3a" : "none"}" stroke="${v & (1 << i) ? "#7a5a3a" : "var(--muted)"}" stroke-width="1.3"/>`;
        s += "</g>";
      }
      // The children themselves.
      const room = small ? w : w - cube - 24;
      for (let i = 0; i < N; i++) {
        const x = small ? (w * (i + 0.5)) / 3 : room * ((i + 0.5) / 3);
        const y = small ? 38 : 118;
        const r = small ? 27 : 34;
        const sure = knows(real, i);
        const dirty = real & (1 << i);
        s += `<g class="kid" data-kid="${i}" role="button" tabindex="0" aria-label="${NAMES[i]}, ${dirty ? "muddy" : "clean"}. Press to change.">`;
        s += `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--wash)" stroke="${COLOURS[i]}" stroke-width="3"/>`;
        s += `<circle cx="${x - r * 0.33}" cy="${y + 1}" r="${r * 0.08}" fill="var(--ink)"/><circle cx="${x + r * 0.33}" cy="${y + 1}" r="${r * 0.08}" fill="var(--ink)"/>`;
        s += `<path d="M${x - r * 0.3} ${y + r * 0.42}Q${x} ${y + r * (sure ? 0.72 : 0.42)} ${x + r * 0.3} ${y + r * 0.42}" stroke="var(--ink)" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        if (dirty)
          s += `<path d="M${x - r * 0.42} ${y - r * 0.5}q${r * 0.2} ${-r * 0.32} ${r * 0.42} ${-r * 0.1}q${r * 0.34} ${-r * 0.16} ${r * 0.4} ${r * 0.16}q${-r * 0.12} ${r * 0.3} ${-r * 0.42} ${r * 0.14}q${-r * 0.32} ${r * 0.14} ${-r * 0.4} ${-r * 0.2}Z" fill="#7a5a3a"/>`;
        s += `<text x="${x}" y="${y + r + 18}" text-anchor="middle" style="fill:${COLOURS[i]};font-weight:600">${NAMES[i]}</text>`;
        s += `<text x="${x}" y="${y + r + 35}" text-anchor="middle">${sure ? (dirty ? "knows: dirty" : "knows: clean") : "no idea"}</text></g>`;
      }
      plot.setAttribute("viewBox", `0 0 ${w} ${H}`);
      plot.style.height = `${H}px`;
      plot.innerHTML = s;
      plot.querySelectorAll(".kid").forEach((g) => {
        const flip = () => {
          real ^= 1 << Number(g.dataset.kid);
          reset();
          draw();
        };
        g.addEventListener("click", flip);
        g.addEventListener("keydown", (ev) => (ev.key === "Enter" || ev.key === " ") && (ev.preventDefault(), flip()));
      });
      $(".note").textContent = words;
      $("[data-do=tell]").disabled = told || real === 0;
      $("[data-do=ask]").disabled = over;
    }
    $("[data-do=tell]").addEventListener("click", () => {
      told = true;
      alive.delete(0);
      const n = [0, 1, 2].filter((i) => real & (1 << i)).length;
      words =
        n === 1
          ? "One world is gone, the clean one. That is enough for the child with the mud. It sees two clean faces."
          : "One world is gone, the clean one. Everybody could see already that it was not the real one. But now they also know this of each other.";
      draw();
    });
    $("[data-do=ask]").addEventListener("click", () => {
      asked++;
      const answer = (w) => [0, 1, 2].map((i) => (knows(w, i) ? 1 : 0)).join("");
      const mine = answer(real);
      const keep = [...alive].filter((w) => answer(w) === mine);
      const gone = alive.size - keep.length;
      alive = new Set(keep);
      const sure = [...mine].filter((c) => c === "1").length;
      words = `Question ${asked}. ${sure === 0 ? "Nobody" : sure === 3 ? "Everybody" : sure === 1 ? "One child" : "Two children"} said “I know”. `;
      over = sure === 3;
      if (gone)
        words += `The ${gone === 1 ? "world" : `${gone} worlds`} in which the answers would have been different ${gone === 1 ? "is" : "are"} gone. `;
      const fresh = [0, 1, 2].filter((i) => mine[i] === "0" && knows(real, i)).map((i) => NAMES[i]);
      if (fresh.length) words += `Now ${fresh.join(fresh.length === 2 ? " and " : ", ")} can work it out.`;
      else if (!gone && !over)
        words += told
          ? "Nothing new comes out of that."
          : "Nothing comes out of that. You can ask as often as you like, as long as nobody has said that there is mud.";
      draw();
    });
    $("[data-do=again]").addEventListener("click", () => {
      reset();
      draw();
    });
    new ResizeObserver(draw).observe(box);
    reset();
    draw();
  }

  const a = document.getElementById("clock-lab");
  if (a) clocks(a);
  const b = document.getElementById("mud-lab");
  if (b) mud(b);
})();
