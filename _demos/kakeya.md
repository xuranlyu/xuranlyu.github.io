---
layout: academic
title: Room for a needle
description: Cut a triangle, slide the pieces together, and the area goes to zero while a needle still fits in every direction. How large is that zero?
short: "Cut a triangle, slide the pieces together, and a needle still fits in every direction."
lead: How little room does a needle need to point in every direction? As little as you like. In 2026 a Fields Medal went to the question of how large that nothing is.
topic: Geometric measure theory · Kakeya sets
demo: kakeya
order: 1.6
figure: kakeya
color: clay
math: true
story: true
---

<section class="story" data-for="kakeya-demo" aria-label="The story">
  <ol>
    <li data-do="set slide 0; set cuts 0; slide turn -30 30">
      <h2>Japan, 1917</h2>
      <p>Sōichi Kakeya publishes a list of 54 problems. In one of them a needle of length one lies on a table. You want to turn it all the way around, and you want to use as little of the table as possible. A disc will do. A triangle of height one is smaller. Kakeya knows a shape with three points that is smaller still, and he thinks that nothing can beat it.</p>
    </li>
    <li data-do="set turn 0; set slide 0; set cuts 3">
      <h2>Russia, 1919</h2>
      <p>Abram Besicovitch does not know about the needle. He has a question about Riemann’s integral, and for that he needs a strange set in the plane. It contains a segment in every direction, and its area is zero. He prints it in a journal that soon stops appearing, so hardly anybody sees it.</p>
    </li>
    <li data-do="set turn 0; set cuts 4; slide slide 0 100">
      <h2>Cut and slide</h2>
      <p>This is how such a set is made. Cut the triangle into strips, all of them through the tip, and push the strips over each other. Nothing is turned, so every needle keeps its direction. But now the strips lie on top of each other, and the area goes down.</p>
    </li>
    <li data-do="set cuts 7; set slide 100; slide turn -30 30">
      <h2>They are all still there</h2>
      <p>Turn the needle. For every direction that the triangle had there is still a place, somewhere in the tree. With 128 strips there is less than a quarter of the area left. More strips leave less, and it goes on like that down to zero.</p>
    </li>
    <li data-do="set turn 0; set slide 100; set cuts 10">
      <h2>Philadelphia, July 2026</h2>
      <p>In space it is the same. A set can hold a needle in every direction and have no volume at all. Is it small, then? Hong Wang and Joshua Zahl proved in 2025 that it is not. Measured in the right way it has three dimensions, as many as space itself. In Philadelphia Wang receives the Fields Medal.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="kakeya-demo">
  <div class="demo-controls">
    <label>Strips <input type="range" min="0" max="10" step="1" value="4" data-role="cuts"> <span class="v" data-role="cuts-out">16</span></label>
    <label>Slide them together <input type="range" min="0" max="100" step="1" value="0" data-role="slide"></label>
  </div>
  <canvas class="ka-main" data-role="main" role="img" aria-label="A triangle cut into strips"></canvas>
  <div class="demo-controls ka-turn">
    <label>Turn the needle <input type="range" min="-30" max="30" step="0.1" value="0" data-role="turn"> <span class="v" data-role="turn-out">0°</span></label>
    <div class="demo-seg"><button type="button" data-role="sweep">Turn it for me</button></div>
  </div>
  <div class="demo-readout">
    <div><span class="k">strips</span><span class="v" data-role="strips">16</span></div>
    <div><span class="k">area, if the needle has length 1</span><span class="v" data-role="area">0.577</span></div>
    <div><span class="k">left of the triangle</span><span class="v" data-role="left">100%</span></div>
  </div>
  <canvas class="ka-bars" data-role="bars" role="img" aria-label="Bars that compare the areas of a disc, a triangle, Kakeya’s deltoid and three trees"></canvas>
  <p class="demo-caption">The triangle holds needles in directions over 60 degrees. Three of them, each turned by 60 degrees, hold a needle in every direction. The last bar is the area of three figures like the one above.</p>
</div>

<style>
  .ka-main { height: 440px; }
  .ka-bars { height: 128px; margin-top: 1.3rem; }
  .demo-widget:not(.simulation) .ka-main, .demo-widget:not(.simulation) .ka-bars { cursor: default; touch-action: auto; }
  .ka-turn { margin: 1.2rem 0 0; justify-content: flex-start; }
  .explanation blockquote { margin: 1.3rem 0; padding-left: 1.1rem; border-left: 3px solid var(--line); color: var(--ink); }
  @media (max-width: 740px) {
    .ka-main { height: 330px; }
    .demo-widget .demo-controls input[type="range"] { width: 38vw; }
  }
