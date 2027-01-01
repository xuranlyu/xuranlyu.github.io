---
layout: academic
title: Once around is not enough
description: Riemann surfaces that you can walk on, from the square root to a pendulum in Paris whose surface is a ring.
short: "Riemann surfaces that you can walk on."
lead: I got to know Riemann surfaces when I took complex analysis. Here you can walk on some of them, and the last one belongs to a pendulum in Paris.
topic: Riemann surfaces · Complex analysis
demo: riemann
order: 1.5
figure: riemann
color: blue
math: true
story: true
---

<section class="story" data-for="riemann-demo" aria-label="The story">
  <ol>
    <li data-do="set fold 0; click [data-surface=pendulum]; click [data-walk=swing]">
      <h2>Paris, March 1851</h2>
      <p>Léon Foucault hangs a ball of 28 kilograms from the dome of the Panthéon, on a wire of 67 metres. It swings about six metres across the floor, and people come to see how the Earth turns under it. From one side to the other and back takes a little more than sixteen seconds.</p>
    </li>
    <li data-do="set fold 0; click [data-surface=pendulum]; click [data-walk=swing]">
      <h2>One height, two answers</h2>
      <p>Suppose somebody tells you only how high the ball is. Is it going up or down? You cannot know. For almost every height there are two answers. There is one answer only where it turns around and at the lowest point, because there the height stands still for a moment.</p>
    </li>
    <li data-do="set fold 0; click [data-surface=root]">
      <h2>Göttingen, December 1851</h2>
      <p>Nine months later a student of 25, Bernhard Riemann, defends his thesis. When a function has two answers, he does not pick one. He gives the plane two sheets, one for each answer, and joins them so that you can walk from one to the other.</p>
    </li>
    <li data-do="set fold 0; click [data-surface=root]; click [data-walk=once]">
      <h2>Walk around zero</h2>
      <p>This is the square root. Every number has two of them, except zero. Walk once around zero and you are back at the same number, but on the other sheet, at the other root. Press “Once around” again and you are home.</p>
    </li>
    <li data-do="set fold 0; click [data-surface=pendulum]; click [data-walk=right]; slide fold 0 100">
      <h2>The shape of a pendulum</h2>
      <p>The pendulum has two sheets as well, but more points where they meet. Unfold them, and put back the one point that is missing, at infinity. The surface that belongs to Foucault’s pendulum is a ring.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="riemann-demo">
  <div class="demo-controls">
    <div class="demo-seg" role="group" aria-label="Surface">
      <button type="button" class="is-on" data-surface="root" aria-pressed="true">Square root</button>
      <button type="button" data-surface="cube" aria-pressed="false">Cube root</button>
      <button type="button" data-surface="log" aria-pressed="false">Logarithm</button>
      <button type="button" data-surface="cubic" aria-pressed="false">Two points</button>
      <button type="button" data-surface="pendulum" aria-pressed="false">Pendulum</button>
    </div>
    <span class="ri-eq" data-role="equation">w² = z</span>
  </div>
  <div class="ri-pair">
    <div>
      <canvas class="ri-plane" data-role="plane" tabindex="0" role="application" aria-label="The plane of the numbers z. Drag the dot or use the arrow keys to walk."></canvas>
      <p class="ri-under">The plane of z. Drag the dot.</p>
    </div>
    <div>
      <canvas class="ri-surface" data-role="surface" tabindex="0" role="application" aria-label="The Riemann surface above the plane, with the same walk on it. Drag or use the arrow keys to turn it."></canvas>
      <p class="ri-under">The surface over it. Drag to turn it.</p>
    </div>
  </div>
  <div class="demo-seg ri-walks" role="group" aria-label="Walks" data-role="walks"></div>
  <p class="ri-say" data-role="say" aria-live="polite"></p>
  <div class="demo-controls ri-sliders">
    <label>Unfold <input type="range" min="0" max="100" step="1" value="0" data-role="fold"></label>
    <label data-role="angle-row" hidden>Swing out to <input type="range" min="30" max="150" step="1" value="105" data-role="angle"> <span class="v" data-role="angle-out">105°</span></label>
  </div>
  <div class="demo-readout ri-numbers">
    <div><span class="k">z</span><span class="v" data-role="z">1.00</span></div>
    <div><span class="k">w, the answer you are on</span><span class="v" data-role="w">1.00</span></div>
    <div><span class="k">answers over each z</span><span class="v" data-role="answers">2</span></div>
    <div><span class="k" data-role="extra-name">times around</span><span class="v" data-role="extra">0.00</span></div>
  </div>
  <p class="demo-caption" data-role="caption">Two answers for every z.</p>
</div>

