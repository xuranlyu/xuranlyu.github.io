// Loads the comments from giscus when the reader comes near them, in the colours of the page.
(() => {
  const box = document.querySelector(".comments .giscus");
  if (!box) return;
  const origin = "https://giscus.app";
  const theme = () => (document.documentElement.dataset.theme === "dark" ? "noborder_dark" : "noborder_light");

  function load() {
    const s = document.createElement("script");
    s.src = origin + "/client.js";
    s.async = true;
    s.crossOrigin = "anonymous";
    for (const [k, v] of Object.entries(box.dataset)) s.dataset[k] = v;
    s.dataset.theme = theme();
    box.after(s);
  }

  new IntersectionObserver(
    (seen, watch) => {
      if (!seen.some((e) => e.isIntersecting)) return;
      watch.disconnect();
      load();
    },
    { rootMargin: "600px" }
  ).observe(box);

  new MutationObserver(() => {
    const frame = box.querySelector("iframe.giscus-frame");
    if (frame) frame.contentWindow.postMessage({ giscus: { setConfig: { theme: theme() } } }, origin);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();
