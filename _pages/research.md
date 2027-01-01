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
</header>

<section class="ruled">
  <div class="entries">
    <article id="double-barrier">
      <h3>Double-barrier option pricing</h3>
      <p>For a double knock-out option, touching either barrier ends the contract. When the barriers are close together, a simulation can produce thousands of zero payoffs. I compare Brownian-bridge Monte Carlo with a spectral and a finite-difference solution, and track error, variance and runtime as survival becomes rare.</p>
    </article>
    <article id="rough-volatility">
      <h3>Rough volatility</h3>
      <p>In the rough Heston model, Fourier pricing depends on a fractional Riccati equation. I’m interested in how the numerical error in that equation carries through to the option price, especially at short maturities. I keep <a href="{{ '/assets/pdf/summer-mathematics-learning-notes.pdf' | relative_url }}#page=139">notes on stochastic volatility</a>.</p>
    </article>
    <article id="salt-and-chili">
      <h3><a href="{{ '/research/salt-and-chili/' | relative_url }}">Salt and chili</a></h3>
      <p>Chili came to China by sea, but the provinces best known for eating it are inland. I ask whether the Qing salt monopoly, which made some inland counties get their salt from very far away, is part of the reason.</p>
    </article>
    <article id="mackinnon">
      <h3><a href="{{ '/research/mackinnon-replication/' | relative_url }}">Critical values by simulation</a></h3>
      <p>The Engle–Granger test has no closed-form null distribution, so its critical values come from MacKinnon’s simulated tables. I simulated 13 million pairs of series. For samples of 20 to 1,000, my values agree with his to within 0.0024.</p>
    </article>
    <article id="empirical">
      <h3><a href="https://github.com/xuranlyu/earnings-iv-signal">Implied volatility before earnings</a></h3>
      <p>Can changes in implied volatility before an earnings announcement predict stock returns? I examined 2,868 announcements across 32 stocks from 1996 to 2025 and found no statistically significant relationship in either of the two periods I tested.</p>
    </article>
    <article id="retail-attention">
      <h3>Retail attention and momentum</h3>
      <p>In a team for MATH 585, we tested whether Wikipedia and Reddit activity improved forecasts of returns or their absolute values for 38 U.S. stocks. I wrote the validation notebook and report, and helped implement the strategy.</p>
    </article>
    <article id="housing-starts">
      <h3>Forecasting U.S. housing starts</h3>
      <p>With Yuxiao Wu, for ECON 612. We compared ARIMA, VAR and VECM forecasts on monthly FRED data against a random walk, and evaluated 108 four-month-ahead forecasts.</p>
    </article>
  </div>
</section>
