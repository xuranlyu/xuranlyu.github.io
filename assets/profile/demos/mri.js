// Three reconstructions of the same undersampled brain scan, computed beforehand.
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

  const root = document.getElementById("mri-demo");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const methods = Array.from(root.querySelectorAll("[data-method]"));
  const amounts = Array.from(root.querySelectorAll("[data-keep]"));
  const state = { method: "zero", keep: "90" };
  const errors = JSON.parse(root.dataset.errors);
  const file = (name) => root.dataset.base + name + ".jpg";
  const names = { zero: "gaps filled with zeros", l2: "least squares", l1: "sparse" };

  function update() {
    const picture = $("picture");
    picture.src = file(`mri-${state.method}-${state.keep}`);
    picture.alt = `Slice through a head, ${names[state.method]}`;
    $("mask").src = file(`mri-mask-${state.keep}`);
    $("error").textContent = errors[state.keep][state.method] + "%";
    $("share").textContent = errors[state.keep].share + "%";
    pick(methods, root.querySelector(`[data-method="${state.method}"]`));
    pick(amounts, root.querySelector(`[data-keep="${state.keep}"]`));
  }
  methods.forEach((b) =>
    b.addEventListener("click", () => {
      state.method = b.dataset.method;
      update();
    })
  );
  amounts.forEach((b) =>
    b.addEventListener("click", () => {
      state.keep = b.dataset.keep;
      update();
    })
  );
  update();
  ["90", "50", "25"].forEach((k) => ["zero", "l2", "l1"].forEach((m) => (new Image().src = file(`mri-${m}-${k}`))));
})();
