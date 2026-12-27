---
layout: academic
title: Measure theory
permalink: /notes/measure-theory/
description: Xuran Lyu’s notes on measure theory from Math 631 at Duke, 141 pages with 126 pictures.
math: true
pictures:
  - [
      preimage-band,
      11,
      1000,
      1023,
      "A surface with two hills and an orange band around them",
      "The points where a function is between $$a$$ and $$b$$. For Lebesgue it is enough that we can measure such sets.",
    ]
  - [
      devil,
      24,
      1000,
      938,
      "A stepped surface that climbs to one corner of a square",
      "The Cantor function in two variables. It is continuous, climbs from 0 to 1, and is flat around almost every point.",
    ]
  - [
      averages,
      38,
      1000,
      848,
      "Averages of an interval as a surface, with a curve on the back wall",
      "All averages of the indicator of $$[0,1]$$ at once. The highest point over each $$x$$ is the maximal function.",
    ]
  - [
      xy,
      49,
      1000,
      701,
      "A surface with a high mountain and a deep valley at one corner",
      "$$(x-y)/(x+y)^3$$. Integrate in one order and you get $$\\tfrac12$$, in the other order $$-\\tfrac12$$.",
    ]
  - [
      corner,
      42,
      1800,
      728,
      "A step function with its integral, and a surface that is torn at one corner",
      "Left: a function and its integral, which has a corner. Right: the averages over $$(-s,t)$$. Along the diagonal they are all 0, but the derivative at the corner does not exist.",
      wide,
    ]
  - [
      layercake,
      51,
      1800,
      771,
      "Two hills, and next to them the same hills as a stack of flat layers",
      "The volume under a graph is the sum of its layers.",
      wide,
    ]
  - [
      balls,
      52,
      1800,
      492,
      "A star, an octahedron, a sphere, a rounded cube and a cube",
      "The unit balls of the $$p$$-norms in space, for $$p=\\tfrac12,1,2,4,\\infty$$. The first one is not convex, and there the triangle inequality is false.",
      wide,
    ]
  - [
      hahn,
      75,
      1000,
      990,
      "A wavy surface over a plane that is cut into blue and orange parts",
      "A measure with signs. The Hahn decomposition cuts the plane into the part above sea level and the part below.",
    ]
  - [
      conv-surface,
      85,
      1000,
      716,
      "A blue surface with a smooth orange curve on the wall behind it",
      "A convolution. Cut the blue surface at $$x$$ and take the area of the cut. The areas are the orange curve.",
    ]
  - [
      torus2d,
      92,
      1800,
      513,
      "Three wavy surfaces that come closer and closer to a flower shape",
      "Fourier series in two dimensions, with more and more frequencies.",
      wide,
    ]
  - [
      partials,
      92,
      1000,
      771,
      "Many wavy curves, one behind the other, that approach a square wave",
      "Partial sums of a square wave. The overshoot at the jump gets narrower, but not lower.",
    ]
  - [
      gauss-contour,
      95,
      1000,
      779,
      "A blue hill over the complex plane with a rectangle drawn on it",
      "The Gaussian over the complex plane, and the contour that gives its Fourier transform.",
    ]
  - [heat, 98, 1000, 793, "Three blocks that melt into a smooth hill", "The heat equation. The blocks become smooth at once."]
  - [
      unfair,
      114,
      1000,
      851,
      "A steep surface between two flat parts, with a black line across it",
      "The chance to reach 100 dollars before 0. You start with $$a$$ dollars, and $$p$$ is the chance to win a round.",
    ]
  - [
      condexp,
      110,
      1800,
      519,
      "A wavy surface and three versions of it made of blocks",
      "Conditional expectation. The less we know, the larger the blocks.",
      wide,
    ]
  - [
      normal-rot,
      121,
      1000,
      934,
      "A bell over a plane, with a cloud of points under it",
      "Two independent normal variables. The cloud does not know where the axes are.",
    ]
  - [
      inversion-kernel,
      125,
      1000,
      854,
      "A surface that becomes a plateau with ripples at its edges",
      "How one gets a law back from its characteristic function. With more frequencies the surface becomes the indicator of an interval.",
    ]
  - [
      sphere,
      129,
      1800,
      719,
      "Two spheres, one with a strip from pole to pole, one with a strip around the equator",
      "Two families of thin strips. They give two different answers to the question where a random point on a great circle is.",
      wide,
    ]
  - [
      bm-density,
      130,
      1000,
      791,
      "Many irregular paths on a floor, with four bell curves standing over them",
      "Brownian paths, and the densities of $$B_t$$ over them.",
    ]
  - [
      levy-levels,
      133,
      1000,
      822,
      "Ten graphs, one behind the other, that become rougher and rougher",
      "One Brownian path as it is built, from a straight line to level 9.",
    ]
  - [
      hitting,
      139,
      1000,
      823,
      "A surface with a very high peak in one corner",
      "When does a Brownian path reach the level $$a$$ for the first time? Almost surely it does, but the expected time is infinite.",
    ]
  - [
      killed,
      140,
      1000,
      776,
      "A hill of heat next to a transparent wall",
      "The Brownian paths that have not touched the wall. The density is $$0$$ there, and mass gets lost.",
    ]