<style>
  .ri-pair { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 5fr); gap: 1.2rem; }
  .ri-plane, .ri-surface { height: 440px; }
  .demo-widget:not(.simulation) .ri-surface { cursor: grab; }
  .ri-under { margin-top: 0.4rem; text-align: center; font-size: 0.87rem; color: var(--muted); }
  .ri-eq { font: italic 1.3rem var(--serif); color: var(--ink); }
  .ri-walks { margin-top: 1rem; }
  .ri-say { min-height: 3.4em; margin: 0.9rem 0 0.4rem; color: var(--ink); }
  .ri-sliders label[hidden] { display: none; }
  .ri-sliders { justify-content: flex-start; margin-bottom: 0.4rem; }
  .ri-numbers { grid-template-columns: repeat(auto-fit, minmax(min(170px, 100%), 1fr)); }
  @media (max-width: 740px) {
    .ri-pair { grid-template-columns: minmax(0, 1fr); gap: 0.6rem; }
    .ri-plane { height: 300px; }
    .ri-surface { height: 330px; }
    .ri-numbers { grid-template-columns: 1fr 1fr; }
    .ri-say { min-height: 5.1em; }
  }
</style>

<div class="explanation" markdown="1">

## Two answers at every height

Let $$\theta$$ be the angle of the pendulum, zero when it hangs straight down, and let $$z=\cos\theta$$. Then $$z=1$$ at the lowest point and $$z=-1$$ straight above it, where a stiff rod could stand on its head. If the ball swings out to the angle $$\theta_0$$ and $$a=\cos\theta_0$$, conservation of energy says

$$
\Big(\frac{dz}{dt}\Big)^2=\frac{2g}{l}\,(1-z^2)(z-a).
$$

Measure the speed in the right unit, call it $$w$$, and this is

$$
w^2=(1-z^2)(z-a).
$$

{% include fig.liquid name="ri-two" alt="A pendulum at one height with an arrow for each direction, and a closed curve with two points above that height" caption="Knowing only z, the ball may be on its way down or on its way up. In the plane of z and w the real swing is a closed curve, and every height between the ends lies under two of its points." %}

So $$w$$ is a square root, and a square root has two values. If I insist on a function I have to throw one of them away. Riemann keeps both.

## What a Riemann surface is

A **Riemann surface** is a connected Hausdorff space $$X$$ with charts. Every point has a neighbourhood $$U$$ and a homeomorphism $$\varphi$$ from $$U$$ onto an open subset of $$\mathbb C$$, and wherever two charts $$\varphi_1$$ and $$\varphi_2$$ overlap, the change from one to the other, $$\varphi_2\circ\varphi_1^{-1}$$, is holomorphic.

That is exactly what you need to do complex analysis on $$X$$. A function on it is holomorphic if it is holomorphic in every chart, and the condition on the changes makes sure that the charts agree about this.

An equation $$P(z,w)=0$$ gives you such a surface if its solutions form one connected piece and at each of them one of the two partial derivatives is not zero. Where $$\partial P/\partial w\ne0$$, the implicit function theorem makes $$w$$ a holomorphic function of $$z$$, so $$z$$ is a chart. Where $$\partial P/\partial w=0$$ but $$\partial P/\partial z\neq0$$, take $$w$$.

For $$w^2=z$$ the second case happens at one point, $$z=0$$. There $$w$$ is a perfectly good coordinate, and the surface is as smooth as anywhere else. The pinch that you see above belongs to the picture, which has to put the surface into three dimensions.

## Cut and join

Here is how to make the surface of the square root out of paper. Take two copies of the plane and cut each of them from zero to the left. Then join each edge to the edge of the same colour on the other sheet.

{% include fig.liquid name="ri-cut" alt="Two discs, each cut from the centre to the left, with coloured edges, and the joined surface with a walk on it" caption="Two sheets with a cut. Whoever walks over the cut on the first sheet comes out on the second. In space the sheets have to pass through each other. On the surface itself they do not." %}

Nothing is special about where the cut runs. It only has to start at zero. Walk around zero once and you cross it once, so you are on the other sheet. Walk around twice and you are home. For the logarithm you never come home, because every turn adds $$2\pi i$$:

$$
\oint\frac{dz}{z}=2\pi i .
$$

## Unfold it

On each of these surfaces there is one number that never has to choose. For the square root it is $$w$$ itself, since $$z=w^2$$ has one value for every $$w$$. For the logarithm it is also $$w$$, since $$z=e^w$$. The slider “Unfold” moves every point to the place that this number gives it.

{% include fig.liquid name="ri-unfold" alt="Three surfaces, each in three stages from folded to flat or round" caption="The square root is a disc and the logarithm is a strip. The pendulum is a ring. For the pendulum the number is time." %}

## The order matters

