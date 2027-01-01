---
layout: academic
title: The vibrations of a human brain
description: Can you hear the size of a brain? A riddle from 1910, tried out on the folded surface of the human cortex in 3D.
short: "Can you hear the size of a brain?"
lead: In 1910 a physicist asked what a drum tells you about its size. Here the drum is a human brain.
topic: Spectral geometry · Brain
demo: cortex
order: 0.3
figure: cortex
color: green
math: true
story: true
---

<section class="story" data-for="cortex-demo" aria-label="The story">
  <ol>
    <li data-do="off [data-role='wave-button'];click [data-yaw='-0.5'][data-pitch='0.04'];set mode 1">
      <h2>Göttingen, October 1910</h2>
      <p>The physicist Hendrik Lorentz is giving a lecture, and he poses a riddle. Strike a drum and it gives many notes. Count the notes below some pitch. Does the count depend only on the area of the drum, whatever its shape? David Hilbert, the most famous mathematician of his time, is in the room. He is said to have answered that this would not be proved in his lifetime.</p>
    </li>
    <li data-do="off [data-role='wave-button'];click [data-yaw='-0.5'][data-pitch='0.04'];slide mode 1 12">
      <h2>The student</h2>
      <p>Hermann Weyl, who had been Hilbert’s student, is in the room as well. Less than two years later he has the proof, and he built it with Hilbert’s own tools. Hilbert lived for thirty more years.</p>
    </li>
    <li data-do="off [data-role='wave-button'];click [data-yaw='-0.5'][data-pitch='0.04'];slide mode 12 20">
      <h2>A strange drum</h2>
      <p>Now take a surface that nobody would call a drum. This is half of the sheet that covers the human brain, crumpled up so that it fits inside a skull. A computer can work out how it would vibrate. The first patterns are broad, and then they get finer and finer.</p>
    </li>
    <li data-do="off [data-role='wave-button'];click [data-yaw='-0.5'][data-pitch='0.04'];set mode 26">
      <h2>Count the notes</h2>
      <p>Go up to pattern 200. Weyl’s law, using only the area, says that there should be 196. All those folds, and the notes hardly notice them. If you could hear this brain, you could tell how large the sheet is without ever unfolding it.</p>
    </li>
    <li data-do="click [data-yaw='-0.5'][data-pitch='0.49'];set mode 2;on [data-role='wave-button']">
      <h2>Does the brain play them?</h2>
      <p>In 2023 a paper in <em>Nature</em> argued that maps of brain activity are built from these patterns, so that the shape of the brain limits what it can do. Others wrote back that almost any smooth patterns would have done as well. That argument is still open.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="cortex-demo" data-base="{{ '/assets/profile/data/' | relative_url }}">
  <div class="demo-controls">
    <label>Pattern <input aria-label="Eigenmode" type="range" min="1" max="26" step="1" value="2" data-role="mode" /> <span class="v">no. <span data-role="mode-out">3</span></span></label>
    <div class="demo-seg" role="group" aria-label="Choose a side">
      <button type="button" data-yaw="-0.5" data-pitch="0.04">Outside</button>
      <button type="button" data-yaw="0.5" data-pitch="0.04">Inside</button>
      <button type="button" data-yaw="-0.5" data-pitch="0.49">Top</button>
      <button type="button" data-role="wave-button">Let it vibrate</button>
    </div>
  </div>
  <canvas data-role="main" class="brain" tabindex="0" role="application" aria-label="Left half of the human cortex. Drag or use the arrow keys to turn it."></canvas>
  <p class="demo-caption">Blue and brown move in opposite directions. The pale curves between them stay still. The grey patch is where the two halves join, and it is left out. <span data-role="status" aria-live="polite">Loading the surface, 1.4 MB.</span></p>
  <div class="demo-readout">
    <div><span class="k">eigenvalue λ</span><span class="v" data-role="lambda">–</span></div>
    <div><span class="k">wavelength 2π/√λ</span><span class="v" data-role="wave">–</span></div>
    <div><span class="k">Weyl’s guess at the number of this pattern</span><span class="v" data-role="weyl">–</span></div>
  </div>
</div>

<style>
  .demo-widget canvas.brain { height: min(62vw, 460px); cursor: grab; }
</style>

