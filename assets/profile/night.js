// Draw tonight's moon. The angle between moon and sun decides how much of it is lit.
(() => {
  const path = document.querySelector(".tonight path");
  if (!path) return;
  const sin = (degrees) => Math.sin((degrees * Math.PI) / 180);
  const days = Date.now() / 864e5 - 10957.5; // since noon on 1 January 2000
  const sunAnomaly = 357.528 + 0.9856003 * days;
  const sun = 280.46 + 0.9856474 * days + 1.915 * sin(sunAnomaly) + 0.02 * sin(2 * sunAnomaly);
  const anomaly = 134.963 + 13.064993 * days;
  const mean = 218.316 + 13.176396 * days;
  const elongation = mean - (280.46 + 0.9856474 * days);
  const moon =
    mean +
    6.289 * sin(anomaly) +
    1.274 * sin(2 * elongation - anomaly) +
    0.658 * sin(2 * elongation) +
    0.214 * sin(2 * anomaly) -
    0.186 * sin(sunAnomaly);
  const phase = (((moon - sun) % 360) + 360) % 360; // 0 is new, 180 is full
  const cos = Math.cos((phase * Math.PI) / 180);
  const waxing = phase < 180; // then the right side is lit, seen from the north
  const width = Math.max(40 * Math.abs(cos), 0.01).toFixed(2);
  path.setAttribute("d", `M0-40A40 40 0 0 ${waxing ? 1 : 0} 0 40A${width} 40 0 0 ${cos > 0 === waxing ? 0 : 1} 0-40Z`);
  path.dataset.lit = ((1 - cos) / 2).toFixed(3);
})();
