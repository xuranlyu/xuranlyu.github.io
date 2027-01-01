---
layout: academic
title: A brain scan with 96% of the data missing
description: How do you scan someone who cannot lie still? Real MRI data, most of it thrown away, and the norm that brings the picture back.
short: "Real MRI data, most of it thrown away, and the norm that brings the picture back."
lead: A child in a scanner cannot hold its breath for minutes. This is how a change of norm helped.
topic: L¹ and L² · Real scanner data
demo: mri
order: 0.6
figure: mri
color: green
math: true
story: true
---

<section class="story" data-for="mri-demo" aria-label="The story">
  <ol>
    <li data-do="click [data-method='zero'];click [data-keep='90']">
      <h2>Hold your breath</h2>
      <p>An MRI scan takes minutes, and you must not move. A sick child cannot lie still for that long or hold its breath. Doctors had a way out, and it was not a nice one. They could deepen the anaesthesia until the child stopped breathing for a couple of minutes.</p>
    </li>
    <li data-do="click [data-method='zero'];click [data-keep='25']">
      <h2>Measure less</h2>
      <p>The scanner cannot simply go faster. It could only take fewer measurements. A group at the University of Wisconsin tried that, and the usual programs gave them pictures like this one. So they asked a mathematician at Caltech, Emmanuel Candès.</p>
    </li>
    <li data-do="click [data-method='l2'];click [data-keep='25']">
      <h2>The sensible repair</h2>
      <p>The obvious thing is to use everything you know about the machine and pick the smallest picture that fits, in the sense of least squares. It is better. The fine grain that covers it is the missing data.</p>
    </li>
    <li data-do="click [data-method='l1'];click [data-keep='25']">
      <h2>“The truth”</h2>
      <p>Candès punished the grain itself. He changed the norm, and hoped for a slightly cleaner image. On his test picture he got the original back, exactly. “What I was not expecting was that it would give me the truth,” he said later. A real head is harder than a test picture, so ours is not exact. Compare it with the last one, though. The data are the same.</p>
    </li>
    <li data-do="click [data-method='l1'];click [data-keep='50']">
      <h2>Why should that work?</h2>
      <p>It looked too good. The textbooks said that you need far more measurements than that. Candès took the question to Terence Tao, and together with Justin Romberg they proved it. If a picture is simple in the right language, a few random frequencies are enough.</p>
    </li>
    <li data-do="click [data-method='l1'];click [data-keep='90']">
      <h2>Back to the hospital</h2>
      <p>In 2017 two scanners built on this idea were approved in the United States. A theorem about the corners of a ball now shortens the time that people spend lying in the tube.</p>
    </li>
  </ol>
</section>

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

{% include fig.liquid name="mr-space" alt="The measured frequencies and the view of each receiver" caption="<span class='w'>Left</span><span class='n'>Above</span>, the values that this scan measured, brighter where they are larger. Grey was never measured. <span class='w'>Right</span><span class='n'>Below</span>, a rough picture from each of the eight receivers. Each one hears its own side of the head best." %}

## Three ways to fill the gaps

The data no longer fix the picture. Infinitely many pictures agree with them, so you have to say which one you want.

**Zeros.** Pretend the missing values are zero. That multiplies the Fourier transform by a mask, so the picture is convolved with the transform of the mask. The result is a blur.

{% include fig.liquid name="mr-point" alt="What becomes of a single bright point" caption="What filling with zeros does to one bright point. It gets wider, which is the blur, and it throws a faint haze over the whole picture. A head is a sum of such points." %}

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

{% include fig.liquid name="mr-corner" alt="Two unit balls touching a line, and how few wavelets a head needs" caption="<span class='w'>Left</span><span class='n'>Above</span>, all points on the line fit the data. The round ball touches it at a point with two coordinates, the one with corners at a point with one. <span class='w'>Right</span><span class='n'>Below</span>, this head keeps 99% of its energy in 4% of the wavelets. In pixels it takes 46%." %}

## Does it really work

Nobody knows the true picture here, because the scanner never measured the rest. So before doing anything I set aside a tenth of the measured points outside the middle and asked each method to predict them. The error on the page is the size of the miss, as a share of the size of those values.

With all the data that remain, the two norms are close, 31% against 26%. With 3.9% of the grid it is 57% against 37%, and you can see it. I also chose $$\lambda$$ by that score, which favours the sparse method a little.

{% include fig.liquid name="mr-miss" alt="The miss on values that were set aside" caption="The error on the values that no method was shown. The fewer data there are, the more the choice of the norm matters." %}

Look closely at the sparse picture at 3.9%, though. It is clean, and some of the folds are gone. A smooth picture is not the same as a correct one, and in a hospital that matters.

## Sources

The scan comes from the open [SigPy tutorial](https://github.com/mikgroup/sigpy-mri-tutorial) by the group of Michael Lustig at Berkeley. The reconstruction was written from scratch for this page, with Daubechies wavelets and 150 steps of an accelerated gradient method. The story follows [Candès’s own account](https://typeset.io/pdf/a-short-tour-of-compressive-sensing-k199ojv6q7.pdf), an article in the [_Communications of the ACM_](https://cacm.acm.org/?p=21561) and [David Donoho’s briefing](https://legacy.slmath.org/system/cms/files/575/files/original/Donoho-Briefing-June2017.pdf) to Congress.

</div>
