---
layout: academic
title: One of them never dies
description: A crowd walks at random in a room with deadly walls. Whoever dies is replaced by a copy of somebody else. The crowd takes the shape of a drum tone, its deaths measure chances like one in a billion, and in the end everybody has the same ancestor.
short: "A crowd walks at random in a room with deadly walls. Whoever dies is replaced by a copy of somebody else."
lead: A crowd of walkers in a room. Whoever touches a wall is dead, and is replaced by a copy of somebody else. What does the crowd look like after a long time? Ilie Grigorescu and Min Kang have proved a good part of the answer.
topic: Probability · Brownian particles
demo: immortal
order: 1.82
figure: immortal
color: blue
math: true
story: true
---

<section class="story" data-for="immortal-demo" aria-label="The story">
  <ol>
    <li data-do="off [data-role=warm]; off [data-role=family]; set people 4; set pace 1; click [data-room=one]">
      <h2>The rule</h2>
      <p>Forty walkers start at the same point. They walk at random, like grains of dust in water, and the walls are deadly. When one of them touches a wall it dies, and in the same moment one of the others, picked by chance, splits in two. So there are always forty. Follow the thin lines from the dead ones to the copies.</p>
    </li>
    <li data-do="on [data-role=warm]; off [data-role=family]; set people 8; set pace 4; click [data-room=one]">
      <h2>1996, a shape comes out</h2>
      <p>Krzysztof Burdzy, Robert Hołyst, David Ingerman and Peter March write about a rule like this one in a physics journal. The crowd keeps away from the walls, and soon you cannot see any more where it started. It settles into one shape. Make the room a drum, hit it, and wait until only the lowest tone is left. The skin then has this shape.</p>
    </li>
    <li data-do="on [data-role=warm]; off [data-role=family]; set people 9; set pace 5; click [data-room=two]">
      <h2>2004, Miami</h2>
      <p>Ilie Grigorescu at the University of Miami and Min Kang prove what happens on the way there. If there are many walkers, the crowd follows the heat equation at every moment, and chance disappears. And the dead can be counted. If every walker has died A times on average, then one walker alone, without copies, would still be alive with chance e<sup>−A</sup>.</p>
    </li>
    <li data-do="off [data-role=warm]; off [data-role=family]; set people 8; set pace 5; click [data-room=hall]">
      <h2>One in a billion</h2>
      <p>Look at the curves below the room. The brown one is the same experiment without copies. It starts with a thousand walkers, and when the chance is about one in a thousand there is nobody left to look at. The blue one goes on, down to one in a billion and further, with the same thousand walkers.</p>
    </li>
    <li data-do="off [data-role=warm]; off [data-role=family]; set people 7; set pace 3; click [data-room=maze]">
      <h2>A hole in a proof</h2>
      <p>What if the deaths come faster and faster, infinitely many in one second? Then the film would stop there. A theorem from 2000 says that this never happens, in any room. Its proof had a mistake, and one of its authors later called it irreparable. In 2012 two papers stand next to each other in the same journal, one of them by Grigorescu and Kang. They prove it for rooms that are not too rough.</p>
    </li>
    <li data-do="off [data-role=warm]; on [data-role=family]; set people 4; set pace 6; click [data-room=one]">
      <h2>The immortal</h2>
      <p>Now everybody gets a colour, and a copy keeps the colour of its original. Colours die out, and nothing brings them back. In the end there is one. Grigorescu and Kang proved that this is certain. So one of the walkers at the start is the ancestor of everybody. You only cannot tell which one, until the others are gone.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="immortal-demo">
  <div class="demo-controls">
    <div class="demo-seg small-words" role="group" aria-label="Room">
      <button type="button" data-room="one">One room</button><button type="button" data-room="two">Two rooms</button><button type="button" data-room="hall">Corridor</button><button type="button" data-room="maze">Maze</button>
    </div>
    <div class="demo-seg small-words" role="group" aria-label="What your finger does">
      <button type="button" data-tool="drop">Start here</button><button type="button" data-tool="build">Build walls</button><button type="button" data-tool="clear">Tear down</button>
    </div>
  </div>
  <canvas data-role="room" role="img" aria-label="Walkers as dots in a room with walls"></canvas>
  <p class="demo-caption im-caption" data-role="caption"></p>
  <div class="demo-controls im-controls">
    <label>Walkers <input type="range" min="0" max="9" step="1" value="8" data-role="people"> <span class="v" data-role="people-out">1,000</span></label>
    <label>Speed <input type="range" min="0" max="6" step="1" value="2" data-role="pace"> <span class="v" data-role="pace-out">4×</span></label>
    <div class="demo-seg small-words">
      <button type="button" data-role="warm">Heat</button><button type="button" data-role="family">Families</button><button type="button" data-role="play">Pause</button><button type="button" data-role="again">Again</button>
    </div>
  </div>
  <canvas data-role="chart" role="img" aria-label="The chance to be still alive, on a logarithmic scale, from the deaths, from the heat equation, and without copies"></canvas>
  <p class="demo-caption im-legend"><span class="k1">from the deaths</span><span class="k2">from the heat equation</span><span class="k3">without copies</span></p>
  <div class="demo-readout">
    <div><span class="k">deaths for each walker</span><span class="v" data-role="deaths">0</span></div>
    <div><span class="k">chance, from the deaths</span><span class="v" data-role="count">1</span></div>
    <div><span class="k">chance, from the heat</span><span class="v" data-role="exact">1</span></div>
    <div><span class="k">alive without copies</span><span class="v" data-role="plain">0</span></div>
    <div><span class="k">ancestors left</span><span class="v" data-role="kin">0</span></div>
  </div>