<figure class="demo-widget">
  <img src="{{ '/assets/profile/figures/cortex-modes.jpg' | relative_url }}" alt="Six patterns on the outer side of the left cortex, from two broad regions to many small patches" width="1800" height="860" loading="lazy" style="width: 100%; height: auto; display: block" />
  <figcaption class="demo-caption">Patterns 2, 3 and 4 above, and 12, 40 and 100 below, rendered in Blender. The front of the brain is on the left.</figcaption>
</figure>

<div class="explanation" markdown="1">

## A drum with folds

The cortex is a sheet a few millimetres thick, crumpled to fit inside the skull. Treat it as a curved surface $$M$$. Such a surface has its own Laplacian $$\Delta_M$$, which measures distance along the folds and not through them. Its eigenfunctions are the shapes in which the surface would vibrate:

$$
-\Delta_M\varphi_k=\lambda_k\varphi_k,\qquad 0=\lambda_1<\lambda_2\le\lambda_3\le\cdots
$$

They play the part that sines and cosines play on a line. The first few split the brain into front and back, then top and bottom. Later ones have shorter and shorter waves.

{% include fig.liquid name="co-string" alt="Patterns on a string and on the cortex" caption="<span class='w'>Above</span><span class='n'>Left</span>, patterns 2, 3, 4 and 10 of a string whose ends are free. <span class='w'>Below</span><span class='n'>Right</span>, the patterns with the same numbers on the cortex. Red goes up while blue goes down." %}

## From a surface to a matrix

The surface comes as 59,000 small triangles. On each one, take functions that are linear, and ask for the equation to hold when it is tested against every such function:

$$
\int_M\nabla\varphi\cdot\nabla\psi=\lambda\int_M\varphi\,\psi\qquad\text{for all }\psi .
$$

This is the weak form that Lax–Milgram uses. On triangles it becomes $$K\varphi=\lambda B\varphi$$, with two sparse matrices of size 29,696. The matrices are assembled here from scratch and solved for the first 200 patterns. The eigenvalues agree with those published by the authors of the surface file to about one part in ten thousand, and patterns 2 to 50 match theirs.

{% include fig.liquid name="co-mesh" alt="A patch of triangles and the pattern of the matrix" caption="<span class='w'>Left</span><span class='n'>Above</span>, a patch of the real surface. The function that belongs to the marked corner is 1 there and 0 at every other corner, so it lives on six triangles. <span class='w'>Right</span><span class='n'>Below</span>, that is why the matrix is almost empty. Each row has about seven entries out of 29,696." %}

## Hearing the area of a brain

Weyl’s law says that the number of eigenvalues below $$\lambda$$ grows like

$$
N(\lambda)\sim\frac{\text{area}(M)}{4\pi}\,\lambda .
$$

It holds for any surface, however folded, and only the area matters. This half of the cortex has an area of 511 cm². At the 200th eigenvalue, Weyl’s law predicts 196. The spectrum knows how large the sheet is, although the sheet is crumpled into a volume much smaller than it looks.

{% include fig.liquid name="co-weyl" alt="Counting patterns on the cortex and on a flat square" caption="The number of patterns below λ. A flat square with the same area counts almost the same. It runs a little ahead because it has an edge of 90 cm, and the next term in Weyl’s law counts the edge." %}

## Does the brain use these patterns?

That is an open argument. A [2023 paper in _Nature_](https://www.nature.com/articles/s41586-023-06098-1) by Pang and others showed that maps of brain activity can be rebuilt efficiently from these patterns, and concluded that the shape of the brain constrains what it does. [Others replied](https://www.biorxiv.org/content/10.1101/2023.07.20.549785.full.pdf) that a smooth basis with enough terms can rebuild almost any smooth map, so a good fit proves little. The mathematics on this page does not settle it.

{% include fig.liquid name="co-basis" alt="A map of brain activity rebuilt from simple pieces" caption="I tried it on one person’s activity map from the data of the paper. The patterns of the surface rebuild 59% of it with 200 terms. Smooth bumps that I spread evenly over the surface, which know nothing about its patterns, reach 57%. This is one map, so it settles nothing, but it shows what the critics mean." %}

## The surface

The mesh is a population average, not one person’s brain. It is the fsLR-32k template from the [code and data of the _Nature_ paper](https://github.com/NSBLab/BrainEigenmodes). The story of 1910 is told in [_112 years of listening to Riemannian manifolds_](https://arxiv.org/abs/2406.18369). The solver, the viewer and the renders were made for this page.

</div>
