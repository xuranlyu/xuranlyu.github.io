---
layout: academic
title: The oldest light, one harmonic at a time
description: The hiss that would not go away, and what was in it. A real map of the oldest light in the universe, built up from spherical harmonics.
short: "A real map of the oldest light in the universe, built up from spherical harmonics."
lead: It began as a hiss in an antenna, and two men blamed the pigeons.
topic: Spherical harmonics · Real NASA data
demo: sky
order: 0.5
figure: sky
color: clay
math: true
story: true
---

<section class="story" data-for="sky-demo" aria-label="The story">
  <ol>
    <li data-do="click [data-view='waves'];set L 1">
      <h2>New Jersey, 1964</h2>
      <p>Arno Penzias and Robert Wilson have an antenna shaped like a horn, with a mouth twenty feet wide, built for talking to satellites. They want to do astronomy with it, but it hisses. They point it at New York, and it is not the city. They point it at empty sky, and the hiss is the same in every direction. To them the sky looked like this globe, blank.</p>
    </li>
    <li data-do="click [data-view='waves'];set L 1">
      <h2>The pigeons</h2>
      <p>Pigeons had been nesting inside the horn. The two men trapped the birds and spent hours cleaning out the droppings. The hiss was still there.</p>
    </li>
    <li data-do="click [data-view='waves'];set L 1">
      <h2>“We’ve been scooped”</h2>
      <p>Not far away in Princeton, Robert Dicke had worked out that a hot young universe should have left a faint glow behind, and that it should still be there. Then Penzias and Wilson got in touch. Dicke went to see the antenna and told his colleagues, “We’ve been scooped.” The hiss was the oldest light there is, and it won Penzias and Wilson a Nobel Prize.</p>
    </li>
    <li data-do="click [data-view='waves'];slide L 1 12">
      <h2>The sky is too smooth</h2>
      <p>Now there was a new worry. If the young universe was the same everywhere, galaxies could never have formed. Somewhere it had to be a little denser. People looked for 27 years. In April 1992 the COBE satellite found the first blurred spots, differences of one part in 100,000.</p>
    </li>
    <li data-do="click [data-view='raw']">
      <h2>A better camera</h2>
      <p>NASA sent a sharper satellite, WMAP, and this is what it saw. Turn the globe. The bright band is our own galaxy, standing in front of everything else.</p>
    </li>
    <li data-do="click [data-view='waves'];slide L 1 48">
      <h2>Behind the Milky Way</h2>
      <p>Cover the band, fill the gap as calmly as mathematics allows, and add the waves one after another. These spots are the young universe. Where it was slightly denser, gravity had something to hold on to, and that is where galaxies came from. All of this was in the hiss.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="sky-demo" data-base="{{ '/assets/profile/data/' | relative_url }}">
  <div class="demo-controls">
    <div class="demo-seg" role="group" aria-label="Choose a view of the sky">
      <button type="button" data-view="raw">As measured</button>
      <button type="button" data-view="covered">Milky Way covered</button>
      <button type="button" class="is-on" data-view="waves">Built from harmonics</button>
    </div>
    <label>Degree <input aria-label="Highest degree of the spherical harmonics" type="range" min="1" max="48" step="1" value="8" data-role="L" /> <span class="v" data-role="L-out">8</span></label>
  </div>
  <canvas data-role="globe" class="globe" tabindex="0" role="application" aria-label="The microwave sky on a globe. Drag or use the arrow keys to turn it."></canvas>
  <p class="demo-caption">Brown is warmer than average and blue is cooler. Full colour is a difference of 160 millionths of a degree. The average is 2.7 degrees above absolute zero.</p>
  <canvas data-role="power" height="180" role="img" aria-label="Strength of the pattern at each degree"></canvas>
  <div class="demo-readout">
    <div><span class="k">size of the smallest patches</span><span class="v" data-role="patch">–</span></div>
    <div><span class="k">numbers used to describe the sky</span><span class="v" data-role="numbers">–</span></div>
    <div><span class="k">eigenvalue ℓ(ℓ+1)</span><span class="v" data-role="eigen">–</span></div>
  </div>
  <p class="demo-caption" data-role="status" aria-live="polite">Loading the sky.</p>