</div>

<style>
  #immortal-demo canvas[data-role="chart"], #line-lab canvas { cursor: default; touch-action: auto; }
  .im-caption { min-height: 1.6em; margin-bottom: 1.3rem; }
  .im-controls input[type="range"] { width: min(34vw, 150px); }
  #immortal-demo .demo-readout { grid-template-columns: repeat(auto-fit, minmax(min(150px, 45%), 1fr)); }
  .im-legend { display: flex; flex-wrap: wrap; gap: 0.2rem 1.4rem; }
  .im-legend span::before { content: ""; display: inline-block; width: 1.5rem; margin-right: 0.45rem; border-top: 3px solid var(--accent); vertical-align: 0.28em; }
  .im-legend .k2::before { border-top: 1.5px dashed var(--ink); }
  .im-legend .k3::before { border-color: var(--clay); }
  .explanation ul { margin-block: 0.8rem 1.3rem; }
  .explanation .rule { margin: 1.4rem 0; padding-left: 1.1rem; border-left: 3px solid var(--line); color: var(--ink); }
  #line-lab { margin-block: 1.8rem 2rem; padding: 0; background: none; border: 0; }
  #line-lab .demo-controls { margin-bottom: 0.9rem; }
</style>

<div class="explanation" markdown="1">

## A death and a copy

Let $$D$$ be a bounded open set in $$\mathbb R^d$$, the room. Take $$N$$ independent Brownian motions $$x_1,\dots,x_N$$ in $$D$$. When one of them reaches the boundary $$\partial D$$, it jumps at once to the place of one of the other $$N-1$$, each with the same chance, and goes on from there on its own.

Now take any smooth function $$h$$ that is 0 on $$\partial D$$, and think of $$h(x_i)$$ as the height of walker $$i$$. Let $$m$$ be the mean height of the crowd.

{% include fig.liquid name="fv-heights" alt="Walkers under an arch. One of them is at the wall with height zero, and then it stands next to another one with the same height" caption="Whoever dies has height 0. Afterwards it has the height of somebody else." %}

At a death the walker had height 0, and now it has the mean height of the others, on average. That is $$\frac{N}{N-1}m$$, so the mean goes up from $$m$$ to

$$
m+\frac1N\cdot\frac{N}{N-1}\,m=\frac{N}{N-1}\,m .
$$

On average a death multiplies the mean height by $$\frac{N}{N-1}$$, whoever dies and whatever $$h$$ is. So keep a number $$q$$ that starts at 1, and multiply it by $$1-\frac1N$$ at every death. On average the deaths leave the product $$q\cdot m$$ as it is.

## Why the dead can be counted

Let $$p(t,x)$$ be the chance that one Brownian motion alone, started at $$x$$, does not touch the wall until time $$t$$. This function solves the heat equation, $$\partial_tp=\frac12\Delta p$$, and it is 0 on $$\partial D$$. Fix a time $$T$$ and use $$h=p(T-t,\cdot)$$ as the height at time $$t$$. Between two deaths $$h(x_i(t))$$ is a martingale by Itô’s formula, and at a death $$q\cdot m$$ does not change on average. So

$$
q(t)\cdot\frac1N\sum_{i=1}^N p\big(T-t,x_i(t)\big)
$$

