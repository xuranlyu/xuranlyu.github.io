---
layout: academic
title: A picture of a black hole, from the raw data
description: How do you take a picture without fooling yourself? Rebuild the black hole in M87 from the public telescope data, with a program written from scratch.
short: "Rebuild the black hole in M87 from the public telescope data."
lead: Everybody knew what a black hole should look like. That was the problem.
topic: Fourier analysis · Real telescope data
demo: black-hole
order: 0.1
figure: hole
color: clay
math: true
story: true
---

<style>
  .pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem; }
  .pair figure, .tests figure { margin: 0; }
  .pair img, .tests img { display: block; width: 100%; height: auto; border-radius: 0.35rem; }
  .tests { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.75rem 1.25rem; }
  .tests p { margin: 0; grid-column: 1 / -1; font-size: 0.91rem; color: var(--muted); }
  .hole-title { margin: 0 0 0.5rem; font-size: 0.94rem; }
</style>

<section class="story" data-for="hole-demo" aria-label="The story">
  <ol>
    <li data-do="off [data-site='Hawaii'];off [data-site='Mexico'];off [data-site='Arizona'];on [data-site='Chile'];on [data-site='Spain'];set time 100">
      <h2>A telescope as wide as the Earth</h2>
      <p>The black hole in M87 is 55 million light years away and looks as small as an orange on the Moon. To see it with radio waves you would need a dish as wide as the Earth. Nobody can build that. But two dishes far apart, say in Chile and in Spain, catch one small piece of what the giant dish would see.</p>
    </li>
    <li data-do="on [data-site];slide time 0 100">
      <h2>April 2017</h2>
      <p>So on a few nights in April 2017, radio telescopes on several continents turned to M87 together. The Earth carried them round, and each pair drew an arc. Everything went onto hard drives. Even so, most of the giant dish is missing.</p>
    </li>
    <li data-do="on [data-site];set time 100">
      <h2>The fear</h2>
      <p>With so many gaps, very many pictures fit the data. Everybody knew what they hoped to see, and that was the danger. So in 2018 the imaging group split into four teams. For seven weeks each team worked on its own and was not allowed to tell the others anything.</p>
    </li>
    <li data-do="on [data-site];set time 100">
      <h2>25 June 2018</h2>
      <p>The teams meet in Cambridge, Massachusetts, and put the four pictures side by side. They are not the same. But all four show a ring with a dark centre. “It was a remarkable moment,” said Kazunori Akiyama, who helped to lead the work.</p>
    </li>
    <li data-do="on [data-site];set time 100">
      <h2>This page</h2>
      <p>The data are public now. For this page they went through a new program that starts from a plain blob with no hole in it. The two pictures under the figure are what came out. Below them is the question that the four teams were afraid of. Would the program find a ring even if there were none?</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="hole-demo" data-base="{{ '/assets/profile/data/' | relative_url }}">
  <div class="demo-controls">
    <div class="demo-seg" role="group" aria-label="Switch telescopes on and off">
      <button type="button" class="is-on" aria-pressed="true" data-site="Chile">Chile</button>
      <button type="button" class="is-on" aria-pressed="true" data-site="Hawaii">Hawaii</button>
      <button type="button" class="is-on" aria-pressed="true" data-site="Spain">Spain</button>
      <button type="button" class="is-on" aria-pressed="true" data-site="Mexico">Mexico</button>
      <button type="button" class="is-on" aria-pressed="true" data-site="Arizona">Arizona</button>
    </div>
    <label>Hours observed <input aria-label="Hours observed" type="range" min="0" max="100" step="1" value="100" data-role="time" /> <span class="v" data-role="time-out">–</span></label>
  </div>
  <div class="pair">
    <div>
      <p class="hole-title">Where the Fourier transform was measured</p>
      <canvas data-role="plane" role="img" aria-label="Points of the Fourier plane measured by the chosen telescopes"></canvas>
    </div>
    <div>
      <p class="hole-title">Inverse Fourier transform of those points</p>
      <canvas data-role="dirty" role="img" aria-label="Inverse Fourier transform of the measured points"></canvas>
    </div>
  </div>
  <p class="demo-caption">The measurements of 11 April 2017. Switch telescopes off, or watch the arcs grow as the Earth turns. <span data-role="status" aria-live="polite">Loading the data.</span></p>
  <div class="demo-readout">
    <div><span class="k">measurements in use</span><span class="v" data-role="count">–</span></div>
    <div><span class="k">finest detail they can show</span><span class="v" data-role="detail">–</span></div>
  </div>
