---
layout: academic
title: Elliptic PDE
permalink: /notes/elliptic-pde/
description: Xuran Lyu’s notes on elliptic partial differential equations from Math 653 at Duke, 98 pages with 73 pictures.
math: true
pictures:
  - [
      tunnel,
      3,
      1000,
      750,
      "A blue wave that hits an orange wall, and a smaller wave behind the wall",
      "A wave packet hits a wall that is higher than its energy. A part of it comes out on the other side.",
    ]
  - [
      meanvalue,
      18,
      1000,
      965,
      "A saddle surface with an orange closed curve on it and a dot in the middle",
      "A harmonic function. The average height of the curve is the height at the dot.",
    ]
  - [
      aperture,
      11,
      1800,
      893,
      "A triangular block, and a surface with a peak and six ridges",
      "A triangle and its Fourier transform. Every side of the triangle gives a ridge.",
      wide,
    ]
  - [
      sphharm,
      16,
      1800,
      399,
      "Five spheres with blue and orange bumps",
      "Spherical harmonics of degree 1, 2, 3, 5 and 8. They are the eigenfunctions of the Laplacian on the sphere.",
      wide,
    ]
  - [
      kink,
      26,
      1800,
      846,
      "Two surfaces that start from the same tent. On the left the edges stay, on the right the surface is smooth",
      "The same corner at the front edge. The wave equation carries it along. The Laplace equation makes it smooth at once.",
      wide,
    ]
  - [
      c0fail,
      29,
      1800,
      938,
      "A smooth looking saddle surface, and a surface with a sharp spike",
      "A continuous $$\\Delta u$$ on the left, and $$\\partial_1^2u$$ on the right, which goes to infinity at $$0$$.",
      wide,
    ]
  - [
      highm,
      59,
      1800,
      587,
      "Three wavy surfaces on a disk. The waves move to the edge",
      "The real part of $$(x+iy)^m$$. The larger $$m$$ is, the closer the function lives to the boundary.",
      wide,
    ]
  - [
      randomwave,
      60,
      1800,
      995,
      "A random wavy surface, and a surface with circular waves around a high peak",
      "Eighty plane waves with random phases, and the same waves when all phases agree at one point.",
      wide,
    ]
  - [
      loomis,
      63,
      1000,
      1047,
      "A set made of small blue cubes with its three orange shadows",
      "A set and its three shadows. If the shadows are small, the set is small. This is the first step to the Sobolev inequality.",
    ]
  - [
      hermite,
      68,
      1000,
      575,
      "Thirteen waves above each other inside a parabola",
      "The first 13 eigenfunctions of the harmonic oscillator. Outside of the parabola they decay.",
    ]
  - [
      confine,
      65,
      1800,
      785,
      "A bowl, and six wavy disks at different heights",
      "A potential and its first six eigenfunctions, each at the height of its eigenvalue.",
      wide,
    ]
  - [
      osc2d,
      68,
      1800,
      476,
      "Five surfaces with more and more hills",
      "The harmonic oscillator in two variables. The numbers are the eigenvalues.",
      wide,
    ]
  - [
      stereo,
      81,
      1800,
      618,
      "A flat checkerboard, and the same checkerboard on a sphere",
      "Stereographic projection. Squares far away in the plane are small on the sphere.",
      wide,
    ]
  - [
      evaporate,
      84,
      1800,
      675,
      "A flat wavy surface, a low hill and a thin high peak",
      "Three functions with the same critical norm. The energy can escape into a peak, and then nothing is left in the limit.",
      wide,
    ]
  - [
      path,
      88,
      1000,
      861,
      "A surface that starts flat in front and becomes a wave at the back",
      "The method of continuity. In front the equation is easy, at the back is the solution we want.",
    ]
  - [sandwich, 94, 1000, 916, "Three surfaces above each other, cut open at the corner", "A solution between a subsolution and a supersolution."]
  - [
      logistic,
      95,
      1800,
      584,
      "A round block, and two surfaces that start with the same hill. One dies out and one stays",
      "Animals that live in a disk. In the middle the disk is a bit too small and they all die. On the right it is slightly larger.",
      wide,
    ]
  - [
      amput,
      96,
      1800,
      762,
      "A bent surface with an orange curve on it, and a graph with a jump",
      "The price of an American put. The orange curve is where one should exercise. The second derivative jumps there.",
      wide,
    ]
  - [
      vortex,
      98,
      1800,
      491,
      "Four square pictures with blue and orange swirls that become larger",
      "A fluid in two dimensions at four times. Small vortices merge into bigger ones.",
      wide,
    ]
