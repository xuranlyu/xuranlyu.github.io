---
layout: academic
title: Twenty-seven straight lines
description: A curved surface with exactly 27 straight lines in it, sixteen polygons on squared paper and the number twelve. This is the geometry of Gino Fano.
short: "A curved surface with exactly 27 straight lines in it."
lead: Some curved surfaces have straight lines in them. This one has exactly 27. It belongs to a kind of space that is named after Gino Fano, and one theorem about these spaces is by David Ye, whose teaching assistant I am.
topic: Algebraic geometry · Fano varieties
demo: fano
order: 1.7
figure: fano
color: clay
math: true
story: true
---

<section class="story" data-for="fano-demo" aria-label="The story">
  <ol>
    <li data-do="click [data-pick=none]; set pinch 0; slide turn 0 70">
      <h2>London and Dublin, 1849</h2>
      <p>Arthur Cayley and George Salmon write letters about surfaces that are given by an equation of degree three. Such a surface is curved. But there are straight lines in it, and Cayley sees that their number cannot be infinite. Salmon counts them. There are always 27.</p>
    </li>
    <li data-do="set pinch 0; click [data-pick=one]">
      <h2>Everyone meets ten</h2>
      <p>Tap a line. Now the lines that meet it stay brown, and the others fade. There are ten of them, whichever line you take. The other sixteen pass it by.</p>
    </li>
    <li data-do="click [data-pick=none]; slide pinch 0 60">
      <h2>They leave in pairs</h2>
      <p>If you count with complex numbers, there are always 27. If you want to see them, it depends. In 1858 Ludwig Schläfli finds that only four numbers are possible, 27, 15, 7 and 3. Change the surface slowly and watch the necks. Each time one closes, some of the lines fall together in pairs, and then they are gone.</p>
    </li>
    <li data-do="click [data-pick=none]; slide pinch 60 100">
      <h2>Turin, 1901 to 1938</h2>
      <p>Gino Fano spends his life on spaces like this one, but of dimension three. He looks for all of them. In 1938 the Fascist laws take his chair away, because he is a Jew. He is 67. He goes to Switzerland, and there he teaches Italian students in a camp near Lausanne. Today the spaces have his name.</p>
    </li>
    <li data-do="click [data-pick=none]; slide pinch 100 0">
      <h2>1994</h2>
      <p>On this surface most points have no straight line at all. What if a Fano space had a straight line through every point in every direction? Yun-Gang Ye proves in seven pages that then it is projective space, and nothing else. In 1996 he leaves for finance, and later he is the chief risk officer of large firms. Now he teaches algorithmic trading at Duke as David Ye, and I am his teaching assistant.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="fano-demo" data-src="{{ '/assets/profile/data/cubic-lines.json' | relative_url }}">
  <p class="demo-caption fa-status" data-role="status">Loading the lines …</p>
  <canvas class="fa-surface" data-role="surface" tabindex="0" role="application" aria-label="A cubic surface with its straight lines. Drag or use the arrow keys to turn it. Tap a line to see which other lines meet it."></canvas>
  <p class="fa-under">Drag to turn it. Tap a line.</p>
  <div class="demo-controls fa-sliders">
    <label>Change the surface <input type="range" min="0" max="100" step="0.25" value="0" data-role="pinch"></label>
    <label>Turn <input type="range" min="-180" max="180" step="1" value="0" data-role="turn"></label>
    <div class="demo-seg small-words"><button type="button" data-pick="one">Pick a line</button><button type="button" data-pick="none">All lines</button></div>
  </div>
  <div class="demo-readout fa-numbers">
    <div><span class="k">straight lines that you see</span><span class="v" data-role="count">27</span></div>
    <div><span class="k">lines that are complex</span><span class="v" data-role="lost">0</span></div>
    <div><span class="k">your line meets</span><span class="v" data-role="meeting">tap a line</span></div>
  </div>
  <p class="demo-caption" data-role="caption"></p>
</div>