</div>

<div class="demo-widget pair">
  <figure>
    <img src="{{ '/assets/profile/figures/m87-early.jpg' | relative_url }}" width="720" height="720" alt="A bright ring around a dark centre, brighter in the south" />
    <figcaption class="demo-caption">5 and 6 April 2017</figcaption>
  </figure>
  <figure>
    <img src="{{ '/assets/profile/figures/m87-late.jpg' | relative_url }}" width="720" height="720" alt="The same ring four days later, with a different pattern of brightness" />
    <figcaption class="demo-caption">10 and 11 April 2017</figcaption>
  </figure>
</div>

<div class="explanation" markdown="1">

## A telescope that measures Fourier coefficients

Let $$I(x)$$ be the brightness of the sky. Two radio telescopes that watch the same source and compare their recordings measure one value of its Fourier transform,

$$
V(u)=\int I(x)\,e^{2\pi i\,u\cdot x}\,dx ,
$$

where $$u$$ is the separation of the two dishes, counted in wavelengths. Dishes far apart see fine detail. With seven telescopes at five sites and a wavelength of 1.3 mm, the array acts like a single dish almost as wide as the Earth. It still measures $$V$$ at only a few hundred points. The right-hand picture above shows what happens if you pretend that the rest are zero.

{% include fig.liquid name="bh-pair" alt="The black hole under a set of stripes, and a map of all measured points" caption="<span class='w'>Left</span><span class='n'>Above</span>, the stripes that Arizona and Spain see together at one moment, laid over my picture of M87. The pair measures how well the picture lines up with them, and nothing else. <span class='w'>Right</span><span class='n'>Below</span>, every pair of dishes during the night of 11 April 2017. Each dot is another set of stripes, and the turning Earth moves the dots along arcs." %}

The ring leaves a mark even before there is a picture. A thin ring of diameter $$d$$ has $$V(u)\propto J_0(\pi d\lvert u\rvert)$$, which first vanishes at $$\lvert u\rvert=0.77/d$$. In the raw data the signal falls to a deep minimum near 3.4 billion wavelengths. For a thin ring, that alone gives a diameter of about 46 microarcseconds.

{% include fig.liquid name="bh-null" alt="Signal strength against the distance between two dishes" caption="All four days, before any picture is made. The curve is the transform of a thin ring 46 microarcseconds across, with only its brightness fitted." %}

## The atmosphere drops out

Each dish spoils its measurements. The air above it delays the signal by an unknown amount, so what is recorded is

$$
V_{ij}=g_i\,\overline{g_j}\,V(u_{ij}),
$$

with an unknown complex number $$g_i$$ for every dish and every few minutes. Now multiply around a triangle of dishes:

$$
V_{12}V_{23}V_{31}=\lvert g_1\rvert^2\lvert g_2\rvert^2\lvert g_3\rvert^2\;V(u_{12})\,V(u_{23})\,V(u_{31}).
$$

Every unknown phase has cancelled. The phase of this product, the **closure phase**, belongs to the sky alone. A similar ratio over four dishes removes the unknown strengths. My pictures are fitted to these quantities, with the plain signal strengths given a small weight.

{% include fig.liquid name="bh-closure" alt="Three scrambled phases and their steady sum" caption="Real recordings from Chile, Arizona and Mexico. To make the air as bad as it can be, I gave each telescope a new random delay at every moment. The three pairs turn into noise (<span class='w'>left</span><span class='n'>above</span>). Their sum around the triangle does not move at all (<span class='w'>right</span><span class='n'>below</span>)." %}

## Choosing one picture among infinitely many

