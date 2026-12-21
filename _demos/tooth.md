---
layout: academic
title: See inside a tooth without cutting it
description: Real X-ray shadows of a tooth from 181 directions. The page turns them into a picture of the inside, with a theorem from 1917 and one use of Fubini.
lead: An X-ray is only a shadow. Add up enough shadows in the right way and you get the inside. Slide the number of directions, and switch the filter off to see what goes wrong.
topic: Fubini and Fourier · Real X-ray data
demo: tooth
order: 0.7
figure: tooth
color: clay
math: true
---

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

## One use of Fubini

Take the Fourier transform of a shadow in $$s$$:

$$
\int_{\mathbb R}Rf(\theta,s)\,e^{-2\pi i\sigma s}\,ds=\int_{\mathbb R^2}f(x)\,e^{-2\pi i\sigma\theta\cdot x}\,dx=\hat f(\sigma\theta).
$$

So each shadow gives you $$\hat f$$ along one line through the origin. All directions together give you $$\hat f$$ everywhere, and a function in $$L^1$$ is determined by its Fourier transform. Two different teeth cannot have the same shadows.

## Why the filter is needed

To get back to $$f$$, write the inverse Fourier transform in polar coordinates. The change of variables brings in a factor $$\lvert\sigma\rvert$$:

$$
f(x)=\int_0^{\pi}\int_{\mathbb R}\hat f(\sigma\theta)\,e^{2\pi i\sigma\theta\cdot x}\,\lvert\sigma\rvert\,d\sigma\,d\theta .
$$

The recipe is short. Multiply the transform of each shadow by $$\lvert\sigma\rvert$$, smear the result back across the plane, and add up. Leave out the factor and you count the low frequencies too often, since all the lines cross at the origin and are far apart further out. Press “Without” to see the fog this makes.

The factor has a price. It makes high frequencies larger, and noise lives there. The inverse of $$R$$ is unbounded on $$L^2$$, so a small error in the shadows can become a large error in the picture. With few directions you also see streaks, since whole wedges of $$\hat f$$ are missing.

## What you see

The bright layers are the densest material, which in a tooth is enamel. The softer grey between them is dentine. The thin dark lines are cracks, and the large dark hollow is air. The faint circles are not in the tooth. Each one comes from a single faulty pixel of the detector, which stays in the same place while the tooth turns.

## Sources

Johann Radon proved the inversion formula in 1917, long before anyone could use it. The scan is a test file of the open software [TomoPy](https://github.com/tomopy/tomopy) from Argonne National Laboratory. It holds one thin slice, so there is no whole tooth to turn around. The reconstruction and the page were made with Claude.

</div>
