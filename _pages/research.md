---
layout: academic
permalink: /research/
title: Research
description: Double-barrier option pricing, numerical stability, rough volatility, and empirical work on financial and economic time series.
nav: true
nav_order: 2
---

<header class="page-head">
  <h1>Research</h1>
  <p>I use probability and numerical analysis to study option pricing. On the empirical side, I test what financial and economic time series can tell us about the future.</p>
</header>

<section id="double-barrier" class="feature ruled">
  <div>
    <p class="eyebrow">Independent research · In progress</p>
    <h2>Double-barrier option pricing</h2>
    <p>For a double knock-out option, touching either barrier ends the contract. When the barriers are close together, a simulation can produce thousands of zero payoffs. How reliable is the estimate that comes out of that sample?</p>
    <p>I compare Brownian-bridge Monte Carlo estimates with a spectral solution and a finite-difference solution of the pricing equation. I track pricing error, variance, and runtime as survival becomes rare.</p>
    <a class="text-link" href="{{ '/probability-process-lab/' | relative_url }}">Explore stochastic processes <span>→</span></a>
  </div>
  <figure>
    <div class="art blue"><img src="{{ '/assets/profile/figures/barriers.svg' | relative_url }}" alt="Illustrative sample paths between dashed barriers, with dots where paths first touch a barrier."></div>
    <figcaption>The dark path stays inside both barriers. Dots on the dashed lines mark where the lighter paths first touch a barrier.</figcaption>
  </figure>
</section>

<section class="aside-row ruled" id="rough-volatility">
  <h2>Rough volatility</h2>
  <div>
    <p>In the rough Heston model, a fractional Riccati equation determines the characteristic function used in Fourier pricing. I’m interested in how the numerical error in that equation carries through to the option price, especially at short maturities.</p>
    <p>I’m also interested in estimating volatility roughness from high-frequency option data and in how sampling affects those estimates.</p>
    <a class="text-link" href="{{ '/assets/pdf/summer-mathematics-learning-notes.pdf' | relative_url }}#page=139">Read my notes on stochastic volatility <span>↗</span></a>
  </div>
</section>

<section class="aside-row ruled" id="salt-and-chili">
  <h2>Salt and chili</h2>
  <div>
    <p class="meta">Research note · Version 3 · December 2026</p>
    <p>Chili reached China through its coasts but conquered the interior. Under the Qing salt monopoly each county was legally assigned to one salt district, so assigned supply changed at district borders. I ask whether harder access to salt pushed inland households towards chili. The first step is to show that a legal border changed what salt actually cost, which in southern Hunan it apparently did not.</p>
    <a class="text-link" href="{{ '/research/salt-and-chili/' | relative_url }}">Note, map and pilot data <span>→</span></a>
  </div>
</section>

<section class="aside-row ruled" id="mackinnon">
  <h2>Critical values by simulation</h2>
  <div>
    <p class="meta">Replication note · December 2026</p>
    <p>The Engle–Granger test, a standard first check in pairs trading, has no closed-form null distribution, so its critical values come from MacKinnon’s (2010) simulated tables. I re-derived his values for a pair of series from 13 million simulated pairs. The asymptotic 5% value comes out at −3.3348 against his −3.3361, and the whole critical-value curve for samples of 20 to 1,000 agrees with his to within 0.0024.</p>
    <a class="text-link" href="{{ '/research/mackinnon-replication/' | relative_url }}">Note and notebook <span>→</span></a>
  </div>
</section>

<section class="aside-row ruled" id="empirical">
  <h2>Empirical projects</h2>
  <div class="entries">
    <article>
      <h3>Implied volatility before earnings</h3>
      <p>Can changes in implied volatility before an earnings announcement predict subsequent stock returns? I examined 2,868 announcements across 32 stocks from 1996 to 2025. I found no statistically significant predictive relationship in either of the two periods I tested.</p>
      <a class="text-link" href="https://github.com/xuranlyu/earnings-iv-signal">Project on GitHub <span>↗</span></a>
    </article>
    <article>
      <h3>Retail attention and momentum</h3>
      <p class="meta">MATH 585 · Team project</p>
      <p>We tested whether Wikipedia and Reddit activity improved forecasts of returns or their absolute values for 38 U.S. stocks. I wrote the validation notebook and report, helped implement the strategy, and checked when each signal became available.</p>
    </article>
    <article>
      <h3>Forecasting U.S. housing starts</h3>
      <p class="meta">ECON 612 · With Yuxiao Wu</p>
      <p>We used monthly FRED data to compare ARIMA, VAR, and VECM forecasts against a random walk. After rolling validation, we evaluated 108 four-month-ahead forecasts and studied how accuracy changed across economic periods.</p>
    </article>
  </div>
</section>
