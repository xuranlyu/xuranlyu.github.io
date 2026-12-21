---
layout: academic
title: The vibrations of a human brain
description: Solve the Laplace eigenvalue problem on the folded surface of the human cortex, turn it in 3D, and read its area off the spectrum.
lead: This is the left half of the human cortex. The colours show one of its natural patterns of vibration. Drag to turn it, and move the slider to go up the spectrum.
topic: Spectral geometry · Brain
demo: cortex
order: 0.3
figure: cortex
color: green
math: true
---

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

## From a surface to a matrix

The surface comes as 59,000 small triangles. On each one, take functions that are linear, and ask for the equation to hold when it is tested against every such function:

$$
\int_M\nabla\varphi\cdot\nabla\psi=\lambda\int_M\varphi\,\psi\qquad\text{for all }\psi .
$$

This is the weak form that Lax–Milgram uses. On triangles it becomes $$K\varphi=\lambda B\varphi$$, with two sparse matrices of size 29,696. The matrices are assembled here from scratch and solved for the first 200 patterns. The eigenvalues agree with those published by the authors of the surface file to about one part in ten thousand, and patterns 2 to 50 match theirs.

## Hearing the area of a brain

Weyl’s law says that the number of eigenvalues below $$\lambda$$ grows like

$$
N(\lambda)\sim\frac{\text{area}(M)}{4\pi}\,\lambda .
$$

It holds for any surface, however folded, and only the area matters. This half of the cortex has an area of 511 cm². At the 200th eigenvalue, Weyl’s law predicts 196. The spectrum knows how large the sheet is, although the sheet is crumpled into a volume much smaller than it looks.

## Does the brain use these patterns?

That is an open argument. A [2023 paper in _Nature_](https://www.nature.com/articles/s41586-023-06098-1) by Pang and others showed that maps of brain activity can be rebuilt efficiently from these patterns, and concluded that the shape of the brain constrains what it does. [Others replied](https://www.biorxiv.org/content/10.1101/2023.07.20.549785.full.pdf) that a smooth basis with enough terms can rebuild almost any smooth map, so a good fit proves little. The mathematics on this page does not settle it.

## The surface

The mesh is a population average, not one person’s brain. It is the fsLR-32k template from the [code and data of the _Nature_ paper](https://github.com/NSBLab/BrainEigenmodes). The solver, the viewer and the renders were made for this page with Claude.

</div>