</div>

<style>
  .demo-widget canvas.globe { height: min(86vw, 440px); cursor: grab; }
</style>

<div class="explanation" markdown="1">

## Fourier series on a sphere

On a circle every reasonable function is a sum of sines and cosines, which are the eigenfunctions of the second derivative. On a sphere the same part is played by the spherical harmonics:

$$
-\Delta_{S^2}Y_{\ell m}=\ell(\ell+1)\,Y_{\ell m},\qquad m=-\ell,\dots,\ell .
$$

They are an orthonormal basis of $$L^2(S^2)$$, so the temperature of the sky is

$$
T(x)=\sum_{\ell=0}^{\infty}\sum_{m=-\ell}^{\ell}a_{\ell m}\,Y_{\ell m}(x),\qquad a_{\ell m}=\int_{S^2}T\,\overline{Y_{\ell m}} .
$$

Each degree $$\ell$$ has $$2\ell+1$$ harmonics, all with the same eigenvalue. Up to degree $$\ell$$ that makes $$(\ell+1)^2$$ numbers, and the finest pattern has patches about $$180^\circ/\ell$$ wide. The slider cuts the sum off. The page adds it up in your browser.

{% include fig.liquid name="sk-sum" alt="Single harmonics, and the sky added up to the same degree" caption="<span class='w'>Above</span><span class='n'>Left</span>, one harmonic of each degree. <span class='w'>Below</span><span class='n'>Right</span>, the real sky added up to that degree, which takes 9, 36, 169 and 961 numbers." %}

## Our own galaxy is in the way

Press “As measured”. The bright band is the Milky Way. It is much stronger than what is behind it, so the WMAP team covers it with a mask, and 62% of the sky is left.

To compute the integral for $$a_{\ell m}$$ I need a value everywhere, so I filled the hole in the calmest way there is. Inside it I solved

$$
\Delta u=0,\qquad u=T\ \text{on the edge}.
$$

This is the Dirichlet problem. By the maximum principle the filling is never hotter or colder than the edge, so it adds no spots of its own. It is still an invention. What you see in that band is a smooth guess and not a measurement.

{% include fig.liquid name="sk-fill" alt="The sky as measured, masked, and filled in" caption="The map at each step. The small holes away from the middle are other bright sources that the mask covers too. The filled band looks blurred because a harmonic function has no bumps of its own." %}

## Is it the sky or the instrument

The satellite measured the sky at several frequencies with separate receivers. I compared two of them, at 61 and 94 GHz, outside the mask. They agree with a correlation of 0.993. The pattern varies by about 60 millionths of a degree and half the difference between the two maps by 3.6, so almost all of what you see is really in the sky.

{% include fig.liquid name="sk-two" alt="Two maps of the same sky compared" caption="<span class='w'>Left</span><span class='n'>Above</span>, the same 7,602 pixels seen by two receivers. <span class='w'>Right</span><span class='n'>Below</span>, the average of the two maps and half of their difference. If the pattern came from one receiver, the two would be equally wide." %}

The bars show $$\ell(\ell+1)C_\ell/2\pi$$, in millionths of a degree squared, where $$C_\ell$$ is the average of $$\lvert a_{\ell m}\rvert^2$$ over $$m$$. I computed it from the product of the two maps, so that noise private to one of them averages out. The famous peaks, which come from sound waves in the young universe, begin near $$\ell=220$$. This map is too coarse to show them. You only see the bars begin to climb.

## Sources

The maps are the seven-year maps of the [WMAP mission](https://lambda.gsfc.nasa.gov/product/wmap/dr4/), at reduced resolution, from the test data of the open software [healpy](https://github.com/healpy/healpy). The story follows the [American Physical Society](https://www.aps.org/apsnews/2002/07/discovery-cosmic-microwave-background) on 1964 and the [Berkeley Lab](https://www2.lbl.gov/Science-Articles/Archive/smoot-and-wrinkles-in-time.html) on 1992.

</div>
