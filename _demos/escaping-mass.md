---
layout: academic
title: Three ways to lose mass
description: Follow a moving rectangle, a widening plateau, and a narrowing spike. Each keeps its area as the function tends to zero.
short: "Three shapes that keep their area while the function tends to zero."
lead: Choose a sequence and increase n. Each rectangle has area one. At any fixed point, though, the height eventually approaches zero.
topic: Real analysis
demo: escaping-mass
order: 3
figure: mass
color: green
math: true
---

<div class="demo-widget" id="escape-demo">
  <div class="demo-controls">
    <div class="demo-seg" role="group" aria-label="Choose a sequence">
      <button type="button" class="is-on" data-seq="h">Horizontal</button>
      <button type="button" data-seq="w">Width</button>
      <button type="button" data-seq="v">Vertical</button>
    </div>
    <label>n <input aria-label="Stage n" type="range" min="1" max="40" step="1" value="1" data-role="n" /> <span class="v" data-role="n-out">1</span></label>
    <label><input type="checkbox" data-role="env" /> <span>Show the envelope max<sub>k≤n</sub> f<sub>k</sub></span></label>
  </div>
  <canvas data-role="main" height="300" role="slider" tabindex="0" aria-label="Observation point x₀"></canvas>
  <p class="demo-caption">Drag on the graph or use the arrow keys on the focused plot to move x₀.</p>
  <canvas data-role="seq" height="170" aria-label="The values f_k(x0) and the integrals of f_k against k"></canvas>
  <p class="demo-caption">The dots show the first 40 values at x₀. The horizontal line shows the integral, which stays at 1.</p>
  <div class="demo-readout" aria-live="polite">
    <div><span class="k">∫ f<sub>n</sub> dλ</span><span class="v">= 1</span></div>
    <div><span class="k">x₀</span><span class="v" data-role="x0">–</span></div>
    <div><span class="k">f<sub>n</sub>(x₀)</span><span class="v" data-role="fx0">–</span></div>
    <div><span class="k">∫ max<sub>k≤n</sub> f<sub>k</sub> dλ</span><span class="v" data-role="envint">–</span></div>
  </div>
</div>

<div class="explanation" markdown="1">

## Where did the integral go?

For an interval $$A$$, the indicator $$\mathbf{1}_A$$ takes the value 1 inside the interval and 0 outside. The integral of a constant height times an indicator is the height times the interval length.

**Horizontal escape.** Set $$h_n=\mathbf{1}_{[n,n+1]}$$. The rectangle keeps its height and width. Once $$n>x$$, it has passed the observation point $$x$$ for good.

**Escape in width.** Set $$w_n=\tfrac1n\mathbf{1}_{[0,n]}$$. The height is at most $$1/n$$ everywhere, so the convergence is even uniform. The width grows just fast enough to keep the area equal to one.

**Vertical escape.** Set $$v_n=n\mathbf{1}_{[1/n,2/n]}$$. At the origin the value is always zero. For $$x>0$$, the spike lies to the left of $$x$$ as soon as $$n>2/x$$. Its width is $$1/n$$ and its height is $$n$$.

{% include fig.liquid name="es-three" alt="The three families for n equal to 1, 2, 4 and 8" caption="The three families for n = 1, 2, 4 and 8. Every rectangle has area 1." %}

All three sequences satisfy

$$
\lim_{n\to\infty}\int_{\mathbb R}f_n(x)\,dx=1,
\qquad
\int_{\mathbb R}\lim_{n\to\infty}f_n(x)\,dx=0.
$$

## Why dominated convergence does not apply

Switch on the envelope. At each point it shows the largest height among the first $$n$$ rectangles. A single integrable bound for the whole sequence would also have to dominate every one of these envelopes.

For horizontal escape the envelope has area $$n$$. For escape in width it has area $$1+1/2+\cdots+1/n$$. For vertical escape, restrict to the spikes with indices $$1,2,4,8,\ldots$$. Their intervals meet only at endpoints, so each adds another unit of area. All three envelope integrals grow without bound.

{% include fig.liquid name="es-cover" alt="The envelope of the first eight steps in each family" caption="The envelopes after eight steps, for the third family only n = 1, 2, 4 and 8. A dominating function would have to cover all of them and still have finite area." %}

**Fatou’s lemma** still applies. The integral of the pointwise limit is zero, strictly below the lower limit of the integrals, which is one.

## Two different failures

The first two families are bounded by one, but their mass leaves every fixed set of finite measure. They fail the tightness condition for integrals. The third family stays in $$[0,2]$$, yet it places a unit of mass on sets of arbitrarily small length. That violates uniform integrability.

This distinction is useful in a proof. Check both where the mass is going and whether it can concentrate on small sets.

{% include fig.liquid name="es-fail" alt="Where the mass of each family is as n grows" caption="Where the unit of mass is. The first two families push it past any fixed distance. The third one keeps it close and pushes it above any fixed height." %}

</div>