<style>
  .fa-surface { height: 540px; }
  .demo-widget:not(.simulation) .fa-surface { cursor: grab; }
  .fa-status { margin: 0; }
  .fa-status:empty { display: none; }
  .fa-under { margin: 0.4rem 0 1.1rem; text-align: center; font-size: 0.87rem; color: var(--muted); }
  .fa-sliders { justify-content: flex-start; margin-bottom: 0.4rem; }
  .fa-numbers { grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); }
  .explanation #twelve { margin-block: 1.8rem 2.2rem; }
  .tw-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1.4rem; }
  .tw-pair h3 { margin: 0 0 0.4rem; font: 500 0.94rem var(--sans); color: var(--muted); }
  .tw-pair svg { display: block; width: 100%; max-width: 320px; }
  .tw-pair circle { fill: var(--muted); }
  .tw-pair .band { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 2.2; }
  .tw-pair .on { fill: var(--accent); }
  .tw-pair .zero { fill: var(--ink); }
  .tw-pair .bad { fill: var(--clay); }
  .tw-pair .hit { fill: transparent; cursor: pointer; }
  .tw-pair .hit:hover { fill: var(--accent); fill-opacity: 0.18; }
  .tw-sum { margin: 0.8rem 0 0; min-height: 2.2rem; font: 1.7rem var(--serif); color: var(--ink); }
  .tw-tell { min-height: 3.4em; margin: 0.2rem 0 0.8rem; }
  .tw-tray { display: grid; grid-template-columns: repeat(auto-fill, minmax(46px, 1fr)); gap: 0.35rem; margin: 0.9rem 0 0.3rem; }
  .tw-tray button { padding: 0; border: 1px solid var(--line); border-radius: 0.35rem; background: transparent; }
  .tw-tray button.have { cursor: pointer; }
  .tw-tray button.have:hover { border-color: var(--accent); }
  .tw-tray svg { display: block; width: 100%; }
  .tw-tray polygon { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.6; }
  .tw-tray circle { fill: var(--ink); }
  .tw-tray text { fill: var(--muted); font-size: 15px; }
  @media (max-width: 740px) {
    .fa-surface { height: 380px; }
    .tw-pair { gap: 0.7rem; }
  }
</style>

<div class="explanation" markdown="1">

## What makes a space Fano

Let $$X$$ be a complex manifold of dimension $$n$$. Its **canonical bundle** $$K_X=\Lambda^n\Omega^1_X$$ is the line bundle whose sections look like $$f\,dz_1\wedge\dots\wedge dz_n$$ in local coordinates. A line bundle on $$X$$ is **ample** if the sections of some power of it embed $$X$$ into a projective space. A smooth projective $$X$$ is a **Fano manifold** if the dual bundle $$-K_X$$ is ample.

That is the definition, and it does not sound like geometry. But by Yau’s solution of the Calabi conjecture it is the same as to say that $$X$$ has a Kähler metric with positive Ricci curvature. Fano spaces are the ones that are curved like a ball.

{% include fig.liquid name="fa-three" alt="A sphere, a torus and a surface with two holes" caption="In dimension one there are three kinds of closed curves, which are surfaces to the eye. Only the first is Fano, and there is exactly one of them." %}

A smooth surface of degree $$d$$ in projective space of dimension three has $$K_X=\mathcal O(d-4)$$. So it is Fano exactly for $$d=1$$, 2 and 3, and the cubic surface is the last one.

## Why there are 27

Take a plane and choose six points, no three on a line and not all six on a conic. Now blow each of them up, which means that you replace the point by the line of all directions through it. The result is a smooth cubic surface, and over the complex numbers every smooth cubic surface can be made in this way. Its straight lines come from three places.

{% include fig.liquid name="fa-six" alt="Six points, the fifteen lines through two of them, and the six conics through five of them" caption="The six points themselves, the 15 lines through two of them, and the six conics that miss one of them. That makes 6 + 15 + 6 = 27." %}

On the surface you cannot tell which was which. You can pick other six lines that do not meet each other, press them down to points, and get a plane again.

The surfaces that you see above are given by five planes. Take

$$
X_0+X_1+X_2+X_3+X_4=0,\qquad a_0X_0^3+a_1X_1^3+a_2X_2^3+a_3X_3^3+a_4X_4^3=0 .
$$

If all the $$a_i$$ are 1, this is the surface of Alfred Clebsch, on which all 27 lines are real. Fifteen of them are easy to find. On $$X_0=0$$, $$X_1+X_2=0$$, $$X_3+X_4=0$$ the second equation holds by itself. The other twelve need $$\sqrt5$$. At ten points of this surface three lines meet.

{% include fig.liquid name="fa-stages" alt="Four surfaces with 27, 15, 7 and 3 real lines" caption="Four surfaces from the slider. A neck closes when some choice of signs makes ±1/√a₀ ± 1/√a₁ ± 1/√a₂ ± 1/√a₃ ± 1/√a₄ equal to zero. I let the numbers grow at different speeds, so that the necks close one after the other." %}

When a neck closes, six lines run through the point, and each of them is two lines that have fallen together. After that these twelve are complex. This takes you from 27 to 15. For the next neck some of the twelve are already gone, and you lose eight, and then four.

## Sixteen polygons and the number twelve

Some Fano spaces can be drawn on squared paper. Take a polygon with its corners on the grid and with exactly one grid point inside. Put pins into the grid and find them all.

{::nomarkdown}

