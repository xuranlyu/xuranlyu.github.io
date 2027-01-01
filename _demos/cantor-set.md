---
layout: academic
title: The Cantor staircase
description: Remove the middle thirds of an interval and see how a function can rise while its derivative is zero almost everywhere.
short: "A function that rises while its derivative is zero almost everywhere."
lead: Choose a point, then move the stage slider. Watch what happens to the total length of the surviving intervals as their number doubles.
topic: Measure theory
demo: cantor-set
order: 2
figure: cantor
color: clay
math: true
---

<div class="demo-widget" id="cantor-demo">
  <div class="demo-controls">
    <label>Stage n <input aria-label="Stage n" type="range" min="0" max="10" step="1" value="3" data-role="n" /> <span class="v" data-role="n-out">3</span></label>
    <div class="demo-seg" role="group" aria-label="Pick a point">
      <button type="button" data-p="1" data-q="4">1/4</button>
      <button type="button" data-p="3" data-q="4">3/4</button>
      <button type="button" data-p="1" data-q="3">1/3</button>
      <button type="button" class="is-on" data-p="1" data-q="2">1/2</button>
      <button type="button" data-p="1" data-q="10">1/10</button>
    </div>
  </div>
  <canvas data-role="main" height="430" aria-label="The sets C_0 to C_n and the graph of the Cantor function"></canvas>
  <p class="demo-caption">The upper bars show the sets C₀ through Cₙ. The lower plot compares the limiting function F (thin) with its approximation Fₙ (thick). Choose a fraction above or drag on the graph. Dragged points are rounded to six decimal places.</p>
  <div class="demo-readout" aria-live="polite">
    <div><span class="k">intervals in C<sub>n</sub></span><span class="v" data-role="count">–</span></div>
    <div><span class="k">each of length</span><span class="v" data-role="len">–</span></div>
    <div><span class="k">λ(C<sub>n</sub>)</span><span class="v" data-role="measure">–</span></div>
    <div><span class="k">x</span><span class="v" data-role="x">–</span></div>
    <div><span class="k">F(x)</span><span class="v" data-role="F">–</span></div>
    <div><span class="k">status</span><span class="v" data-role="status">–</span></div>
  </div>
  <div class="demo-readout demo-readout-wide">
    <div><span class="k">x in base 3</span><span class="v demo-digits" data-role="tern">–</span></div>
    <div><span class="k">F(x) in base 2</span><span class="v demo-digits" data-role="bin">–</span></div>
  </div>
</div>

<div class="explanation" markdown="1">

## How can a set of length zero be uncountable?

Start with the interval $$C_0=[0,1]$$. At each step, remove the open middle third of every remaining interval. The first step leaves $$[0,1/3]$$ and $$[2/3,1]$$. After $$n$$ steps we have $$2^n$$ intervals of length $$3^{-n}$$. Their total length is

$$
\lambda(C_n)=2^n\cdot 3^{-n}=(2/3)^n.
$$

The Cantor set $$C$$ lies inside every $$C_n$$. Its length is at most $$(2/3)^n$$ for every $$n$$, so it has measure zero.

Each sequence of left and right choices still picks out a unique point. In base three those choices are the digits 0 and 2. A point belongs to $$C$$ if it has _some_ ternary expansion using just these two digits. For example, $$1/3=0.1000\ldots_3=0.0222\ldots_3$$. The second expansion shows why this endpoint survives.

{% include fig.liquid name="ca-digits" alt="Five steps of the Cantor set with one path through them" caption="The first five steps. Every left turn writes a 0 and every right turn a 2, and no two paths end at the same point. There are as many paths as there are sequences of 0 and 2, although the length goes to zero." %}

## From ternary digits to a staircase

On $$C$$, replace each 2 in that expansion by a 1 and read the result in base two. Every binary sequence can be obtained this way, so the map reaches the entire interval $$[0,1]$$. That also proves that $$C$$ is uncountable.

For a point in a removed interval, take the digits up to the first 1 in base three, convert the preceding digits as above, keep that 1, and fill the rest with zeros. This makes the function constant across each gap. Try the buttons for $$1/3$$ and $$1/2$$. Both give $$F(x)=1/2$$, although only the first point belongs to $$C$$.

At stage $$n$$ the approximation $$F_n$$ rises linearly over the remaining intervals and is flat elsewhere. It gains $$2^{-n}$$ on each interval. The limit stays between the same endpoint values, so

$$
\sup_{0\le x\le1}|F_n(x)-F(x)|\le 2^{-n}.
$$

{% include fig.liquid name="ca-steps" alt="The first three approximations and the limit" caption="The first approximations. The limit has to stay inside the shaded band, which is half as high at each step." %}

This uniform bound makes the limit continuous. Almost every point lies in a gap, where the derivative is zero. Consequently,

$$
\int_0^1 F'(x)\,dx=0,\qquad F(1)-F(0)=1.
$$

The missing hypothesis in the fundamental theorem of calculus is **absolute continuity**. The distribution associated with this staircase has no point masses, yet assigns all its probability to a set of length zero. This is a singular continuous distribution.

This staircase is also the small picture in the tab of your browser. I chose it because that is how I climb. I am slow, and sometimes I stand still.

</div>
