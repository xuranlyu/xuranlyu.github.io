---
layout: academic
title: Even it out
description: A ring of spheres with a bumpy surface. Change its size from place to place until the curvature is the same everywhere. Yamabe said in 1960 that this always works, and the proof had a hole.
short: "Change the size of a bumpy surface from place to place until its curvature is the same everywhere."
lead: Take a space with bumps. You may make it larger here and smaller there, but you must keep all angles. Can you make its curvature the same everywhere? Hidehiko Yamabe said yes in 1960. It took 24 years until this was a theorem.
topic: Elliptic equations · the Yamabe problem
demo: yamabe
order: 1.8
figure: yamabe
color: clay
math: true
story: true
---

<section class="story" data-for="yamabe-demo" aria-label="The story">
  <ol>
    <li data-do="set length 9; click [data-shape=bumps]">
      <h2>Osaka, 1960</h2>
      <p>Hidehiko Yamabe has a paper in the Osaka Mathematical Journal. He takes any closed space of dimension three or more and changes its size from point to point. Angles stay as they are. He claims that you can always reach a shape with the same curvature everywhere. In November he dies, 37 years old.</p>
    </li>
    <li data-do="set length 9; click [data-shape=bumps]; click [data-role=go]">
      <h2>Watch it work</h2>
      <p>This is a ring of spheres. Its two ends are glued together. Where it is brown the curvature is too large, and where it is blue it is too small. Now every place shrinks or grows, until there is only one colour left. You can also push it with your finger and start again.</p>
    </li>
    <li data-do="set length 9; click [data-shape='1']; slide length 7 20">
      <h2>1968, a hole</h2>
      <p>Neil Trudinger reads the paper again and finds a mistake. Yamabe takes better and better shapes and thinks that they must have a limit. But all the volume can gather around one point. Then a ball is left that hangs on a thread, and the space that you started with is gone.</p>
    </li>
    <li data-do="set length 9; click [data-shape=tube]; slide length 5 13">
      <h2>1976, the price of a ball</h2>
      <p>Thierry Aubin gives every shape a price. Add up the curvature over the whole space and divide by the cube root of the volume. A round ball costs 43.8, whether it is large or small. If your space has any shape that costs less, then it does not pay to gather in a point, and a best shape exists. On a short ring the tube is cheap enough. On a long one it is not.</p>
    </li>
    <li data-do="set length 13; click [data-shape='1']">
      <h2>1984, weigh it</h2>
      <p>So you have to find something cheaper than a ball. In the last cases it is only a little cheaper, and nobody can see why it should be. Richard Schoen turns the space inside out, so that it looks like a star seen from far away. Then he uses a theorem from the theory of gravity, which says that its mass is positive. That little bit of mass is what you save.</p>
    </li>
    <li data-do="set length 20; click [data-shape='3']">
      <h2>How many are there?</h2>
      <p>The theorem gives you one shape. There can be more. On a ring of length 20 there are four, the tube and the necklaces with one, two and three beads. In all of them the curvature is the same at every point.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="yamabe-demo">
  <p class="demo-caption ya-status" data-role="status"></p>
  <div class="demo-controls ya-controls">
    <div class="demo-seg small-words">
      <button type="button" data-shape="bumps">Bumps</button><button type="button" data-shape="tube">Tube</button><button type="button" data-shape="1">1 bead</button><button type="button" data-shape="2">2 beads</button><button type="button" data-shape="3">3 beads</button>
    </div>
    <label>Length of the ring <input type="range" min="3" max="20" step="0.1" value="9" data-role="length"> <span class="v" data-role="length-out">9.0</span></label>
  </div>
  <canvas class="ya-chain" data-role="chain" role="img" aria-label="A ring of spheres, cut open and laid flat. The colour shows the curvature at each place. Drag up or down to pull it out or push it in."></canvas>
  <div class="demo-seg ya-go"><button type="button" data-role="go">Even it out</button></div>
  <p class="demo-caption" data-role="caption"></p>
  <div class="demo-readout">
    <div><span class="k">curvature</span><span class="v" data-role="curvature">6</span></div>
    <div><span class="k">price</span><span class="v" data-role="cost">0</span></div>
    <div><span class="k">shapes with one curvature</span><span class="v" data-role="many">2</span></div>
  </div>
  <svg class="ya-prices" data-role="prices" role="img" aria-label="The price of the shape now, next to the prices of the tube, the necklaces and one round ball"></svg>
</div>

