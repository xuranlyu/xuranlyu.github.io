---
layout: academic
title: See inside a tooth without cutting it
description: The mathematics behind CT scans lay unread for half a century. Follow the people who found it again, and use it on real X-rays of a tooth.
short: "Real X-rays of a tooth, and the mathematics behind CT scans."
lead: The idea behind this picture was found three times, each time by someone who did not know about the others.
topic: Fubini and Fourier · Real X-ray data
demo: tooth
order: 0.7
figure: tooth
color: clay
math: true
story: true
---

<section class="story" data-for="tooth-demo" aria-label="The story">
  <ol>
    <li data-do="click [data-filter='on'];set count 2">
      <h2>Cape Town, 1956</h2>
      <p>The hospital physicist has resigned, and the law says that a physicist must be there. Allan Cormack is the only nuclear physicist in town, so he fills in for a day and a half each week. He sees doctors plan radiation as if the body were the same all the way through. It is not. So he asks a question. Could you find out what is inside from measurements taken outside?</p>
    </li>
    <li data-do="click [data-filter='on'];slide count 2 12">
      <h2>Two days in the summer of 1963</h2>
      <p>He has moved to America and still has the question. He builds a fake head, with a ring of aluminium for the skull and two small discs for tumours. A student who wants to learn programming helps him to measure it. The measuring takes two days, and it works. With only a few directions, the tooth below is about as far as you get.</p>
    </li>
    <li data-do="click [data-filter='off'];set count 181">
      <h2>Nobody writes back</h2>
      <p>He publishes in 1963 and again in 1964. There is almost no response. The most interesting letter comes from a Swiss centre for avalanche research that wants to measure snow. Without the right formula, every shadow in the world gives you only the fog below. He had the formula, and nobody had noticed.</p>
    </li>
    <li data-do="click [data-filter='on'];set count 45">
      <h2>London, 1 October 1971</h2>
      <p>Godfrey Hounsfield, an engineer at EMI, the company that sold the Beatles’ records, has never heard of Cormack. He has carried cow brains across London on the Underground to test a machine of his own. Now a woman with a suspected brain tumour lies in it. The picture shows the tumour, and a surgeon takes it out.</p>
    </li>
    <li data-do="click [data-filter='on'];slide count 45 181">
      <h2>The paper from 1917</h2>
      <p>Only then does Cormack learn that the problem had been solved before he was born. Johann Radon had published the formula in 1917, as pure mathematics, with no machine in mind. It had waited for more than fifty years. In 1979 Cormack and Hounsfield, a physicist and an engineer, shared the Nobel Prize in Medicine.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="tooth-demo" data-base="{{ '/assets/profile/data/' | relative_url }}">
  <div class="demo-controls">
    <label>X-ray directions <input aria-label="Number of X-ray directions" type="range" min="2" max="181" step="1" value="12" data-role="count" /> <span class="v" data-role="count-out">12</span></label>
    <div class="demo-seg" role="group" aria-label="Filter">
      <button type="button" class="is-on" data-filter="on">With the filter</button>
      <button type="button" data-filter="off">Without</button>
    </div>
  </div>
  <div class="tooth-pair">
    <figure><canvas data-role="slice" height="380" role="img" aria-label="Slice through the tooth, rebuilt from the chosen directions"></canvas><figcaption class="demo-caption">The slice, computed in your browser.</figcaption></figure>
    <figure><canvas data-role="views" height="380" role="img" aria-label="The measured shadows, one row for each direction"></canvas><figcaption class="demo-caption">The data. Each row is one shadow. The rows in use are bright.</figcaption></figure>
  </div>
  <p class="demo-caption" data-role="status" aria-live="polite">Loading the X-rays.</p>
</div>

<style>
  .tooth-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem; }
  .tooth-pair figure { margin: 0; min-width: 0; }
</style>

<div class="explanation" markdown="1">

## A shadow is an integral

