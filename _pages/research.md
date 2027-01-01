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
    <h2>Double-barrier option pricing</h2>
    <p>For a double knock-out option, touching either barrier ends the contract. When the barriers are close together, a simulation can produce thousands of zero payoffs. How reliable is the estimate that comes out of that sample?</p>
    <p>I compare Brownian-bridge Monte Carlo estimates with a spectral solution and a finite-difference solution of the pricing equation. I track pricing error, variance, and runtime as survival becomes rare.</p>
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
    <p>I’m also interested in estimating volatility roughness from high-frequency option data, and I keep <a href="{{ '/assets/pdf/summer-mathematics-learning-notes.pdf' | relative_url }}#page=139">notes on stochastic volatility</a>.</p>
  </div>
</section>

<section class="aside-row ruled" id="salt-and-chili">
  <h2><a href="{{ '/research/salt-and-chili/' | relative_url }}">Salt and chili</a></h2>
  <div>
    <p>Chili came to China by sea, but the provinces best known for eating it are inland. I ask whether the Qing salt monopoly, which made some inland counties get their salt from very far away, is part of the reason.</p>
  </div>
</section>

<section class="aside-row ruled" id="mackinnon">
  <h2><a href="{{ '/research/mackinnon-replication/' | relative_url }}">Critical values by simulation</a></h2>
  <div>
    <p>The Engle–Granger test has no closed-form null distribution, so its critical values come from MacKinnon’s simulated tables. I simulated 13 million pairs of series. For samples of 20 to 1,000, my values agree with his to within 0.0024.</p>
  </div>
</section>

<section class="aside-row ruled" id="empirical">
  <h2>Empirical projects</h2>
  <div class="entries">
    <article>
      <h3><a href="https://github.com/xuranlyu/earnings-iv-signal">Implied volatility before earnings</a></h3>
      <p>Can changes in implied volatility before an earnings announcement predict subsequent stock returns? I examined 2,868 announcements across 32 stocks from 1996 to 2025. I found no statistically significant predictive relationship in either of the two periods I tested.</p>
    </article>
    <article>
      <h3>Retail attention and momentum</h3>
      <p>In a team for MATH 585, we tested whether Wikipedia and Reddit activity improved forecasts of returns or their absolute values for 38 U.S. stocks. I wrote the validation notebook and report, helped implement the strategy, and checked when each signal became available.</p>
    </article>
    <article>
      <h3>Forecasting U.S. housing starts</h3>
      <p>With Yuxiao Wu, for ECON 612. We used monthly FRED data to compare ARIMA, VAR, and VECM forecasts against a random walk. After rolling validation, we evaluated 108 four-month-ahead forecasts and studied how accuracy changed across economic periods.</p>
    </article>
  </div>
</section>