<style>
  .ya-chain { height: 300px; }
  .demo-widget:not(.simulation) .ya-chain { cursor: ns-resize; touch-action: none; }
  .ya-status { margin: 0; }
  .ya-status:empty { display: none; }
  .ya-controls { justify-content: space-between; }
  .ya-go { display: flex; width: max-content; margin: 0.6rem auto 0.8rem; }
  .ya-prices { display: block; width: 100%; margin-top: 1.4rem; font: 0.8rem var(--sans); }
  .ya-prices .axis { stroke: var(--line); stroke-width: 1.5; }
  .ya-prices .ball { stroke: var(--ink); stroke-dasharray: 4 3; fill: none; }
  .ya-prices text { fill: var(--muted); }
  .ya-prices text.ball { fill: var(--ink); stroke: none; }
  .ya-prices .tick { stroke: var(--accent); stroke-width: 2; }
  .ya-prices circle { fill: var(--clay); }
  .explanation .rule { margin: 1.4rem 0; padding-left: 1.1rem; border-left: 3px solid var(--line); color: var(--ink); }
  @media (max-width: 740px) {
    .ya-chain { height: 210px; }
    .demo-widget .ya-controls input[type="range"] { width: 34vw; }
  }
</style>

<div class="explanation" markdown="1">

## What you even out

Let $$(M,g)$$ be a compact Riemannian manifold of dimension $$n\ge3$$. Its **scalar curvature** $$S$$ is a function on $$M$$, and small balls know it. A ball of radius $$r$$ around $$p$$ has the volume

$$
\operatorname{vol}B_r(p)=\omega_n r^n\Big(1-\frac{S(p)}{6(n+2)}\,r^2+O(r^4)\Big),
$$

where $$\omega_n$$ is the volume of the unit ball in $$\mathbb R^n$$. If $$S(p)>0$$, there is less room around $$p$$ than you expect.

{% include fig.liquid name="ya-volume" alt="Volume of balls divided by the flat volume, for curvature 6, 0 and minus 6" caption="Balls in three spaces of dimension three, the round one, the flat one and the hyperbolic one. The dashed lines are the formula above." %}

You are allowed to take a function $$u>0$$ on $$M$$ and go over to the metric $$\tilde g=u^{4/(n-2)}g$$. This is called a **conformal** change. All lengths at $$p$$ are multiplied by the same number, so angles do not change.

{% include fig.liquid name="ya-discs" alt="Discs in the plane that grow outwards, and the same discs with one size on a ball" caption="A map of the ball that keeps angles. All the discs on the ball have one size. In the plane they grow when you go outwards, but they are still discs." %}

On surfaces you can always reach constant curvature in this way. Yamabe wanted the same for $$n\ge3$$.

**Theorem** (Yamabe, Trudinger, Aubin, Schoen). _Every compact Riemannian manifold of dimension $$n\ge3$$ has a conformal metric with constant scalar curvature._
{: .rule }

## One equation

The new curvature is

$$
\tilde S=u^{-\frac{n+2}{n-2}}\Big(-\frac{4(n-1)}{n-2}\,\Delta u+Su\Big).
$$

So $$\tilde S$$ is a constant $$\lambda$$ if and only if

$$
-\frac{4(n-1)}{n-2}\,\Delta u+Su=\lambda\,u^{\frac{n+2}{n-2}},\qquad u>0 .
$$

This is the **Yamabe equation**. Geometry has become one elliptic equation for one function. Its solutions are the critical points of

$$
Y(u)=\frac{\int_M\big(\frac{4(n-1)}{n-2}\lvert\nabla u\rvert^2+Su^2\big)\,dV_g}{\big(\int_M u^{2n/(n-2)}\,dV_g\big)^{(n-2)/n}}
=\frac{\int_M\tilde S\,dV_{\tilde g}}{\operatorname{vol}(M,\tilde g)^{(n-2)/n}} .
$$

This is the price in the demo. There $$n=3$$, and so it is the total curvature divided by the cube root of the volume. The obvious plan is to look for the cheapest $$u$$.

## Where it breaks

In class we first did this on a flat torus, with a smooth function $$V$$ in the place of $$S$$,

$$
-\Delta u+Vu=\mu\,u^{p}\qquad\text{on }\mathbb T^n .
$$

For $$1<p<\frac{n+2}{n-2}$$ the plan works. Take functions $$u_k$$ whose price goes down to the lowest possible one. They are bounded in $$H^1$$, so a subsequence converges strongly in $$L^{p+1}$$, and the limit is a solution. Yamabe’s exponent is $$p=\frac{n+2}{n-2}$$, the first one for which this fails. Look at the functions

$$
f_\lambda(x)=\frac{1}{(\lambda+\lvert x\rvert^2)^{(n-2)/2}},\qquad -\Delta f_\lambda=n(n-2)\,\lambda\,f_\lambda^{\frac{n+2}{n-2}}\qquad\text{on }\mathbb R^n .
$$

{% include fig.liquid name="ya-spike" alt="Four curves that get higher and narrower" caption="Four of these functions for n = 3, multiplied by numbers that make the integral of u⁶ the same for all. Then the integral of |⁠∇⁠u⁠|² is the same too." %}

If you let $$\lambda$$ go to zero, the price does not change, and everything gathers in one point. The weak limit is the function 0, and that is no solution. I have written about sequences like this in [It converges, but at no point]({{ '/thoughts/convergence/' | relative_url }}).

