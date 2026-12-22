---
layout: academic
title: A brain scan with 96% of the data missing
description: Real MRI data from a scanner that measured only an eighth of what it should have. Throw away more, and see which mathematics still finds the brain.
lead: An MRI scanner is slow because it measures the Fourier transform of your head one point at a time. So measure less, and let mathematics fill the gaps. The choice of norm decides whether that works.
topic: L¹ and L² · Real scanner data
demo: mri
order: 0.6
figure: mri
color: green
math: true
---

<div class="demo-widget" id="mri-demo" data-base="{{ '/assets/profile/data/' | relative_url }}" data-errors='{"90":{"share":11.3,"zero":68,"l2":31,"l1":26},"50":{"share":6.7,"zero":79,"l2":42,"l1":30},"25":{"share":3.9,"zero":86,"l2":57,"l1":37}}'>
  <div class="demo-controls">
    <div class="demo-seg" role="group" aria-label="How to fill the gaps">
      <button type="button" class="is-on" data-method="zero">Fill with zeros</button>
      <button type="button" data-method="l2">Least squares, L²</button>
      <button type="button" data-method="l1">Sparse, L¹</button>
    </div>
    <div class="demo-seg" role="group" aria-label="How much of the data to use">
      <button type="button" class="is-on" data-keep="90">11.3% of the points</button>
      <button type="button" data-keep="50">6.7%</button>
      <button type="button" data-keep="25">3.9%</button>
    </div>
  </div>
  <div class="mri-pair">
    <figure><img data-role="picture" src="{{ '/assets/profile/data/mri-zero-90.jpg' | relative_url }}" alt="Slice through a head" width="360" height="460" /><figcaption class="demo-caption">The brain, rebuilt.</figcaption></figure>
    <figure><img data-role="mask" src="{{ '/assets/profile/data/mri-mask-90.jpg' | relative_url }}" alt="The points of the Fourier plane that were used, dense in the middle and sparse outside" width="360" height="460" /><figcaption class="demo-caption">White: the points of the Fourier plane that were used.</figcaption></figure>
  </div>
  <div class="demo-readout">
    <div><span class="k">part of the Fourier plane used</span><span class="v" data-role="share">–</span></div>
    <div><span class="k">error on measurements it never saw</span><span class="v" data-role="error">–</span></div>
  </div>
</div>

<style>
  .mri-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem; }
  .mri-pair figure { margin: 0; }
  .mri-pair img { display: block; width: 100%; height: auto; background: #000; }
</style>

<div class="explanation" markdown="1">

## The scanner sees the Fourier transform

A magnet cannot look at one point inside your head. What the receivers pick up is an integral over the whole slice, and by turning extra fields on and off the machine chooses the frequency:

$$
y_c(k)=\int s_c(x)\,u(x)\,e^{-2\pi i k\cdot x}\,dx .
$$

Here $$u$$ is the picture and $$s_c$$ says how well receiver $$c$$ hears each place. This scanner has eight receivers. It takes the values $$k$$ one after another, and that is why you lie there for so long. In this scan it measured 12.4% of the grid, densely in the middle and at scattered points outside.

## Three ways to fill the gaps

The data no longer fix the picture. Infinitely many pictures agree with them, so you have to say which one you want.

**Zeros.** Pretend the missing values are zero. That multiplies the Fourier transform by a mask, so the picture is convolved with the transform of the mask. The result is a blur.

**Least squares.** Use what is known about the receivers, and among the pictures that fit take one with a small $$L^2$$ norm:

$$
\min_u\ \lVert Au-y\rVert_2^2+\mu\lVert u\rVert_2^2 .
$$

**Sparse.** Write the picture in wavelets, $$u=\sum_j c_j\psi_j$$, and make the $$L^1$$ norm of the coefficients small instead:

$$
\min_u\ \tfrac12\lVert Au-y\rVert_2^2+\lambda\sum_j\lvert c_j\rvert .
$$

## Why L¹ helps

The unit ball of $$L^2$$ is round. The unit ball of $$L^1$$ has corners, and the corners lie on the axes, where most coefficients are zero. The pictures that fit the data form a flat set. Blow the ball up until it touches that set, and it tends to touch at a corner. So the $$L^1$$ answer uses few wavelets. Pictures of heads need few wavelets, because most of a head is smooth and the edges are thin. The errors that come from the gaps look like noise and need many. In 2006 Candès, Romberg and Tao [proved](https://arxiv.org/abs/math/0409186) that for sparse signals this can recover the exact answer from far fewer frequencies than the usual sampling rule asks for.

## Does it really work

Nobody knows the true picture here, because the scanner never measured the rest. So before doing anything I set aside a tenth of the measured points outside the middle and asked each method to predict them. The error on the page is the size of the miss, as a share of the size of those values.

With all the data that remain, the two norms are close, 31% against 26%. With 3.9% of the grid it is 57% against 37%, and you can see it. I also chose $$\lambda$$ by that score, which favours the sparse method a little.

Look closely at the sparse picture at 3.9%, though. It is clean, and some of the folds are gone. A smooth picture is not the same as a correct one, and in a hospital that matters.

## Sources

The scan comes from the open [SigPy tutorial](https://github.com/mikgroup/sigpy-mri-tutorial) by the group of Michael Lustig at Berkeley. The reconstruction was written from scratch for this page, with Daubechies wavelets and 150 steps of an accelerated gradient method. The analysis and the page were made with Claude.

</div>
