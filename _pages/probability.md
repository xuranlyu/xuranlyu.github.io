---
layout: academic
title: Probability
permalink: /notes/probability/
description: Xuran Lyu’s notes on probability from Math 340/740 at Duke, 85 pages with 64 pictures.
math: true
pictures:
  - [
      galton,
      6,
      1000,
      697,
      "A board with pins where three balls fall down, and a histogram below",
      "A board with 14 rows of pins. 1200 balls fall down and make the binomial distribution.",
    ]
  - [
      funnel,
      54,
      1000,
      762,
      "Many thin paths that get squeezed together, with bells above them",
      "Averages of coin tosses. They all go to $$\\frac12$$, and the density gets narrower.",
    ]
  - [
      tickets,
      5,
      1800,
      877,
      "Two cubes made of dots. In the right one three planes are missing",
      "Three tickets out of ten, with and without putting them back. The orange point is $$(7,8,9)$$.",
      wide,
    ]
  - [
      couplings,
      34,
      1800,
      620,
      "Three landscapes of towers with the same orange histograms on the walls",
      "Three joint distributions with the same marginals. The marginals do not tell us how the two numbers belong together.",
      wide,
    ]
  - [
      tailwall,
      14,
      1000,
      838,
      "A surface that falls from a high blue part to a flat part, with an orange line that goes down in jumps",
      "The probability that at least the fraction $$t$$ of $$n$$ tosses is heads. For many tosses it is almost a cliff at $$\\frac12$$.",
    ]
  - [
      eggs,
      36,
      1000,
      875,
      "A landscape of blue towers with an orange line on the floor",
      "A chicken lays a Poisson number of eggs, and some of them hatch. The orange line is the conditional expectation.",
    ]
  - [
      terracesb,
      38,
      1800,
      515,
      "A smooth hill, and four pictures of it made of blocks that get smaller",
      "The best guess of a function if we only know in which rectangle we are.",
      wide,
    ]
  - [
      discs,
      44,
      1800,
      1053,
      "Two round surfaces above two discs with random points",
      "A random angle with radius $$U$$ (left) and $$\\sqrt U$$ (right). Only the right one is uniform on the disc.",
      wide,
    ]
  - [
      convcut,
      48,
      1800,
      901,
      "A square cut into slices, and a triangle made of thin lines",
      "Why the sum of two uniform numbers has a triangle as density. Every slice of the square is one line of the triangle.",
      wide,
    ]
  - [
      cltflower,
      51,
      1800,
      553,
      "Five orange blocks in a ring that become a round blue hill",
      "The central limit theorem in the plane. We add 1, 2, 3 and 8 random points from five pieces of a ring.",
      wide,
    ]
  - [
      derham,
      55,
      1000,
      914,
      "A folded surface that is flat in the middle",
      "Distribution functions of random binary numbers from a biased coin. Only for the fair coin it is a straight line.",
    ]
  - [
      kelly,
      60,
      1000,
      896,
      "A hill with an orange line on its ridge and a black line on its side",
      "How fast money grows if we bet a part of it on a good coin. On the ridge is the Kelly bet. Behind the black line we lose everything.",
    ]
  - [
      fisher,
      63,
      1000,
      875,
      "Blue hills that get flat, and orange bars at both ends",
      "A gene in 40 animals over 60 generations. In the end all of them have it, or none.",
    ]
  - [
      walk2d,
      62,
      1000,
      1013,
      "A thin path that climbs up from blue to orange, with a gray trace on the floor",
      "A random walk in the plane, with the time as height.",
    ]
  - [
      knight,
      67,
      1000,
      828,
      "A chessboard made of towers with an orange corner",
      "How long a random knight needs to reach the corner. It is about 200 moves, from almost everywhere.",
    ]
  - [
      metropolis,
      72,
      1000,
      843,
      "Three blue hills and an orange path below them",
      "A random walk that looks for the hills. This is the Metropolis algorithm.",
    ]
  - [
      exit,
      69,
      1800,
      745,
      "Two ring shaped landscapes of small towers",
      "A random walk in a ring. Left the probability to leave through the orange part, right the mean time until it leaves.",
      wide,
    ]
  - [
      pitchfork,
      74,
      1000,
      947,
      "One hill in front that splits into two hills behind an orange line",
      "The Ising model. When it gets colder, one hill splits into two.",
    ]
  - [
      winprob,
      82,
      1000,
      841,
      "A folded surface from orange to blue with five paths on it",
      "The probability to win a game of 40 rounds, while it is played. The curves are five games.",
    ]
  - [
      boxmuller,
      79,
      1800,
      829,
      "A flat checkerboard, and the same checkerboard bent into a round hill",
      "The map of Box and Muller. It turns two uniform numbers into two independent normal ones.",
      wide,
    ]
sections:
  - [1, "Outcomes, events and probabilities", "Aug 26"]
  - [4, "Counting", "Aug 26"]
  - [6, "Conditional probability", "Aug 31"]
  - [10, "Independence", "Sep 2"]
  - [12, "Tossing a coin n times", "Sep 2"]
  - [13, "Most of the time the average is close to p", "Sep 9"]
  - [16, "Biased coins and entropy", "Sep 14"]
  - [18, "Rare events", "Sep 14"]
  - [21, "Distribution functions", "Sep 21"]
  - [23, "Independent random variables", "Sep 21"]
  - [25, "Expectation", "Sep 30"]
  - [28, "Variance and the best guess", "Sep 30"]
  - [30, "What moments say about tails", "Oct 5"]
  - [33, "Two random variables at once", "Oct 14"]
  - [35, "Conditional expectation", "Oct 19"]
  - [39, "Densities", "Oct 21"]
  - [41, "Computing with densities", "Oct 28"]
  - [44, "Joint densities", "Nov 2"]
  - [47, "Sums of independent random variables", "Nov 4"]
  - [50, "The central limit theorem", "Nov 4"]
  - [52, "Laws of large numbers", "Nov 9"]
  - [55, "Ways to converge", "Nov 9"]
  - [58, "Exponential clocks", "Nov 11"]
  - [60, "Markov chains", "Nov 18"]
  - [63, "Where the chain settles down", "Nov 23"]
  - [66, "Long-run averages and exits", "Nov 30"]
  - [70, "Markov chain Monte Carlo", "Dec 2"]
  - [74, "The Poisson process", ""]
  - [75, "Laws as functionals", ""]
  - [78, "Densities under a map", ""]
  - [80, "Mixtures", ""]
  - [82, "Martingales", ""]
  - [83, "An option with a barrier", ""]
---

{% assign book = '/assets/pdf/probability-long.pdf' | relative_url %}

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
  <h1>Probability</h1>
  <p>My notes from Math 340/740 at Duke, with Professor James Nolen. If we toss a coin many times, what can we be almost sure of?</p>
  <p class="actions"><a class="primary" href="{{ book }}">Open the PDF <span>↗</span></a> <a class="text-link" href="{{ book }}" download>Download <span>↓</span></a></p>
  <p class="meta">Fall 2026 · 85 pages, 64 pictures</p>
</header>

<div class="plates ruled">
  {% for p in page.pictures %}
    <figure{% if p[6] %} class="wide"{% endif %}>
      <a href="{{ book }}#page={{ p[1] }}"><img src="{{ '/assets/profile/figures/probability/' | append: p[0] | append: '.webp' | relative_url }}" width="{{ p[2] }}" height="{{ p[3] }}" alt="{{ p[4] }}" loading="lazy"></a>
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