And what is the spike? With $$u=f_\lambda$$ the metric $$u^{4/(n-2)}\lvert dx\rvert^2$$ is a round sphere without one point. It is the map of the ball that you saw above, for every $$\lambda$$. So a sequence that breaks turns into a ball.

{% include fig.liquid name="ya-landscape" alt="Price along a road from a spike to a constant function, for four values of V" caption="Functions on the torus of dimension three, from a spike on the left to a constant on the right, for constant V. The price here is half the integral of |⁠∇⁠u⁠|² + Vu², divided by the cube root of the integral of u⁶. The spike always costs 2.739. If V is 1 or 3, the other end is cheaper. If V is 8, you go down to the left for ever." %}

## The price of a ball

Let $$Y(M)$$ be the infimum of $$Y(u)$$ over all $$u>0$$. You can always put a small spike somewhere, and so

$$
Y(M)\le Y(S^n)=n(n-1)\operatorname{vol}(S^n)^{2/n},
$$

which is 43.82 for $$n=3$$. Aubin proved that if $$Y(M)<Y(S^n)$$, then there is a cheapest $$u$$, and it solves the equation. So you only have to find one shape that costs less than a ball.

{% include fig.liquid name="ya-who" alt="A list of four cases and who solved them" caption="Who found it, and when." %}

Aubin takes a spike and cuts it off. In dimension six and more the curvature around the point then makes it cheaper than a ball, unless the space is conformally flat. In the other cases this local trick does not help, and you have to use the whole space.

Schoen’s idea is to replace the foot of the spike by the Green’s function $$G$$ of the operator $$-\frac{4(n-1)}{n-2}\Delta+S$$. Near its pole $$p$$, for $$n=3$$ and in good coordinates, it is a multiple of

$$
\frac1{\lvert x\rvert}+A+O(\lvert x\rvert) .
$$

If $$A>0$$, you win. Now take $$M\setminus\{p\}$$ with the metric $$G^{4/(n-2)}g$$. The point $$p$$ goes to infinity, and far out the space is nearly flat and has scalar curvature zero, like empty space around a star. In general relativity $$A$$ is its mass, up to a factor. The positive mass theorem of Schoen and Shing-Tung Yau says that $$A>0$$, except when the space is flat, and then $$M$$ was a round sphere from the beginning.

## Necklaces

The demo is $$S^1\times S^2$$, a ring of length $$L$$ times a sphere of radius one. It has $$S=2$$. Let $$u$$ depend only on the place $$t$$ on the ring and ask for the curvature 6 of the unit ball $$S^3$$. Then the sphere at $$t$$ has the radius $$R=u^2$$, and the equation is

$$
-8u''+2u=6u^5 .
$$

Multiply by $$u'$$ and integrate. There is a constant $$E$$ with

$$
(R')^2=R^2-R^4-4ER .
$$

{% include fig.liquid name="ya-orbits" alt="Closed curves around a point, inside a curve with a corner" caption="One curve for each E. The point is the tube, with radius 1/√3. If you go around a curve once, you have passed one bead. The outer curve is the ball. Its neck has radius zero, and you never get there." %}

Close to the tube, one round takes the time $$2\pi$$. On the outer curves it takes longer, and you can have as much time as you like. So $$k$$ beads fit on the ring exactly if $$L>2\pi k$$, and if you do not count turning, there are

$$
\Big\lceil\frac{L}{2\pi}\Big\rceil
$$

shapes. I like that the number of solutions of a differential equation is just the length of a ring, divided and rounded up.

{% include fig.liquid name="ya-beads" alt="One bead on rings of length 6.4, 7, 8, 10 and 14" caption="One bead on longer and longer rings. The two brown ends belong together. The more room it has, the more it looks like a ball." %}

{% include fig.liquid name="ya-branches" alt="Price against length, with a new branch at every multiple of two pi" caption="What they cost. At every multiple of 2π a new necklace leaves the tube. One bead is the cheapest from the moment it exists, and it always costs less than a ball. That is Aubin’s condition." %}

The button follows the flow of Richard Hamilton, $$\partial_t g=-(S-\bar S)\,g$$, where $$\bar S$$ is the mean of $$S$$. The price never goes up. On spaces like this one it always arrives, which [Rugang Ye proved in 1994](https://doi.org/10.4310/jdg/1214454674). He is not the Ye of [the other page]({{ '/demos/fano/' | relative_url }}). If you start with two beads and pull at one of them, it eats the other.

I learned about this equation in Mark Stern’s course on elliptic equations in the autumn of 2026. The history is in the survey by [John Lee and Thomas Parker](https://doi.org/10.1090/S0273-0979-1987-15514-5), and what came later is in [the one by Simon Brendle and Fernando Marques](https://arxiv.org/abs/1010.4960). December 2026.

</div>
