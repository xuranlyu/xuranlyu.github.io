import katex from "./katex.min.js";
const equations = {
  wait: [
    String.raw`\mathbb{E}[T]
= \sum_{k=0}^{\infty}(1-p)^k
= \frac{1}{p}`,
    "For independent tosses with success probability p between zero and one, T counts the tosses through the first success. Try replacing p with 1/2 in both places.",
  ],
  heat: [
    String.raw`u(t,x) = \frac{1}{\sqrt{4\pi t}}
\exp\left(-\frac{x^2}{4t}\right)`,
    "This is the heat kernel on the real line for positive time. As t grows, the peak falls and the total mass stays at one.",
  ],
  projection: [
    String.raw`Y = \mathbb{E}[X \mid \mathcal{G}]
\\[6pt]
\mathbb{E}[(X-Y)Z] = 0`,
    "For real square-integrable X, conditional expectation is an orthogonal projection. The residual is orthogonal to every square-integrable, G-measurable random variable Z.",
  ],
};
const query = (id) => document.getElementById(id);
const input = query("formula-input"),
  output = query("formula-output"),
  status = query("formula-status"),
  preset = query("preset");
function render() {
  output.replaceChildren();
  status.textContent = "";
  if (!input.value.trim()) {
    status.textContent = "Enter a formula to preview.";
    return;
  }
  try {
    katex.render(input.value, output, { displayMode: true, trust: false, throwOnError: true, maxSize: 8, maxExpand: 250, strict: "ignore" });
    status.textContent = "Rendered locally";
  } catch {
    status.textContent = "Check your braces and LaTeX commands.";
  }
}
function load() {
  const [tex, story] = equations[preset.value];
  input.value = tex;
  query("formula-story").textContent = story;
  render();
}
query("reset-formula").onclick = load;
preset.onchange = load;
input.oninput = render;
query("save-tex").onclick = () => {
  const tex =
    "\\documentclass{article}\n\\usepackage{amsmath,amssymb}\n\\begin{document}\n\\[\n\\begin{gathered}\n" +
    input.value +
    "\n\\end{gathered}\n\\]\n\\end{document}\n";
  const url = URL.createObjectURL(new Blob([tex], { type: "text/plain;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = preset.value + ".tex";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
};
load();
