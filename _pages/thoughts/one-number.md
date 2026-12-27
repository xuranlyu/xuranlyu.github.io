---
layout: academic
title: One number from a whole path
permalink: /thoughts/one-number/
description: How large is a random walk? A proof with waves and the ordinary central limit theorem, where the usual one needs Donsker’s theorem.
math: true
---

<style>
  .essay { max-width: 46rem; padding-bottom: var(--section); }
  .essay h2 { font-size: clamp(1.45rem, 2.2vw, 1.7rem); margin-top: 2.6rem; }
  .essay h2 + p { margin-top: 0.9rem; }
  .essay mjx-container[display="true"] { overflow-x: auto; overflow-y: hidden; max-width: 100%; padding-block: 0.2rem; }
  .on-lab { margin-block: 1.8rem 2rem; padding-block: 1.2rem; border-block: 1px solid var(--line); }
  .on-lab svg { display: block; width: 100%; overflow: visible; }
  .on-lab svg text { fill: var(--muted); font-size: 12px; }
  .on-lab path { fill: none; }
  .on-lab .grid { stroke: var(--line); stroke-width: 1; }
  .on-lab .walk { stroke: var(--ink); stroke-width: 1; }
  .on-lab .waves { stroke: var(--clay); stroke-width: 2.4; }
  .on-lab .limit { stroke: var(--clay); stroke-width: 2; }
  .on-lab .bar { fill: var(--accent); opacity: 0.3; }
  .on-lab .row { display: flex; flex-wrap: wrap; gap: 0.5rem 0.7rem; align-items: center; margin-block: 0 0.9rem; }
  .on-lab .row + svg { margin-top: 0.4rem; }
  .on-lab label { display: flex; flex: 1 1 16rem; flex-wrap: wrap; gap: 0.2rem 0.8rem; align-items: center; }
  .on-lab input { flex: 1 1 8rem; min-width: 0; accent-color: var(--accent); cursor: pointer; }
  .on-lab output { min-width: 1.6rem; font-variant-numeric: tabular-nums; }
  .on-lab button { padding: 0.35rem 0.8rem; border: 1px solid var(--line); border-radius: 0.4rem; background: transparent; color: var(--text); cursor: pointer; }
  .on-lab button[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); }
  .on-lab .said { margin: 0.9rem 0 1.6rem; min-height: 3.4em; font-variant-numeric: tabular-nums; }
  .on-lab .said b { font-weight: 600; color: var(--ink); }
  .on-lab .said b.w { color: var(--clay); }
</style>

<header class="page-head">
  <h1>One number from a whole path</h1>
  <p>How large is a random walk? You can ask Donsker’s theorem, or you can ask the coins.</p>
</header>

<article class="essay ruled" markdown="1">

Toss a coin 1,024 times. Go one step up for heads and one step down for tails. After every toss, square your distance from zero. At the end add up all the squares and divide by 1,024².

{% include fig.liquid name="on-law" alt="Five random walks with a number at the end of each, and the distribution of this number for 200,000 walks with the limit curve" caption="<span class='w'>Left</span><span class='n'>Above</span>, five walks with their numbers. The brown one comes back later. <span class='w'>Right</span><span class='n'>Below</span>, the numbers of 200,000 walks. With 16 tosses their law is already close to the limit." %}

If you do it again you get a different number, and it does not help to toss more often. After a million tosses the next walk would still give you something else. What settles is the law of the number. In the limit it is below one half about two times out of three, and one time in twenty it is above 1.66.

Economists need this law. When they ask whether a price wanders about like such a walk, this number is in the denominator of the test by Dickey and Fuller. I wrote about that test in [DF, ADF and Johansen through two L² spaces]({{ '/thoughts/df-adf-johansen/' | relative_url }}). Here I only want to know where the law comes from.

## The usual road

Let $$x_t$$ be the place after $$t$$ tosses. Squeeze a walk of $$n$$ tosses into a picture of width one,

$$
X_n(r)=\frac{x_t}{\sqrt n}\qquad\text{for }\ \frac{t-1}n<r\le\frac tn .
$$

Donsker’s theorem says that this random curve converges in distribution to a Brownian motion $$W$$, and it says so about the whole curve at once. Our number is a continuous function of the curve. So by the continuous mapping theorem

$$
\frac1{n^2}\sum_{t=1}^nx_t^2=\int_0^1X_n^2\,dr\ \longrightarrow\ \int_0^1W^2\,dr
$$

in distribution. The proof is over, and it took two lines.

But look at how much the theorem knows. It also knows about the highest point of the walk, the time when the walk gets there, and the last visit to zero. To know all this it has to control how much the curve can move in any short stretch of time. I only asked for one number.

## A length does not care about the axes

The integral of a square is a length, squared, in the space $$L^2[0,1]$$. The length of an arrow does not change if you choose other axes. For $$m=1,2,3,\dots$$ take

$$
e_m(r)=\sqrt2\,\sin\bigl((m-\tfrac12)\pi r\bigr).
$$

These are waves that start at zero, as the walk does, and together they are an orthonormal basis, a full set of axes. Let $$z_m=\int_0^1X_n(r)\,e_m(r)\,dr$$ be the amount of wave number $$m$$ in the walk. Then Parseval’s identity says

$$
\frac1{n^2}\sum_{t=1}^nx_t^2=\sum_{m=1}^\infty z_m^2 .
$$

There is no limit in this line. It is true for every walk.

{% include fig.liquid name="on-stack" alt="One walk in front, and behind it the first six waves that it is made of, each with its share of the number" caption="In front is the brown walk from the first picture. Behind it are its first six waves, each with its z². Together they have 0.502 of the 0.512, and the brown curve is their sum." %}