is a martingale from beginning to end. At time 0 it is $$p(T,x)$$, if all of them start at $$x$$. At time $$T$$ all heights are 1, because nobody has to survive any longer, and only $$q$$ is left.

**The chance is in the deaths.** _If the crowd has had $$K$$ deaths until time $$T$$, then_ $$\mathbb E\big(1-\tfrac1N\big)^{K}=p(T,x)$$, _for every_ $$N\ge2$$.
{: .rule }

This needs that there are only finitely many deaths until $$T$$. I come back to it below. For large $$N$$ the number $$(1-\frac1N)^K$$ is almost $$e^{-A}$$ with $$A=K/N$$, the deaths for each walker.

{% include fig.liquid name="fv-error" alt="Eight runs each with 10, 100 and 1,000 walkers next to the exact chance" caption="A Brownian motion between two walls at distance 1, started in the middle. The dashed line is the exact chance. Each blue line is one run with copies, and the brown one is a run without them. It ends when the last walker is dead." %}

I checked it at time 4.2. The exact chance is 1.27 in a billion. The mean of 600 runs with 100 walkers was 1.25 in a billion, give or take 0.03. One single run with 1,000 walkers is wrong by about 16 percent. Without copies you would need some thirty billion walkers to be as good as that.

I like this for a practical reason. My own research is about [options that die at two barriers]({{ '/research/#double-barrier' | relative_url }}). An option like that is a walker in a corridor. If the barriers are close to each other, almost every path in a simulation dies, and the price has to come from the few that are left.

## The crowd follows the heat equation

Let $$u(t,x)$$ be the density of a single Brownian motion without copies. It solves $$\partial_tu=\frac12\Delta u$$ in $$D$$ and is 0 on $$\partial D$$, and its integral $$z(t)=\int_Du(t,x)\,dx$$ is the chance to be alive. Let $$\mu^N_t$$ be the crowd at time $$t$$, that is, the measure with weight $$\frac1N$$ at every walker, and let $$A^N(t)$$ be the number of deaths for each walker.

**Theorem** (Grigorescu and Kang, 2004). _Let $$\partial D$$ be smooth and let the crowds at time 0 converge to a density $$u(0,\cdot)$$. Then for every $$T$$, uniformly for $$t\le T$$ and in probability,_ $$\mu^N_t\to\dfrac{u(t,x)}{z(t)}\,dx$$ _and_ $$A^N(t)\to-\ln z(t)$$.
{: .rule }

So the crowd looks like one walker who has been lucky so far. The copies do nothing but fill up what is lost.

{% include fig.liquid name="fv-shape" alt="Histograms of 1,500 walkers at three times and the curves from the heat equation" caption="A crowd of 1,500 that starts near the left wall. The brown curves are u divided by z." %}

For long times only the first eigenfunction is left. Let $$\varphi_1>0$$ be the function with $$-\Delta\varphi_1=\lambda_1\varphi_1$$ in $$D$$ and $$\varphi_1=0$$ on $$\partial D$$. The crowd settles down to $$\varphi_1$$ divided by its integral, and every walker dies $$\lambda_1/2$$ times in each unit of time. Between two walls $$\varphi_1$$ is a sine. In two rooms with a door, almost everybody ends up in the larger one. Try it, and then build a wall into the door.

## Can the film stop?

Suppose that there are two walkers on a half line, both at distance 1 from the end. One of them dies, and then both are at distance $$V$$, where the other one was. How is $$V$$ distributed?

Two walkers on a line are one point in a quarter of the plane, and this point is a Brownian motion too. Now square it, as a complex number. A quarter of the plane becomes a half plane. A Brownian motion stays one under such a map, apart from its speed, and where it leaves a half plane is known. That is the Cauchy distribution.

{% include fig.liquid name="fv-quarter" alt="A path in a quarter plane that hits an axis, and its square in a half plane above the bell of the Cauchy distribution" caption="<span class='w'>Left</span><span class='n'>Above</span>, one walker dies when the point touches an axis, and then the point jumps back to the diagonal. <span class='w'>Right</span><span class='n'>Below</span>, the same path after squaring. The shade shows how likely each exit is." %}

The point starts at $$1+i$$, and its square is $$2i$$. So $$V^2$$ is the size of a Cauchy variable of scale 2, and the density of $$V$$ is

$$
f(v)=\frac{8v}{\pi\,(v^4+4)},\qquad v>0 .
$$