sections:
  - [2, "Why a new integral", "Aug 25"]
  - [4, "Outer measure", "Aug 25"]
  - [7, "A set that cannot be measured", "Aug 27"]
  - [8, "σ-algebras", "Aug 27"]
  - [10, "Measurable functions", "Aug 27, Sep 1 and 3"]
  - [17, "Measures", "Sep 3"]
  - [18, "Lebesgue measure", "Sep 3 and 8"]
  - [21, "The Cantor set", "Sep 8"]
  - [26, "The integral", "Sep 15"]
  - [31, "Limits and integrals", "Sep 15 and 17"]
  - [35, "Approximation in L¹", "Sep 17 and 22"]
  - [37, "The maximal function", "Sep 22"]
  - [40, "Differentiation of integrals", "Sep 22 and 24"]
  - [43, "Product measures", "Sep 24 and 29"]
  - [47, "Double integrals", "Oct 1 and 6"]
  - [51, "Lᵖ spaces", "Oct 15"]
  - [56, "Completeness", "Oct 20"]
  - [57, "Convergence in measure", "Oct 20 and 22"]
  - [59, "Dual spaces", "Oct 22"]
  - [60, "Inner products and Hilbert spaces", "Oct 22, 27 and 29"]
  - [68, "Real and complex measures", "Nov 3 and 5"]
  - [76, "The Radon–Nikodym theorem", "Nov 10"]
  - [80, "Measures on the line", "Nov 12"]
  - [84, "Convolution and smooth approximation", "Nov 12 and 17"]
  - [88, "Fourier series", "Nov 17 and 19"]
  - [93, "The Fourier transform", "Nov 19"]
  - [98, "Probability", "Nov 24"]
  - [102, "Laws of large numbers", "Dec 1"]
  - [105, "The zero–one law", "Dec 1"]
  - [108, "Conditional expectation", "Dec 3"]
  - [111, "Martingales", "Dec 3"]
  - [115, "Famous laws", ""]
  - [121, "Characteristic functions", ""]
  - [127, "Conditional densities", ""]
  - [129, "Brownian motion", ""]
  - [133, "What Brownian paths look like", ""]
  - [136, "Reflection, barriers and heat", ""]
---

{% assign book = '/assets/pdf/measure-theory-long.pdf?v=2' | relative_url %}
{% assign short = '/assets/pdf/measure-theory.pdf' | relative_url %}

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
  <h1>Measure theory</h1>
  <p>My notes from Math 631 at Duke, with Professor Alexander Kiselev. They start with the length of a set and end with Brownian motion.</p>
  <p class="actions"><a class="primary" href="{{ book }}">Open the PDF <span>↗</span></a> <a class="text-link" href="{{ book }}" download>Download <span>↓</span></a> <a class="text-link" href="{{ short }}">Short version <span>↗</span></a></p>
  <p class="meta">Fall 2026 · 141 pages, 126 pictures · short version 40 pages</p>
</header>

<div class="plates ruled">
  {% for p in page.pictures %}
    <figure{% if p[6] %} class="wide"{% endif %}>
      <a href="{{ book }}#page={{ p[1] }}"><img src="{{ '/assets/profile/figures/measure/' | append: p[0] | append: '.webp' | relative_url }}" width="{{ p[2] }}" height="{{ p[3] }}" alt="{{ p[4] }}" loading="lazy"></a>
      <figcaption>{{ p[5] | markdownify | remove: '<p>' | remove: '</p>' | strip }} <a href="{{ book }}#page={{ p[1] }}">Page {{ p[1] }}</a></figcaption>
    </figure>
  {% endfor %}
</div>

<section class="inside ruled">
  <h2>Sections</h2>
  <p>The dates are the days of the lectures. The last six sections were not part of the course.</p>
  <ol class="toc-cols">
    {% for s in page.sections %}
      <li><span class="n">{{ forloop.index }}</span><a href="{{ book }}#page={{ s[0] }}">{{ s[1] }}</a><span class="d">{{ s[2] }}</span></li>
    {% endfor %}
  </ol>
</section>
