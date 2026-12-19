---
layout: academic
title: Curriculum vitae
nav_label: CV
permalink: /cv/
description: Xuran Lyu’s education, teaching, selected research, and technical experience.
nav: true
nav_order: 5
---

<header class="page-head cv-head">
  <div>
    <h1>Curriculum vitae</h1>
    <p>Xuran Lyu · Durham, NC</p>
    <div class="contacts">{% include contact-links.liquid %}</div>
  </div>
  <button class="primary" type="button" data-print>Print or save PDF <span>↓</span></button>
</header>

<section class="aside-row ruled">
  <h2>Education</h2>
  <div class="entries">
    <article>
      <h3>Duke University</h3>
      <p>M.A. in Economics · Expected May 2027</p>
      <p class="meta">Selected coursework includes measure theory, probability, elliptic PDE, financial derivatives, time series econometrics, and algorithmic trading.</p>
    </article>
    <article>
      <h3>University of Miami</h3>
      <p>B.S. · December 2024</p>
      <p class="meta">Triple major in Mathematics (Computational), Economics (Political), and Philosophy.</p>
    </article>
  </div>
</section>

<section class="aside-row ruled">
  <h2>Teaching</h2>
  <div>
    <h3>Teaching Assistant, MATH 585</h3>
    <p class="meta">Duke University · Algorithmic Trading · August 2026 – present</p>
    <p>I review mathematical derivations and modeling assumptions in Professor David Ye’s course text and develop reproducible examples in Python and QuantConnect.</p>
    <a class="text-link" href="https://github.com/xuranlyu/math585-qc-companion">Course examples <span>↗</span></a>
  </div>
</section>

<section class="aside-row ruled">
  <h2>Research &amp; projects</h2>
  <div class="entries">
    <article>
      <h3><a href="{{ '/research/#double-barrier' | relative_url }}">Double-barrier option pricing</a></h3>
      <p>I compare spectral, finite-difference, and Brownian-bridge Monte Carlo methods under constant volatility, with a focus on rare survival and numerical stability.</p>
    </article>
    <article>
      <h3><a href="{{ '/research/#empirical' | relative_url }}">Empirical finance and forecasting</a></h3>
      <p>Selected projects cover implied volatility around earnings, retail attention and momentum, and out-of-sample forecasts of U.S. housing starts.</p>
    </article>
  </div>
</section>

<section class="aside-row ruled">
  <h2>Skills</h2>
  <dl>
    <dt>Programming</dt><dd>Python, R, C++, MATLAB, Java, Stata, LaTeX</dd>
    <dt>Tools and data</dt><dd>QuantConnect LEAN, WRDS, CRSP, OptionMetrics IvyDB</dd>
    <dt>Languages</dt><dd>Chinese (native), English (fluent)</dd>
  </dl>
</section>