sections:
  - [2, "The equation and its energy", "Aug 24"]
  - [4, "Convolution and the Fourier transform", "Aug 24"]
  - [8, "Inversion and Plancherel", "Aug 26"]
  - [11, "Symbols and ellipticity", "Aug 26 and Sep 2"]
  - [15, "Harmonic functions", "Aug 31"]
  - [19, "Distributions", "Aug 31 and Sep 2"]
  - [23, "The Sobolev spaces Hₛ", "Sep 2"]
  - [25, "Solutions of the Laplace equation are smooth", "Sep 2 and 9"]
  - [28, "Hölder regularity", "Sep 9, 14 and 16"]
  - [33, "Hardy's inequality", "Sep 16"]
  - [34, "Finding a minimum", "Sep 16 and 21"]
  - [39, "Pseudodifferential operators", "Sep 23 and 28"]
  - [42, "The parametrix", "Sep 28 and 30"]
  - [45, "Adjoints and products", "Sep 30, Oct 5 and 7"]
  - [48, "Lax–Milgram and the energy space", "Oct 7 and 14"]
  - [51, "Agmon's identity", "Oct 14"]
  - [53, "Exponential decay", "Oct 14 and 19"]
  - [56, "Moser iteration", "Oct 19 and 21"]
  - [59, "From integrals to points: three examples", "Oct 26"]
  - [62, "The Sobolev inequality", "Oct 26 and 28"]
  - [65, "Discrete spectrum", "Oct 28 and Nov 4"]
  - [66, "The harmonic oscillator", "Nov 4"]
  - [69, "Maximum principles", "Nov 6"]
  - [72, "A nonlinear equation", "Nov 6 and 11"]
  - [75, "The subcritical case", "Nov 11"]
  - [79, "The critical power", "Nov 13"]
  - [80, "The bubble", "Nov 13"]
  - [83, "Below the threshold", "Nov 13 and 16"]
  - [85, "The method of continuity", "Nov 16 and 18"]
  - [88, "Fixed points", "Nov 18 and 23"]
  - [92, "Sub- and supersolutions", "Nov 23"]
  - [95, "Comparison and viscosity solutions", ""]
---

{% assign book = '/assets/pdf/elliptic-pde-long.pdf' | relative_url %}

<style>
  .page-head .actions { margin-top: 1.4rem; }
  .plates { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(2rem, 4vw, 3.4rem) clamp(1.5rem, 4vw, 3.4rem); padding-bottom: var(--section); }
  .plates figure { margin: 0; }
  .plates .wide { grid-column: 1 / -1; }
  .plates figure > a { display: block; }
  .plates img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: contain; mix-blend-mode: multiply; }
  .plates .wide img { aspect-ratio: auto; }
  .plates figcaption { margin-top: 0.9rem; max-width: 40rem; }
  [data-theme="dark"] .plates figure > a { background: #f4f4f1; padding: 1rem; }
  .toc-cols { columns: 2; column-gap: clamp(1.5rem, 4vw, 3.4rem); padding: 0; margin: 1.4rem 0 0; list-style: none; }
  .toc-cols li { display: grid; grid-template-columns: 2.2rem 1fr auto; column-gap: 0.6rem; align-items: baseline; padding-block: 0.32rem; break-inside: avoid; }
  .toc-cols .n, .toc-cols .d { color: var(--muted); font-variant-numeric: tabular-nums; }
  .toc-cols .d { font-size: 0.82em; }
  .inside { padding-bottom: var(--section); }
  @media (max-width: 640px) { .plates, .toc-cols { grid-template-columns: 1fr; columns: 1; } }
</style>

<header class="page-head">
  <h1>Elliptic PDE</h1>
  <p>My notes from Math 653 at Duke, with Professor Mark Stern. When does an equation like \(-\Delta u+Vu=f\) have a solution, and what does the solution look like?</p>
  <p class="actions"><a class="primary" href="{{ book }}">Open the PDF <span>↗</span></a> <a class="text-link" href="{{ book }}" download>Download <span>↓</span></a></p>
  <p class="meta">Fall 2026 · 98 pages, 73 pictures</p>
</header>

<div class="plates ruled">
  {% for p in page.pictures %}
    <figure{% if p[6] %} class="wide"{% endif %}>
      <a href="{{ book }}#page={{ p[1] }}"><img src="{{ '/assets/profile/figures/elliptic/' | append: p[0] | append: '.webp' | relative_url }}" width="{{ p[2] }}" height="{{ p[3] }}" alt="{{ p[4] }}" loading="lazy"></a>
      <figcaption>{{ p[5] | markdownify | remove: '<p>' | remove: '</p>' | strip }} <a href="{{ book }}#page={{ p[1] }}">Page {{ p[1] }}</a></figcaption>
    </figure>
  {% endfor %}
</div>

<section class="inside ruled">
  <h2>Sections</h2>
  <p>The dates are the days of the lectures. The last section was not part of the course.</p>
  <ol class="toc-cols">
    {% for s in page.sections %}
      <li><span class="n">{{ forloop.index }}</span><a href="{{ book }}#page={{ s[0] }}">{{ s[1] }}</a><span class="d">{{ s[2] }}</span></li>
    {% endfor %}
  </ol>
</section>
