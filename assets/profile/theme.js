(() => {
  const root = document.documentElement;
  const preference = window.matchMedia("(prefers-color-scheme: dark)");
  const key = "xuran-theme";
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {
    // The control also works in browsers that block storage.
  }
  function apply() {
    const dark = saved ? saved === "dark" : preference.matches;
    root.dataset.theme = dark ? "dark" : "light";
    document.querySelector(".theme")?.setAttribute("aria-pressed", String(dark));
  }
  apply();
  preference.addEventListener("change", apply);
  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme");
    toggle.hidden = false;
    apply();
    toggle.addEventListener("click", () => {
      saved = root.dataset.theme === "dark" ? "light" : "dark";
      apply();
      try {
        localStorage.setItem(key, saved);
      } catch {
        // Keep this page's preference in memory.
      }
    });
    document.querySelector("[data-print]")?.addEventListener("click", () => window.print());
  });
})();
