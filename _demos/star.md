---
layout: academic
title: Four planets in the wobble of a star
description: Nineteen years of real telescope data on the star HD 164922. Take its velocity apart, one period at a time, and the planets come out.
lead: Nobody has seen these planets. All we have is how fast the star moves toward us or away from us, in 401 measurements. Slide the period until the dots fall on a wave.
topic: Fourier analysis · Real telescope data
demo: star
order: 0.4
figure: star
color: blue
math: true
---

<div class="demo-widget" id="star-demo" data-base="{{ '/assets/profile/data/' | relative_url }}">
  <div class="demo-controls">
    <div class="demo-seg" role="group" aria-label="How many signals have been removed">
      <button type="button" class="is-on" data-stage="0">All the data</button>
      <button type="button" data-stage="1">1 removed</button>
      <button type="button" data-stage="2">2 removed</button>
      <button type="button" data-stage="3">3 removed</button>
      <button type="button" data-stage="4">4 removed</button>
    </div>
  </div>
  <canvas data-role="spectrum" height="210" role="img" aria-label="How well a wave of each period fits the velocity of the star"></canvas>
  <div class="demo-controls" style="margin-top: 1rem">
    <label>Period <input aria-label="Trial period in days" type="range" min="0.7" max="8.69" step="0.0002" value="5.7" data-role="period" /> <span class="v"><span data-role="period-out">300</span> days</span></label>
    <div class="demo-seg"><button type="button" data-role="loudest">Go to the best period</button></div>
  </div>
  <canvas data-role="fold" height="260" role="img" aria-label="Velocities folded on the trial period, with the best wave"></canvas>
  <p class="demo-caption">All 19 years, folded on the period you chose. Each pale dot is one measurement. The dark dots are averages.</p>
  <div class="demo-readout">
    <div><span class="k">speed of the wobble</span><span class="v" data-role="speed">–</span></div>
    <div><span class="k">least mass of a planet that causes it</span><span class="v" data-role="mass">–</span></div>
    <div><span class="k">gain in χ² from this wave</span><span class="v" data-role="gain">–</span></div>
    <div><span class="k">gain that chance reaches once in 100 shuffles</span><span class="v" data-role="ceiling">–</span></div>
  </div>
  <p class="demo-caption" data-role="status" aria-live="polite">Loading the velocities.</p>
</div>

<style>
  .explanation table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; }
  .explanation :is(th, td) { padding: 0.5rem 1rem 0.5rem 0; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; }
</style>

<div class="explanation" markdown="1">

## A planet pulls back

A planet and its star circle their common centre of mass. The planet makes the big circle and the star makes a tiny one. We see the star’s motion as a shift in the colour of its light. For the largest planet here the shift is a speed of 7 metres per second, about that of a good runner, on a star 72 light years away.

## Fourier analysis without a grid

If the star were observed every night, this would be a job for the Fourier transform. It is not. There are clouds, daylight and seasons when the star is behind the Sun, so the times $$t_1,\dots,t_n$$ are scattered and sines of different periods are no longer orthogonal. So go back to what a Fourier coefficient is, a projection. Weigh each measurement by its error $$\sigma_i$$,

$$
\langle u,v\rangle=\sum_{i=1}^{n}\frac{u(t_i)\,v(t_i)}{\sigma_i^2},
$$

and for each period project the data onto the span of $$1$$, $$\cos(2\pi t/P)$$ and $$\sin(2\pi t/P)$$. The curve shows how much closer that brings you to the data. It is Bessel’s inequality at work: the projection can never explain more than is there.

Then take the best wave away and look again at what is left. This is what the buttons do.

## What comes out

Four signals, in this order. The last column is what the [NASA Exoplanet Archive](https://exoplanetarchive.ipac.caltech.edu/overview/HD-164922) lists for the same star.

| Period found here | Least mass, in Earths | Published period and least mass |
| ----------------- | --------------------- | ------------------------------- |
| 1197 days         | 110                   | 1207 days, 116                  |
| 75.8 days         | 12                    | 75.7 days, 13                   |
| 12.47 days        | 5                     | 12.46 days, 4                   |
| 41.7 days         | 7                     | 41.8 days, 10.5                 |

I assumed circular orbits, which is why the masses do not agree exactly. The mass comes from Newton: a wobble of speed $$K$$ and period $$P$$ around a star of mass $$M$$ needs a planet of at least

$$
m\sin i=K\Big(\frac{P}{2\pi G}\Big)^{1/3}M^{2/3}.
$$

Only $$m\sin i$$ is known, because an orbit seen from above does not move the star toward us at all.

## When to stop

Something always fits best, even in pure noise. To see how well noise can do, I shuffled the velocities among the dates 300 times and took the best fit each time. The dashed line is the level that only 3 of the 300 passed.

Now press “4 removed”. There are still peaks above the line. The highest is at 60.9 days, and the archive lists no planet there. Shuffling treats the measurements as independent, and a real star is not so kind: it has spots, and it turns. A careful study of this star [found that it turns once in about 42 days](https://arxiv.org/abs/2005.03368), which is uncomfortably close to the fourth planet as well. Passing the test says that a signal is not blind luck. It does not say that the signal is a planet.

## Sources

The velocities were measured with the Keck telescope and the Automated Planet Finder by the California planet search. I took them from the examples in their open software [RadVel](https://github.com/California-Planet-Search/radvel). The analysis and the page were made with Claude.

</div>