The button “Two points” shows $$w^3-3w=z$$. Over $$z=0$$ it has the answers $$0$$, $$\sqrt3$$ and $$-\sqrt3$$. A walk around $$A$$ exchanges $$0$$ and $$\sqrt3$$, and a walk around $$B$$ exchanges $$0$$ and $$-\sqrt3$$. So it makes a difference which one you do first.

{% include fig.liquid name="ri-order" alt="The three answers followed along two walks, which end at different values" caption="Both walks start at the answer 0. A and then B leads to √3, B and then A to −√3. The grey lines are the other two answers." %}

If the order did not matter, then the walk “A, B, A back, B back” would undo itself. It moves all three answers. In 1963 Vladimir Arnold used walks like this one in [a course for school children in Moscow](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/abel.pdf), to prove that the equation of fifth degree has no formula with roots. For five answers there are walks of this kind inside walks of this kind, as deep as you like, that still move something, and a formula built from roots cannot follow them.

## Count the points

The two sheets of the pendulum meet where $$w=0$$, so at the top, at the turning point and at the bottom. They also meet at infinity. For large $$z$$ the equation is close to $$w^2=-z^3$$, and one turn around a very large circle changes the sign of $$w$$. That makes four points.

{% include fig.liquid name="ri-genus" alt="A sphere, a ring and a surface with two holes" caption="Two sheets that meet in two, four and six points." %}

Two closed sheets without any contact are two spheres, with Euler characteristic $$2+2=4$$. Every point where the two sheets meet is one point instead of two, which takes away one. Four points leave

$$
\chi = 4-4=0,
$$

and the closed surface with characteristic zero that has two sides is the ring.

## Time is a walk

From $$w=\sqrt{l/2g}\;dz/dt$$ you get

$$
dt=\sqrt{\frac{l}{2g}}\;\frac{dz}{w}.
$$

So time is an integral along the way that you walk. Walk along the line from “turn” to “bottom” on one sheet and back on the other, and you have the time of one swing across. Now walk around the two points in a wide loop. By Cauchy’s theorem the integral does not change, as long as the loop does not cross a point where the sheets meet. That is why “Let it swing” and “Around turn and bottom” give the same number, although the ball was never anywhere near that loop.

Around the top and the turning point the integral is imaginary. All other closed walks on the surface are combinations of these two, and so time is known only up to steps in two directions.

{% include fig.liquid name="ri-time" alt="A chessboard of rectangles in the plane of complex time" caption="The plane of complex time for a pendulum that swings out to 105°. Each tile is one half of the plane of z. After 10.4 seconds to the right or 9.2 i seconds up, everything repeats. Join the opposite sides of one period and you have the ring." %}

With $$k=\sin(\theta_0/2)$$, $$K(k)$$ for the complete elliptic integral of the first kind and $$k'=\cos(\theta_0/2)$$, the two steps are

$$
2K(k)\sqrt{l/g}\qquad\text{and}\qquad 2i\,K(k')\sqrt{l/g},
$$

and the motion itself is $$z(t)=1-2k^2\,\mathrm{sn}^2(t\sqrt{g/l},\,k)$$, if $$t=0$$ at the lowest point.

## Gravity upside down

What is an imaginary second? Paul Appell found an answer in 1878. Put $$t=is$$ into the equation of the pendulum:

$$
\frac{d^2\theta}{dt^2}=-\frac gl\sin\theta
\quad\Longrightarrow\quad
\frac{d^2\theta}{ds^2}=+\frac gl\sin\theta .
$$

In imaginary time the ball moves as if [gravity pulled upwards](https://dlmf.nist.gov/22.19). It starts at the same place, falls up, passes the top and comes to rest on the other side. The imaginary period is the period of that pendulum.

{% include fig.liquid name="ri-periods" alt="The real and the imaginary period of a 67 metre pendulum against its angle" caption="Both periods for a pendulum of 67 metres. At 90° they are equal, because upside down it is the same swing." %}

Foucault’s ball swung out three metres on a wire of 67, which is 2.6 degrees. Its period was 16.4 seconds, and its other period is 54.2 seconds. In the Panthéon you see only one circle on the ring. The other one is there all the same.

The wire and the ball are from [a history of the experiment](https://comptes-rendus.academie-sciences.fr/physique/item/10.1016/j.crhy.2017.11.003.pdf) in the journal where Foucault published it, the six metres are from [the Irish Times](https://www.irishtimes.com/news/science/how-two-trinity-reverends-let-the-great-world-spin-1.1885091), and Riemann’s dates are from the [Dictionary of Scientific Biography](https://mathshistory.st-andrews.ac.uk/DSB/Riemann.pdf). I left out the friction and the turning of the Earth. I checked the two periods against a direct solution of both equations of motion. December 2026.

</div>
