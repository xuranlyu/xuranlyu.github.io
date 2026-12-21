---
layout: academic
permalink: /demos/
title: Interactive demos
nav_label: Demos
nav: true
nav_order: 4
description: Interactive mathematics by Xuran Lyu. Real data from a black hole, a gravitational wave, planets, the cosmic background, the brain and the oil market, and experiments in stochastic processes and measure theory.
---

<header class="page-head">
  <h1>Interactive demos</h1>
  <p>My experiments in probability and analysis. The first eight start from real data, from a black hole and the oldest light in the universe to a tooth and the price of oil. Change the parameters and compare what happens on the graph with what the mathematics predicts.</p>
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
