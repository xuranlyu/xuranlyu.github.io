(() => {
  const tools = document.querySelector(".shelf-tools");
  const buttons = tools.querySelectorAll("button");
  const items = document.querySelectorAll(".shelf article");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
      for (const item of items) item.hidden = !!button.dataset.kind && item.dataset.kind !== button.dataset.kind;
    });
  }
  tools.hidden = false;
})();
