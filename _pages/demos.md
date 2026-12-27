---
layout: academic
permalink: /demos/
title: Interactive demos
nav_label: Demos
nav: true
nav_order: 4
description: Interactive mathematics by Xuran Lyu. Real data from a wood in Massachusetts, a black hole, planets, the brain, an earthquake, the tides of D-Day, the Federalist papers, Bitcoin mining and the oil market, sixteen famous distributions, proofs checked by a computer, Riemann surfaces to walk on, a needle that needs no room, a surface with 27 straight lines, a ring of spheres to even out, walkers who are copied when somebody dies, birds that compete for one island, a Counter-Strike map that looks for its own walls, and experiments in stochastic processes and measure theory.
---

<header class="page-head">
  <h1>Interactive demos</h1>
  <p>My experiments in probability and analysis. The first fifteen start from real data, and each of them tells a story, from a wood at night and a black hole and the centre of the Earth to a tooth and a box of bath toys. Change the parameters and compare what happens on the graph with what the mathematics predicts.</p>
</header>

<div class="gallery demo-list ruled">
  {% assign demos = site.demos | sort: 'order' %}
  {% for demo in demos %}
    <a href="{{ demo.url | relative_url }}">
      <div class="art {{ demo.color }}"><img src="{{ '/assets/profile/figures/' | append: demo.figure | append: '.svg' | relative_url }}" alt=""></div>
      <div class="eyebrow">{{ demo.topic }}</div>
      <h2>{{ demo.title }}</h2>
      <p>{{ demo.description }}</p>
    </a>
  {% endfor %}
</div>
