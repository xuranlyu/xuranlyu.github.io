---
layout: academic
title: "Time Series: an analysis-first course"
permalink: /notes/time-series/
description: A 146-page course on time series by Xuran Lyu, for readers who know measure theory and Hilbert spaces but not yet statistics.
math: true
chapters:
  - [6, Statistical prerequisites, "What an estimator is, why you divide by a standard error, and where the unit-root test leaves this road."]
  - [18, Random variables as vectors, "Stationary processes as sequences of vectors whose inner products depend only on the lag."]
  - [31, Linear filters and ARMA processes, "When an equation for a series has a stationary solution, and when the solution uses only the past."]
  - [42, Spectral analysis, "Herglotz’s theorem. Autocovariances are the Fourier coefficients of a positive measure."]
  - [54, Prediction in Hilbert space, "Forecasting is orthogonal projection. Durbin–Levinson, the innovations algorithm and Wold’s decomposition."]
  - [
      66,
      Estimation and asymptotics,
      "What one path can teach you. The ergodic theorem, a central limit theorem for dependent data, and the periodogram.",
    ]
  - [77, Unit roots, "Donsker’s theorem, the Dickey–Fuller law, and regressions that find something in two unrelated walks."]
  - [89, Cointegration, "Two wandering series that stay together. Engle–Granger and Johansen, and what separates them."]
  - [103, State space and the Kalman filter, "The filter, derived from the projection theorem alone."]
  - [117, ARCH and GARCH, "White noise that is not independent, and a series that is stationary with infinite variance."]
  - [127, Several series at once, "Vector autoregressions, Granger causality, and common trends."]
  - [139, Appendices, "The facts from probability, Fourier analysis and complex analysis that the proofs use."]
---

{% assign book = '/assets/pdf/time-series-analysis-first.pdf' | relative_url %}

<style>
  .essay { max-width: 46rem; padding-bottom: var(--section); }
  .essay h2 { font-size: clamp(1.45rem, 2.2vw, 1.7rem); margin-top: 2.6rem; }
  .essay h2 + p { margin-top: 0.9rem; }
  .essay .chapters { list-style: none; padding: 0; margin: 1.2rem 0 0; }
  .essay .chapters li { display: grid; grid-template-columns: 2.2rem 1fr; gap: 0.2rem 0.8rem; padding-block: 0.9rem; border-top: 1px solid var(--line); }
  .essay .chapters .n { color: var(--muted); font-variant-numeric: tabular-nums; }
  .essay .chapters p { margin: 0.2rem 0 0; }
  .page-head .actions { margin-top: 1.4rem; }
</style>

<header class="page-head">
  <h1>Time Series: an analysis-first course</h1>
  <p>For readers who know measure theory, Hilbert spaces and Fourier analysis, but not yet probability and statistics.</p>
  <p class="actions"><a class="primary" href="{{ book }}">Open the PDF <span>↗</span></a> <a class="text-link" href="{{ book }}" download>Download <span>↓</span></a></p>
  <p class="meta">December 2026 · 146 pages</p>
</header>

<article class="essay ruled" markdown="1">

## One idea

Most books on time series start with data and recipes. I came from analysis, and I wanted to start from something that I already knew. A random variable $$X$$ with mean zero and finite variance is a vector in $$L^2(\Omega,\mathcal F,\mathbb P)$$. Covariance is the inner product,

$$
\operatorname{Cov}(X,Y)=\langle X,Y\rangle=\mathbb E[XY].
$$

A series is stationary if the inner product of $$X_{t+h}$$ and $$X_t$$ depends only on $$h$$. To forecast tomorrow from the past is to project a vector onto a closed subspace. After that, a good part of the subject is Hilbert space theory that you have seen before.

{% include fig.liquid name="ts-paths" alt="Four short series: white noise, an autoregression, a random walk and a random wave" caption="Three of these are stationary. The brown one is not, and with one path in front of you that is not easy to see. The random wave never forgets anything. Two of its values determine all the others." %}

## Two ways to see the same series

{% include fig.liquid name="ts-spectrum" alt="Correlations of an autoregression as bars, and its spectral density with one peak" caption="One autoregression, seen in time and in frequency. The correlations swing with a period of twelve days, and the spectrum has its peak at almost the same place." %}

Herglotz’s theorem says that the two pictures always hold the same information. A sequence is the autocovariance of a stationary series if and only if it is the sequence of Fourier coefficients of a positive measure. The book proves it with the Fejér kernel.

{% include fig.liquid name="ts-predict" alt="Forecast error against the number of known values for three series" caption="How well the past predicts the next value. The error of the first two settles at the size of the noise. The third series is built from waves in one band of frequencies only. Its correlations fade, and still the past determines the future." %}

## When it is not stationary

{% include fig.liquid name="ts-df" alt="Histogram of a t-statistic for random walks next to the normal curve" caption="The usual t-statistic, computed on 40,000 random walks. It does not follow the normal law. If you use the normal table anyway, you reject a true random walk 9% of the time instead of 5%." %}

The second half is about what goes wrong when a series wanders. There the geometry runs out and probability takes over, first with Donsker’s theorem and then with functionals of Brownian motion.

{% include fig.liquid name="ts-kalman" alt="A wandering level, noisy measurements, and the estimate of the Kalman filter with its band" caption="The Kalman filter. Brown is a level that nobody sees, the dots are noisy measurements, and blue is the best linear guess from the dots so far. The book gets it from the projection theorem, one new measurement at a time." %}

{% include fig.liquid name="ts-garch" alt="Regions in the plane of the two GARCH parameters" caption="The GARCH(1,1) model with normal shocks. In the outer region the series settles down and still has infinite variance." %}

## Chapters

{::nomarkdown}

<ol class="chapters">
  {% for c in page.chapters %}
    <li><span class="n">{% if forloop.last %}A, B{% else %}{{ forloop.index0 }}{% endif %}</span><div><a href="{{ book }}#page={{ c[0] }}">{{ c[1] }}</a><p>{{ c[2] }}</p></div></li>
  {% endfor %}
</ol>
{:/}

Every definition is stated in full, and every step of a proof has its reason next to it. Where I state a result without a proof, the text says so and points to a book. Each chapter ends with counterexamples and exercises. The first half follows Brockwell and Davis, _Time Series: Theory and Methods_, and the chapters on unit roots and cointegration follow Hamilton, _Time Series Analysis_.

These are study notes, written with AI assistance (Claude) while I was learning the subject. I have not yet compared every theorem number that I cite with the printed books. If you find a mistake, please [write to me](mailto:xl533@duke.edu).

</article>
