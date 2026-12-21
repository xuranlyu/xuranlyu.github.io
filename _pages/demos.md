---
layout: academic
permalink: /demos/
title: Interactive demos
nav_label: Demos
nav: true
nav_order: 4
description: Interactive mathematics by Xuran Lyu, from a picture of a black hole, a gravitational wave and the human brain to stochastic processes and the Cantor function.
---

<header class="page-head">
  <h1>Interactive demos</h1>
  <p>My experiments in probability and analysis. The first three start from real data: a black hole, a gravitational wave and the human brain. Change the parameters and compare what happens on the graph with what the mathematics predicts.</p>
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