</style>

<div class="explanation" markdown="1">

## What this has to do with measure theory

While I was learning measure theory this fall, I wanted to know what Hong Wang’s theorem has to do with it. Nearly everything, it turns out. The question needs Lebesgue measure, and the answer needs a finer one.

A **Kakeya set** in $$\mathbb R^n$$ is a compact set $$K$$ such that for every direction $$e\in S^{n-1}$$ there is a point $$x$$ with

$$
\{x+te : 0\le t\le 1\}\subset K .
$$

So for every direction there is a place where the needle fits. Kakeya asked for more. He wanted to turn the needle around without lifting it.

{% include fig.liquid name="ka-three" alt="A disc, a triangle and a curved shape with three points, each with many positions of a needle" caption="Three shapes in which you can turn a needle of length one. The third is called a deltoid. While the needle turns in it, both ends and one point in between stay on the edge. Julius Pál proved in 1920 that no convex shape is better than the triangle." %}

## Cut and slide

{% include fig.liquid name="ka-cut" alt="A triangle, the triangle cut in two, and the two halves pushed over each other" caption="One cut. Push the halves together by a third of the base, and one third of the area is gone. The needles in the left half still lean the same way, and so do those in the right half." %}

Now cut every half again, and again. You can choose how far each strip slides, and I let a computer search for the best choice.

{% include fig.liquid name="ka-trees" alt="Four figures made of 4, 16, 64 and 256 strips that get thinner and more branched" caption="4, 16, 64 and 256 strips. Such figures are called Perron trees, after Oskar Perron, who made Besicovitch’s construction simpler in 1928." %}

With $$2^k$$ strips the smallest area that I found is always close to $$2/(k+2)$$ of the triangle. It goes to zero, but slowly.

{% include fig.liquid name="ka-line" alt="Ten points that lie almost exactly on a straight line" caption="How many times smaller than the triangle the best tree is. Each time you double the number of strips you gain the same small step. With 128 strips, three trees are together smaller than Kakeya’s deltoid." %}

Besicovitch showed that you can go all the way. There is a compact set of area zero that holds a needle in every direction.

And can you turn a needle in such a figure? Press the button above and you see the needle jump from one strip to another. In between you have to carry it, and that needs some room too. Pál found out how to do it for almost nothing. Two strips that were neighbours have one direction in common, so you only have to move the needle to a parallel place.

{% include fig.liquid name="ka-join" alt="A needle moves along a long thin N from one place to a parallel one" caption="Push the needle along its own line, which needs no area at all. Turn it by a tiny angle, push it across, and turn it back. The further away you go, the smaller is the angle." %}

## Nothing, but how large?

A single point has area zero, and so has Besicovitch’s set. Lebesgue measure cannot tell them apart. For that you need the measures that Felix Hausdorff introduced. For $$E\subset\mathbb R^n$$, $$s\ge0$$ and $$\delta>0$$ let

$$
\mathcal H^s_\delta(E)=\inf\Big\{\sum_{j=1}^\infty(\operatorname{diam}E_j)^s : E\subset\bigcup_{j=1}^\infty E_j,\ \operatorname{diam}E_j\le\delta\Big\},
$$

$$
\mathcal H^s(E)=\lim_{\delta\to0}\mathcal H^s_\delta(E),\qquad \dim_H E=\inf\{s\ge0:\mathcal H^s(E)=0\}.
$$

You cover the set, add up and take the infimum, just as for outer measure. Two things are new. The size of a piece is taken to the power $$s$$, and the pieces have to be small.

{% include fig.liquid name="ka-jump" alt="A function that is infinite up to a point and zero after it" caption="If s is too small, the sum is infinite. If s is too large, it is zero. The place of the jump is the dimension of E." %}

A segment jumps at 1 and a square at 2. The [Cantor set]({{ '/demos/cantor-set/' | relative_url }}) jumps in between, at $$\log2/\log3$$. Where does a Kakeya set jump?

There is a second way to ask this. Let $$K_\delta$$ be the set of all points that are closer to $$K$$ than $$\delta$$. If its volume shrinks like $$\delta^{\,n-d}$$, then $$d$$ is the **Minkowski dimension** of $$K$$. It is never smaller than Hausdorff’s, and it is easier to compute.

## In the plane it is two