X-rays fade as they pass through matter, by a factor that depends on what they meet. Take the logarithm, and each point of the shadow becomes a line integral of the density $$f$$:

$$
Rf(\theta,s)=\int_{x\cdot\theta=s}f\,d\ell .
$$

The picture on the right shows these numbers for 181 directions, one degree apart. A single dense spot traces a sine curve in it, because it swings from side to side as the tooth turns.

Here is a quick check that this is real. By Fubini the integral of a shadow over $$s$$ is the integral of $$f$$ over the plane, so it must be the same from every direction. In this scan it varies by 0.3%.

{% include fig.liquid name="to-ray" alt="One direction of X-rays with its shadow, and the total of every shadow" caption="<span class='w'>Left</span><span class='n'>Above</span>, X-rays from one direction and the real shadow that they left on the detector. <span class='w'>Right</span><span class='n'>Below</span>, the total of the shadow for each of the 181 directions." %}

## One use of Fubini

Take the Fourier transform of a shadow in $$s$$:

$$
\int_{\mathbb R}Rf(\theta,s)\,e^{-2\pi i\sigma s}\,ds=\int_{\mathbb R^2}f(x)\,e^{-2\pi i\sigma\theta\cdot x}\,dx=\hat f(\sigma\theta).
$$

So each shadow gives you $$\hat f$$ along one line through the origin. All directions together give you $$\hat f$$ everywhere, and a function in $$L^1$$ is determined by its Fourier transform. Two different teeth cannot have the same shadows.

{% include fig.liquid name="to-slice" alt="The transform of the tooth filled in line by line" caption="The transform of the tooth, as far as it is known after 1, 12 and 60 directions. The lines crowd in the middle and spread out further away." %}

## Why the filter is needed

To get back to $$f$$, write the inverse Fourier transform in polar coordinates. The change of variables brings in a factor $$\lvert\sigma\rvert$$:

$$
f(x)=\int_0^{\pi}\int_{\mathbb R}\hat f(\sigma\theta)\,e^{2\pi i\sigma\theta\cdot x}\,\lvert\sigma\rvert\,d\sigma\,d\theta .
$$

The recipe is short. Multiply the transform of each shadow by $$\lvert\sigma\rvert$$, smear the result back across the plane, and add up. Leave out the factor and you count the low frequencies too often, since all the lines cross at the origin and are far apart further out. Press “Without” to see the fog this makes.

{% include fig.liquid name="to-add" alt="Adding up smeared shadows with and without the filter" caption="Smearing the shadows back, with 1, 6, 30 and 180 of them. <span class='w'>Above</span><span class='n'>Left</span> without the filter, <span class='w'>below</span><span class='n'>right</span> with it. One shadow alone knows nothing about where along the beam things are." %}

The factor has a price. It makes high frequencies larger, and noise lives there. The inverse of $$R$$ is unbounded on $$L^2$$, so a small error in the shadows can become a large error in the picture. With few directions you also see streaks, since whole wedges of $$\hat f$$ are missing.

## What you see

The bright layers are the densest material, which in a tooth is enamel. The softer grey between them is dentine. The thin dark lines are cracks, and the large dark hollow is air. The faint circles are not in the tooth. Each one comes from a single faulty pixel of the detector, which stays in the same place while the tooth turns.

{% include fig.liquid name="to-parts" alt="The parts of the tooth and how dense they are" caption="The same slice with its parts, and how often each density occurs in it." %}

## Sources

The scan is a test file of the open software [TomoPy](https://github.com/tomopy/tomopy) from Argonne National Laboratory. It holds one thin slice, so there is no whole tooth to turn around. The story follows [Cormack’s Nobel lecture](https://www.nobelprize.org/uploads/2018/06/cormack-lecture.pdf), the [Nobel Prize site](https://www.nobelprize.org/prizes/medicine/1979/perspectives/) and a [history of the first scan](https://pmc.ncbi.nlm.nih.gov/articles/PMC8555965).

</div>
