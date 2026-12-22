// Tells the story of a demo in chapters. Each chapter also moves the controls of the demo below it.
(function () {
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  document.querySelectorAll(".story").forEach((story) => {
    const root = document.getElementById(story.dataset.for);
    const chapters = Array.from(story.querySelectorAll("li"));
    if (!root || chapters.length < 2) return;
    let now = 0;
    let frame = 0;
    let wait = 0;

    const bar = document.createElement("div");
    bar.className = "story-bar";
    bar.innerHTML = '<button type="button">Back</button><span aria-hidden="true"></span><button type="button" class="next">Next</button>';
    const [back, next] = bar.querySelectorAll("button");
    story.append(bar);
    story.classList.add("is-live");
    chapters.forEach((c) => (c.tabIndex = -1));

    const role = (name) => root.querySelector(`[data-role="${name}"]`);
    const send = (input, value) => {
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };

    // Move a slider to its new place instead of jumping there.
    function slide(input, from, to) {
      if (still.matches) return send(input, to);
      const start = performance.now();
      const step = (time) => {
        const t = Math.min(1, Math.max(0, time - start) / 1400);
        send(input, t < 1 ? from + (to - from) * t * t * (3 - 2 * t) : to);
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }

    // "click X" presses a button, "on X" and "off X" set a switch, "set role value" moves a slider,
    // and "slide role value" or "slide role from value" moves it slowly.
    function act(line) {
      const [verb, ...rest] = line.trim().split(/\s+/);
      if (verb === "set" || verb === "slide") {
        const input = role(rest[0]);
        const to = Number(rest[rest.length - 1]);
        if (verb === "set") send(input, to);
        else slide(input, rest.length > 2 ? Number(rest[1]) : Number(input.value), to);
        return;
      }
      root.querySelectorAll(rest.join(" ")).forEach((b) => {
        const pressed = b.getAttribute("aria-pressed") === "true" || b.classList.contains("is-on");
        if (verb === "click" || pressed !== (verb === "on")) b.click();
      });
    }

    // The demo may still be loading its data, so try again until its status line is empty.
    function play(tries = 0) {
      clearTimeout(wait);
      cancelAnimationFrame(frame);
      const status = role("status");
      if (status && /^Loading/.test(status.textContent.trim()) && tries < 60) {
        wait = setTimeout(() => play(tries + 1), 250);
        return;
      }
      (chapters[now].dataset.do || "")
        .split(";")
        .filter((s) => s.trim())
        .forEach(act);
    }

    function show(k, moved) {
      now = k;
      chapters.forEach((c, i) => {
        c.classList.toggle("is-now", i === k);
        c.inert = i !== k;
      });
      back.disabled = k === 0;
      next.textContent = k === chapters.length - 1 ? "Start again" : "Next";
      bar.querySelector("span").textContent = `${k + 1} of ${chapters.length}`;
      story.dispatchEvent(new CustomEvent("chapter", { detail: k }));
      if (!moved) return;
      chapters[k].focus({ preventScroll: true });
      play();
    }

    story.goTo = (k) => show(k, true);
    back.addEventListener("click", () => show(now - 1, true));
    next.addEventListener("click", () => show((now + 1) % chapters.length, true));
    // Whoever takes hold of a control has it: stop moving the slider.
    root.addEventListener("pointerdown", () => cancelAnimationFrame(frame));
    show(0, false);
    play();
  });
})();