This proof needs only the Cauchy–Schwarz inequality. Let $$K$$ be a Kakeya set in the plane and let $$\delta=1/N$$. Take $$N$$ needles in $$K$$ whose directions are $$\delta,2\delta,\dots,N\delta$$, and let $$T_i$$ be the $$i$$-th needle with thickness $$\delta$$. All $$T_i$$ lie in $$K_\delta$$.

{% include fig.liquid name="ka-overlap" alt="Two thick needles that cross at a small angle and two that cross at a large angle" caption="Two needles of thickness δ overlap much if their directions are close, and little if they are not." %}

If two needles cross at the angle $$\alpha$$, their overlap has area at most $$\delta^2/\sin\alpha$$. Here $$\alpha=\lvert i-j\rvert \delta\le1$$ and $$\sin\alpha\ge2\alpha/\pi$$, so for $$i\ne j$$

$$
\lvert T_i\cap T_j\rvert \le\frac{\pi}{2}\,\frac{\delta}{\lvert i-j\rvert }.
$$

Let $$f=\sum_i\mathbf 1_{T_i}$$ count how many needles lie over a point. Then $$\int f=N\delta=1$$, and

$$
\int f^2=\sum_{i,j}\lvert T_i\cap T_j\rvert \le N\delta+N\cdot2\sum_{m=1}^{N}\frac{\pi}{2}\,\frac{\delta}{m}\le1+\pi(1+\log N).
$$

Since $$f$$ is zero outside $$\bigcup_iT_i$$, Cauchy–Schwarz gives

$$
1=\Big(\int f\Big)^2\le\Big\lvert\bigcup_iT_i\Big\rvert\int f^2,\qquad\text{so}\qquad \lvert K_\delta\rvert \ge\frac{1}{1+\pi\,(1+\log(1/\delta))}.
$$

This may go to zero, but more slowly than any power of $$\delta$$. So the Minkowski dimension is two. The argument is Antonio Córdoba’s, from 1977. Roy Davies had proved in 1971 that the Hausdorff dimension is two as well.

It also tells you how good the trees are. The thickness of a strip is about $$2^{-k}$$, and the area falls like $$2/(k+2)$$. Up to a constant factor nobody can do better.

## In space

The same calculation in space gives only two, and not three. The reason is that needles in space can crowd in more ways.

{% include fig.liquid name="ka-space" alt="Needles through one point, needles that all touch one needle, and needles in one plane" caption="Needles through one point, needles that touch one needle, and needles in one plane. Thomas Wolff called the second one a hairbrush, and with it he got from 2 to 5/2 in 1995." %}

{% include fig.liquid name="ka-bounds" alt="A step function from two to five halves to three" caption="What was known about the dimension of Kakeya sets in space. After Wolff, Nets Katz, Izabella Łaba and Terence Tao in 2000, and Katz and Zahl in 2019, got a tiny bit above 5/2. The step would not be visible here." %}

> **Theorem** (Hong Wang and Joshua Zahl, 2025). Every Kakeya set in $$\mathbb R^3$$ has Minkowski and Hausdorff dimension 3.

What they prove is a statement about tubes. Take a collection $$\mathbb T$$ of needles of length 1 and thickness $$\delta$$ in space, and suppose that no convex set holds too many of them. To be exact, there is a constant $$C$$ such that every convex set $$W$$ contains at most $$C\,\lvert W\rvert /\delta^2$$ needles from $$\mathbb T$$. Then for every $$\varepsilon>0$$ there is a $$c>0$$, which does not depend on $$\delta$$ or on $$\mathbb T$$, with

$$
\Big\lvert\bigcup_{T\in\mathbb T}T\Big\rvert\ \ge\ c\,\delta^{\varepsilon}\sum_{T\in\mathbb T}\lvert T\rvert  .
$$

In words, the needles hardly overlap at all. The needles of a Kakeya set, one for each direction, satisfy the condition, and the theorem follows. [The paper](https://arxiv.org/abs/2502.17655) has 127 pages, and [Tao explains the idea](https://terrytao.wordpress.com/2025/02/25/the-three-dimensional-kakeya-conjecture-after-wang-and-zahl/) in a few. In four dimensions nobody knows the answer.

The history is from [a survey of Wang’s work](https://arxiv.org/abs/2609.40161) and from [a survey of the conjecture](https://arxiv.org/abs/2512.09397). The slides in the trees come from a numerical search, so perhaps there are slightly better ones. December 2026.

</div>