Finitely many Fourier values never determine an image. So minimise

$$
\underbrace{\chi^2(\text{closure data})}_{\text{agree with the telescopes}}
+\underbrace{\int I\log\frac{I}{P}}_{\text{stay near a plain blob }P}
+\underbrace{\alpha\int\lvert\nabla I\rvert+\beta\int\lvert\nabla I\rvert^2}_{\text{do not be rough}}
$$

over positive images with a fixed total brightness. The last two terms are the total variation and the Sobolev energy. They do for images what they do in a course on partial differential equations: they give compactness, so that a best image exists.

{% include fig.liquid name="bh-smooth" alt="Three pictures from the same data" caption="The same data and the same program. Only the weight of the last two terms changes. The number is the closure-phase χ², and it is good for all three pictures. The telescopes alone cannot tell you which one to take." %}

## Does the method invent rings?

This is the question to ask. The starting guess $$P$$ is a blob with no hole. I also made up three skies, sent them through the same telescopes with the same noise and random station errors, and ran the same program with the same settings.

</div>

<div class="demo-widget tests">
  <p>The sky I made up</p>
  <figure><img src="{{ '/assets/profile/figures/m87-test-disc-in.jpg' | relative_url }}" width="300" height="300" alt="A filled disc" /></figure>
  <figure><img src="{{ '/assets/profile/figures/m87-test-two-in.jpg' | relative_url }}" width="300" height="300" alt="Two blobs" /></figure>
  <figure><img src="{{ '/assets/profile/figures/m87-test-ring-in.jpg' | relative_url }}" width="300" height="300" alt="A ring that is brighter below" /></figure>
  <p>What the program found</p>
  <figure><img src="{{ '/assets/profile/figures/m87-test-disc-out.jpg' | relative_url }}" width="300" height="300" alt="A filled disc with a slightly dimmer centre" /></figure>
  <figure><img src="{{ '/assets/profile/figures/m87-test-two-out.jpg' | relative_url }}" width="300" height="300" alt="Two blobs with faint specks around them" /></figure>
  <figure><img src="{{ '/assets/profile/figures/m87-test-ring-out.jpg' | relative_url }}" width="300" height="300" alt="A ring that is brighter below, with faint specks" /></figure>
</div>

<div class="explanation" markdown="1">

A disc comes back as a disc, two blobs as two blobs, and a ring as a ring. The faint specks are errors of the method, and the real pictures have them too.

## What the real data say

Under three different settings, the ring in the two pictures measures between 40 and 43 microarcseconds across. The collaboration reported [42 ± 3](https://arxiv.org/abs/1906.11243), and like them I find the south brighter than the north.

One result I did not expect to see so clearly. The early days fit one picture, with a closure-phase $$\chi^2$$ of about 1.0, and so do the late days. When I force one picture on all four days, it rises to 2.7. The light around the black hole changed within a week. The collaboration [found the same change](https://arxiv.org/abs/1906.11240) in the closure data.

{% include fig.liquid name="bh-week" alt="Closure phase against time on four days" caption="The closure phase of the triangle Arizona, Mexico and Hawaii. On 5 and 6 April it stays near 80 degrees for most of the night. On 10 and 11 April it climbs, and on the last night it passes 300. Neither the air nor the telescopes can do that. I left out four points with an error above 40 degrees." %}

Do not trust the faint arc above the ring in both pictures. The array has large gaps from north to south, so copies of the ring can appear above or below it. With a wider starting guess, the copy becomes nearly as bright as the ring itself.

## Sources

The data are the [first M87 release of the Event Horizon Telescope](https://github.com/eventhorizontelescope/2019-D01-01), which is in the public domain. The choice of terms to minimise follows the ideas in the collaboration’s [paper on imaging](https://arxiv.org/abs/1906.11241). The story follows [_Physics Today_](https://physicstoday.aip.org/news/what-it-took-to-capture-a-black-hole). The program is new and was written for this page. The measurements in the interactive figure have had their station errors removed with the help of the finished picture, so that figure explains the picture and is not independent evidence for it.

</div>