Grigorescu and Kang have this density too. From it you get $$\mathbb E\ln V=\frac12\ln2$$. At every death the logarithm of the distance grows by this much on average, and the steps are independent. By the strong law of large numbers the distance goes to infinity.

{% include fig.liquid name="fv-double" alt="Nine paths of the distance on a logarithmic scale, all rising" caption="Nine pairs of walkers, 60 deaths each. On average two deaths double the distance." %}

The further away they are, the longer the next death takes, and so there are only finitely many deaths in finite time. In 30 of 100 cases a death brings them closer to the end, but not often enough.

This was the easy case. The general theorem from 2000 was in a paper by Burdzy, Hołyst and March. In 2012 Burdzy, now with Mariusz Bieniek and Sam Finch, wrote that its proof contains an error that cannot be repaired, and they proved the theorem for rooms whose edges are not too steep. The paper by Grigorescu and Kang comes right after theirs in the journal. For two walkers it has been known since 2023 that the film never stops, whatever the room. For three walkers in a room with an arbitrary boundary it is still open, as far as I know.

It is not something that has to be true. If a wind blows towards the wall, and blows harder the closer you get, then all of them can die together after a finite time. Bieniek, Burdzy and Soumik Pal proved this, for any number of walkers.

## One line through all of it

Here time runs from left to right, and the walls are the two dashed lines. Everybody starts in the middle.

<div class="demo-widget" id="line-lab" markdown="0">
  <div class="demo-controls">
    <label>Walkers <input type="range" min="2" max="24" step="1" value="8"> <output class="v">8</output></label>
    <div class="demo-seg"><button type="button">Another one</button></div>
  </div>
  <canvas role="img" aria-label="Family tree of the walkers between two walls, with the common line of ancestors"></canvas>
  <p class="demo-caption"></p>
</div>

**Theorem** (Grigorescu and Kang, 2012). _With probability one, only one line of ancestors survives._
{: .rule }

Why? Whatever the crowd looks like, there is some positive chance that within the next hour all walkers but one die, each of them at least once, and that every one of them becomes a copy of this one or of its copies. The hours are independent enough, and there are infinitely many of them. So it happens at some point. In a corridor you wait a little less than $$N$$ deaths for each walker. In my runs with 40 walkers it took 32.5 on average.

What is this one walker like? It is not a walker like the others. In 2024 Burdzy and János Engländer proved, again for rooms that are not too rough, what you get in the limit of a large crowd. The line is a Brownian motion that has been told never to touch the wall. It feels a push away from the walls, $$\nabla\ln\varphi_1$$, and in the long run it is distributed like $$\varphi_1^2$$ and not like $$\varphi_1$$.

{% include fig.liquid name="fv-spine" alt="A sine arch for the crowd and a narrower squared sine for the line of ancestors" caption="Between two walls. The line of ancestors stays further away from them than the crowd does." %}

For a crowd of two this is not true. That took a paper of its own, by the same two and Donald Marshall.

## Who found this

Professor Grigorescu taught me real analysis at the University of Miami. These are the papers.

- K. Burdzy, R. Hołyst, D. Ingerman and P. March, _Configurational transition in a Fleming–Viot-type model and probabilistic interpretation of Laplacian eigenfunctions_, 1996
- K. Burdzy, R. Hołyst and P. March, _A Fleming–Viot particle representation of the Dirichlet Laplacian_, 2000
- I. Grigorescu and M. Kang, [Hydrodynamic limit for a Fleming–Viot type system](https://www.math.miami.edu/~igrigore/pp/yhy_template.pdf), 2004
- I. Grigorescu and M. Kang, [Immortal particle for a catalytic branching process](https://doi.org/10.1007/s00440-011-0347-6), 2012. The density of $$V$$ is also in [these slides](https://www.math.miami.edu/~igrigore/pp/fv_irs.pdf).
- M. Bieniek, K. Burdzy and S. Finch, [Non-extinction of a Fleming–Viot particle model](https://arxiv.org/abs/0905.1999), 2012
- M. Bieniek, K. Burdzy and S. Pal, [Extinction of Fleming–Viot-type particle systems with strong drift](https://arxiv.org/abs/1111.0078), 2012
- M. Kwaśnicki, [Fleming–Viot couples live forever](https://arxiv.org/abs/2307.04143), 2023
- K. Burdzy and J. Engländer, [The spine of the Fleming–Viot process driven by Brownian motion](https://arxiv.org/abs/2112.01720), 2024, and with D. Marshall for [two particles](https://arxiv.org/abs/2308.14290)

December 2026.

</div>
