---
layout: academic
title: Four planets in the wobble of a star
description: Nineteen years of real telescope data on the star HD 164922. Follow the astronomers who found its planets one by one, and decide for yourself when to stop.
short: "Find the planets of HD 164922 in nineteen years of telescope data."
lead: Four planets were hiding in the same list of numbers. It took fifteen years to see them all, and the last one still leaves a question.
topic: Fourier analysis · Real telescope data
demo: star
order: 0.4
figure: star
color: blue
math: true
story: true
---

<section class="story" data-for="star-demo" aria-label="The story">
  <ol>
    <li data-do="click [data-stage='0'];set period 5.7">
      <h2>A star that will not hold still</h2>
      <p>HD 164922 is a star much like the Sun, 72 light years away. For nineteen years astronomers pointed telescopes at it and wrote down one number each time, its speed toward us or away from us. That is all there is below. There is no picture, only 401 speeds that look like noise.</p>
    </li>
    <li data-do="click [data-stage='0']">
      <h2>2006: the giant</h2>
      <p>In July 2006 a planet was announced. Lay the nineteen years on top of each other, 1197 days at a time, and you can see why. The dots fall into a wave. Something at least 110 times as heavy as the Earth goes round this star once in a little over three years.</p>
    </li>
    <li data-do="click [data-stage='1']">
      <h2>2016: ten more years</h2>
      <p>Now take the giant away. What is left looks like noise again, and for ten years nobody announced anything more. Then a team put nearly two decades of old data together with a small telescope that could come back night after night. A second planet had been there all along, moving the star at the speed of a slow jog.</p>
    </li>
    <li data-do="click [data-stage='2']">
      <h2>2020: smaller still</h2>
      <p>Take that one away too. A team on the island of La Palma collected more than 300 new spectra of the same star and found a third planet. Its year lasts twelve and a half days. The same wave is in the data on this page, about 1.5 metres per second high.</p>
    </li>
    <li data-do="click [data-stage='3']">
      <h2>2021: is it a planet?</h2>
      <p>The archive lists a fourth, with a year of 41.8 days. But the team on La Palma had measured something else as well. The star itself turns once in about 42 days, and a spot that turns with the star can look just like a planet. The archive calls it confirmed. Keep the number 42 in mind.</p>
    </li>
    <li data-do="click [data-stage='4']">
      <h2>When do you stop?</h2>
      <p>Take away all four. There is still a peak above the line that chance rarely reaches, at 60.9 days, and nobody lists a planet there. It could be a spot, or a fifth planet, or nothing. Every planet in this story began as a bump like this one, and so did every mistake.</p>
    </li>
  </ol>
</section>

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

{% include fig.liquid name="st-circle" alt="The circle of the planet and the circle of the star" caption="<span class='w'>Left</span><span class='n'>Above</span>, the circle of the largest planet, twice as wide as the Earth’s. <span class='w'>Right</span><span class='n'>Below</span>, the star, drawn as large as the Sun. In the same 1197 days its centre goes around the small brown circle. The whole motion stays inside the star." %}

## Fourier analysis without a grid

If the star were observed every night, this would be a job for the Fourier transform. It is not. There are clouds, daylight and seasons when the star is behind the Sun, so the times $$t_1,\dots,t_n$$ are scattered and sines of different periods are no longer orthogonal. So go back to what a Fourier coefficient is, a projection. Weigh each measurement by its error $$\sigma_i$$,

$$
\langle u,v\rangle=\sum_{i=1}^{n}\frac{u(t_i)\,v(t_i)}{\sigma_i^2},
$$

and for each period project the data onto the span of $$1$$, $$\cos(2\pi t/P)$$ and $$\sin(2\pi t/P)$$. The curve shows how much closer that brings you to the data. It is Bessel’s inequality at work: the projection can never explain more than is there.

{% include fig.liquid name="st-window" alt="The dates of the observations, and how much two waves overlap" caption="Above, the 401 dates. Below, the inner product of two waves of length 1 that differ in frequency. With measurements all the time it would be zero everywhere except at the left end. Here it never quite is, and two waves that differ by one turn a day look nearly the same, because telescopes only work at night." %}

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

{% include fig.liquid name="st-fold" alt="The four signals, each folded over its period" caption="The four signals. Each panel folds twenty years over one period, after the other three have been taken away. Grey dots are single measurements, and blue dots are averages with their errors." %}

## When to stop

Something always fits best, even in pure noise. To see how well noise can do, I shuffled the velocities among the dates 300 times and took the best fit each time. The dashed line is the level that only 3 of the 300 passed.

Now press “4 removed”. There are still peaks above the line. The highest is at 60.9 days, and the archive lists no planet there. Shuffling treats the measurements as independent, and a real star is not so kind: it has spots, and it turns. A careful study of this star [found that it turns once in about 42 days](https://arxiv.org/abs/2005.03368), which is uncomfortably close to the fourth planet as well. Passing the test says that a signal is not blind luck. It does not say that the signal is a planet.

{% include fig.liquid name="st-shuffle" alt="The best wave in shuffled data and in the real data" caption="The test for the fifth signal. In 300 shuffled copies the best wave never helped as much as the one at 60.9 days does in the real data. So it is not blind luck, and still it may be the star itself." %}

## Sources

The velocities were measured with the Keck telescope and the Automated Planet Finder by the California planet search. I took them from the examples in their open software [RadVel](https://github.com/California-Planet-Search/radvel). The dates in the story follow the papers of [2016](https://arxiv.org/abs/1607.00007) and [2020](https://arxiv.org/abs/2005.03368) and the NASA archive.

</div>