<div class="demo-widget" id="twelve">
  <div class="tw-pair">
    <div><h3>Your polygon</h3><svg viewBox="0 0 208 208" data-role="board" role="group" aria-label="A grid of points. Tap points to stretch a band around them."></svg></div>
    <div><h3>Its partner</h3><svg viewBox="0 0 208 208" data-role="dual" role="img" aria-label="The partner of your polygon"></svg></div>
  </div>
  <p class="tw-sum" data-role="sum"></p>
  <p class="tw-tell" data-role="tell" aria-live="polite"></p>
  <div class="demo-seg small-words"><button type="button" data-role="swap">Go to the partner</button><button type="button" data-role="clear">Take all pins out</button><button type="button" data-role="give">Give me one</button></div>
  <div class="tw-tray" data-role="tray"></div>
  <p class="demo-caption">You have found <span data-role="found">2 of 16</span>. Two polygons count as the same if a change of the grid, (x, y) to (ax + by, cx + dy) with whole numbers and ad − bc = ±1, takes one to the other.</p>
</div>
{:/}

The partner of a polygon $$P$$ is

$$
P^\circ=\{\,y\in\mathbb R^2:\ \langle x,y\rangle\ge-1\ \text{ for all }x\in P\,\}.
$$

It has its corners on the grid again, and the partner of the partner is $$P$$. Count the grid points on the two rims. You always get twelve.

I would not believe this without a reason. The reason is a surface. The arrows from the middle point to the points on the rim of $$P$$ tell you how to glue a smooth surface out of pieces $$\mathbb C^2$$, one arrow for each. Its Euler characteristic $$e$$ is the number of points on the rim of $$P$$, and the self-intersection $$K^2$$ of its canonical class is the number of points on the other rim. For every surface of this kind Max Noether’s formula says $$K^2+e=12$$.

## Lists that end

Fano did not find all his spaces of dimension three, and some of his proofs had gaps. Around 1980 Vasily Iskovskikh, Shigefumi Mori and Shigeru Mukai had a list of 104 families. In 2003 Mori and Mukai added one that they had overlooked.

{% include fig.liquid name="fa-list" alt="Numbers of Fano families and of reflexive polytopes in dimensions one to four" caption="How many there are, up to deformation, and how many polytopes with one point inside have a partner on the grid. The last number is from Maximilian Kreuzer and Harald Skarke, who needed it for string theory." %}

János Kollár, Yoichi Miyaoka and Mori proved in 1992 that in every dimension there are only finitely many families. In dimension four nobody knows how many.

## Bend and break

Mori had shown before that every Fano space is full of curves that are spheres. More exactly, through every point there is a rational curve $$C$$ with $$-K_X\cdot C\le n+1$$. He takes any curve, holds two points of it and moves the rest. It cannot move for ever without breaking, and the pieces are simpler than the curve was.

{% include fig.liquid name="fa-break" alt="An ellipse through four fixed points gets longer and becomes two parallel lines" caption="Ellipses through four fixed points. Move them, and at one moment the ellipse is two straight lines." %}

To have enough room for moving, he leaves the complex numbers and works where $$p=0$$ for a prime $$p$$. There $$(x+y)^p=x^p+y^p$$, and you can wind a curve around itself as often as you like. Then he comes back. Nobody has found a proof without this detour so far.

## Straight in every direction

{% include fig.liquid name="fa-degree" alt="Lines through a point of a plane, of a hyperboloid and of a cubic surface" caption="How many straight lines run through a typical point? In the plane there is one for every direction. On a surface of degree two there are two, and on a cubic surface there is usually none." %}

A **projective connection** on $$X$$ is a holomorphic rule that says, for every point and every direction, which curve through this point counts as straight. Projective space has one, given by its lines. It is called **normal** if it satisfies the same normalisation as that one. You can say when such a rule exists without speaking of curves. The Atiyah class $$a(\Omega^1_X)$$, which measures whether $$\Omega^1_X$$ has a holomorphic connection, must look as it does on projective space,

$$
a(\Omega^1_X)=\mathrm{id}\otimes\frac{c_1(K_X)}{n+1}+\frac{c_1(K_X)}{n+1}\otimes\mathrm{id}\qquad\text{in }H^1(X,\Omega^1_X\otimes T_X\otimes\Omega^1_X).
$$

Shoshichi Kobayashi and Takushiro Ochiai had asked which Fano manifolds have one. [The answer of Yun-Gang Ye](https://doi.org/10.1142/S0129167X94000164) is that only $$\mathbb P^n$$ does. So if a space is curved like a ball and is straight in every direction, you know everything about it.

This page is here because of him.

The lines were followed by computer from Clebsch’s surface to all the others, with all 27 checked at each step. Other sources are [Schläfli’s count](https://arxiv.org/abs/2002.10367), [the 105 families](https://arxiv.org/abs/2609.27942), [the polytopes](https://arxiv.org/abs/hep-th/0002240), [the memories of Fano’s son](https://mathshistory.st-andrews.ac.uk/Extras/Fano_memories) and [the definition of the connection](https://arxiv.org/abs/math/0210117). December 2026.

</div>