{::nomarkdown}

<div class="on-lab" id="on-lab" data-src="{{ '/assets/profile/data/one-number.json' | relative_url }}">
  <div class="row"><button type="button" class="toss">Toss again</button> <label>Waves <input type="range" min="1" max="40" value="3" step="1"> <output>3</output></label></div>
  <div class="row sizes" role="group" aria-label="Number of tosses"><span>Tosses</span> <button type="button" value="16" aria-pressed="false">16</button><button type="button" value="64" aria-pressed="false">64</button><button type="button" value="256" aria-pressed="false">256</button><button type="button" value="1024" aria-pressed="true">1,024</button></div>
  <svg class="path" role="img" aria-label="A random walk and the sum of its first waves"></svg>
  <p class="said"></p>
  <div class="row"><button type="button" class="more">200 more walks</button> <span class="count"></span></div>
  <svg class="law" role="img" aria-label="The numbers of all walks so far, with the limit curve"></svg>
</div>
{:/}

## Every wave is a sum of coins

Call the tosses $$\xi_1,\xi_2,\dots$$, each of them $$1$$ or $$-1$$. Toss number $$j$$ is in the walk from that moment on, so

$$
z_m=\frac1{\sqrt n}\sum_{j=1}^ng_m\Bigl(\frac{j-1}n\Bigr)\,\xi_j ,
$$

where a toss at time $$u$$ gets the weight

$$
g_m(u)=\int_u^1e_m(r)\,dr=\frac{\sqrt2\,\cos\bigl((m-\frac12)\pi u\bigr)}{(m-\frac12)\pi}.
$$

These weights are fixed before anybody tosses a coin. So $$z_m$$ is a weighted sum of independent coins, and for that you do not need a theorem about curves. The central limit theorem is enough, in the version by Lindeberg. In the limit $$z_m$$ is normal with mean zero and variance

$$
\int_0^1g_m(u)^2\,du=\frac1{(m-\frac12)^2\pi^2}.
$$

The same works for any finite number of waves together. The functions $$g_m$$ are orthogonal to each other, so in the limit the $$z_m$$ are independent.

## All the other waves

There are infinitely many waves, and the central limit theorem only takes care of finitely many. What about the rest? Keep the first $$K$$. The coins are independent and $$\lvert g_m\rvert\le\sqrt2/((m-\frac12)\pi)$$, so on average the rest is

$$
\mathbb E\sum_{m>K}z_m^2\ \le\ \sum_{m>K}\frac2{(m-\frac12)^2\pi^2}\ \le\ \frac2{\pi^2K}.
$$

There is no $$n$$ on the right side, and this is what makes the proof work. On average a walk of a million tosses has no more than this in its fast waves, and neither has a walk of four.

{% include fig.liquid name="on-tail" alt="Six rows of curves for walks of 4 to 4,096 tosses, each below the same bound" caption="Blue is what is left on average after the first waves, for walks of 4 to 4,096 tosses. Brown is the bound, and it is the same in every row." %}

Now cut at $$K$$, let $$n$$ go to infinity, and only then let $$K$$ go to infinity. What comes out is

$$
\frac1{n^2}\sum_{t=1}^nx_t^2\ \longrightarrow\ \sum_{m=1}^\infty\frac{Z_m^2}{(m-\frac12)^2\pi^2}
$$

in distribution, where $$Z_1,Z_2,\dots$$ are independent standard normal variables.

You can read something off this formula. The first term has 81% of the mean. So the number is mostly the square of a single normal variable, and that is why it is often small and now and then very large. On the usual road you arrive at $$\int_0^1W^2$$ and still have to find its law, and then you need the same waves.

## What a length does not see

This road is shorter because it does not go as far. In $$L^2$$ a function that is one on a very short interval is almost zero.

{% include fig.liquid name="on-spike" alt="Three functions that are one on shorter and shorter intervals" caption="Three functions with the same highest point. Their lengths go to zero." %}

So the waves tell you nothing about the highest point of the walk, and for that I would go back to Donsker. The last place $$x_n$$ has the same problem, but there it can be repaired. $$x_n/\sqrt n$$ is a sum of coins too, with all weights equal to one, and you can carry it along as one more number. For the simplest Dickey–Fuller test nothing else is missing, because what stands in the numerator is

$$
\sum_{t=1}^nx_{t-1}\,\xi_t=\tfrac12\bigl(x_n^2-n\bigr).
$$

Donsker’s theorem is one payment for everything. With the waves you pay for each question, and you see what you pay for.

## None of this is new

To write a random path in the waves that suit it is the Karhunen–Loève expansion. [Anderson and Darling](https://doi.org/10.1214/aoms/1177729437) found the limits of such statistics in 1952, and in 1972 [Durbin and Knott](https://doi.org/10.1111/j.2517-6161.1972.tb00908.x) took one of them apart into its waves, the one by Cramér and von Mises. [Oliveira and Suquet](https://dml.cz/dmlcz/118758) proved in 1995 that the whole curve $$X_n$$ converges in $$L^2[0,1]$$, even for steps that depend on each other a little. Their proof has the same two parts, a bound for the tail of a basis and a central limit theorem for weighted sums. Mine is the easy case.

I still like that there are two proofs. The number does not know which one you are going to use. In [Found, not made]({{ '/thoughts/found-not-made/' | relative_url }}) I wrote about two roads to one curve. This is a small example, and you can check it with a coin.

December 2026.

</article>

<script defer src="{{ '/assets/profile/essays/one-number.js' | relative_url | bust_file_cache }}"></script>
