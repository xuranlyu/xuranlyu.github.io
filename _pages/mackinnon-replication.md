---
layout: academic
title: Reproducing MacKinnon's critical values
permalink: /research/mackinnon-replication/
description: A replication note. The critical values of the Engle–Granger cointegration test for a pair of series, re-derived by simulation and compared with MacKinnon (2010).
math: true
---

<style>
  .article-figure { margin-top: 1.6rem; }
  .article-figure + p { margin-top: 1.4rem; }
  .article-figure img { border: 1px solid var(--line); border-radius: 6px; background: #fff; }
  .downloads { margin-top: 1rem; padding-left: 1.1rem; }
  .downloads li + li { margin-top: 0.35rem; }
  .result-table { margin: 1.2rem 0 1.4rem; border-collapse: collapse; font-size: 0.95rem; font-variant-numeric: tabular-nums; }
  .result-table th, .result-table td { padding: 0.25rem 1rem 0.25rem 0; text-align: right; border-bottom: 1px solid var(--line); }
  .result-table th:first-child, .result-table td:first-child { text-align: left; }
  .result-table .se { color: var(--muted); font-size: 0.85em; }
  .ref-list { padding-left: 1.1rem; font-size: 0.92rem; line-height: 1.5; }
  .ref-list li + li { margin-top: 0.45rem; }
  .downloads + p { margin-top: 1.2rem; }
  mjx-container[display="true"] { overflow-x: auto; overflow-y: hidden; }
</style>

<header class="page-head">
  <p class="eyebrow">Replication note · December 2026</p>
  <h1>Reproducing MacKinnon's critical values for the Engle–Granger test</h1>
  <p>The Engle–Granger test asks whether two price series move together in the long run. Its null distribution has no closed form, so everyone reads its critical values off MacKinnon's (2010) simulated tables; statsmodels' <code>coint</code> does too. Before using my own simulation code to study the test anywhere else, I checked that it reproduces his numbers for a pair of series. It does, to within 0.0024 for every sample size from 20 to 1,000.</p>
  <p class="actions">
    <a class="primary" href="{{ '/assets/mackinnon/notebook.html' | relative_url }}">Read the notebook <span>↗</span></a>
    <a class="text-link" href="#result">The result <span>↓</span></a>
    <a class="text-link" href="#references">References <span>↓</span></a>
  </p>
</header>

<section class="aside-row ruled" id="statistic">
  <h2>The statistic</h2>
  <div>
    <p>Regress \(y_t\) on a constant and \(x_t\) by OLS and keep the residuals \(\hat u_t\). Then regress their change on their lagged level, with no constant and no lags,</p>
    <p>\[ \Delta \hat u_t = \gamma\, \hat u_{t-1} + e_t, \qquad t = 2, \dots, n, \]</p>
    <p>and take the usual \(t\)-ratio \(\tau = \hat\gamma / \operatorname{se}(\hat\gamma)\). Under the null of no cointegration, two independent random walks, \(\tau\) has neither a \(t\) nor a normal distribution, even as the sample grows: Phillips and Ouliaris (1990) show that it converges to a functional of Brownian motion with no closed form. Its finite-sample distribution also depends on \(T = n - 1\), the step-2 sample size.</p>
  </div>
</section>

<section class="aside-row ruled" id="surface">
  <h2>MacKinnon's response surface</h2>
  <div>
    <p>MacKinnon simulates the null many times at many sample sizes. Each experiment \(k\), run at size \(T_k\), gives one estimate \(C_k(p)\) of the \(p\)-quantile of \(\tau\), and he fits</p>
    <p>\[ C_k(p) = \beta_\infty + \beta_1 T_k^{-1} + \beta_2 T_k^{-2} + \beta_3 T_k^{-3} + e_k \]</p>
    <p>across all experiments. \(\beta_\infty\) is the asymptotic critical value; the other terms correct for finite samples. For a pair with a constant his Table 2 reports \(\beta_\infty\), \(\beta_1\) and \(\beta_2\) at the 1, 5 and 10% levels, from 3 billion simulated data sets: 30 sample sizes from 20 to 1,400, with 500 experiments of 200,000 at each.</p>
    <p>My design is about 230 times smaller: 13 sample sizes from 20 to 1,000, with 50 experiments of 20,000 at each, 13 million data sets in all. I fit the surface by weighted least squares, with weights from the spread of the 50 experiments at each \(T\), a simple version of his feasible GLS. Running it takes a few minutes on one laptop core.</p>
  </div>
</section>

<section class="aside-row ruled" id="result">
  <h2>The result</h2>
  <div>
    <p>The asymptotic critical values agree to the third decimal at all three levels, and for sample sizes from 20 to 1,000 the fitted curves never differ by more than 0.0024:</p>
    <table class="result-table">
      <thead><tr><th>Level</th><th>\(\beta_\infty\), mine <span class="se">(s.e.)</span></th><th>MacKinnon</th><th>Largest curve gap</th></tr></thead>
      <tbody>
        <tr><td>1%</td><td>−3.8947 <span class="se">(0.0017)</span></td><td>−3.89644</td><td>0.0017</td></tr>
        <tr><td>5%</td><td>−3.3348 <span class="se">(0.0009)</span></td><td>−3.33613</td><td>0.0024</td></tr>
        <tr><td>10%</td><td>−3.0433 <span class="se">(0.0007)</span></td><td>−3.04445</td><td>0.0021</td></tr>
      </tbody>
    </table>
    <p>All three of my estimates lie slightly above his, by 1 to 1.6 of their standard errors. A common sign could be chance, or a small effect of the simpler design (fewer sample sizes, none above 1,000, and plain weighted least squares); more replications would settle it.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/mackinnon/img/response_surface.png' | relative_url }}" alt="Two panels. Left: the 5% quantile of the Engle–Granger statistic from each of 50 experiments at 13 sample sizes, plotted against 1/T, with my fitted curve and MacKinnon's dashed curve lying on top of each other. Right: my fitted curve minus MacKinnon's at the 1, 5 and 10% levels for T from 20 to 1,000; no difference is larger than 0.0024 in size.">
      <figcaption>Left: each grey point is one experiment's 5% quantile (20,000 simulated pairs). Right: my fitted critical value minus MacKinnon's, at the three levels.</figcaption>
    </figure>
  </div>
</section>

<section class="aside-row ruled" id="not-reproduced">
  <h2>What should not reproduce</h2>
  <div>
    <p>\(\beta_1\) and \(\beta_2\) do not match one by one, and should not be expected to. They are estimated from a short stretch of \(1/T\), from 0.001 to 0.05, where \(T^{-1}\) and \(T^{-2}\) are nearly collinear: a smaller \(\beta_1\) with a larger \(\beta_2\) draws almost the same curve. My estimates of the two have a correlation of −0.95 to −0.96, depending on the level. The right test is the curves, which agree.</p>
  </div>
</section>

<section class="aside-row ruled" id="precision">
  <h2>How close is close?</h2>
  <div>
    <p>A Monte Carlo critical value is a sample quantile. If the statistic's density at the quantile \(q_p\) is \(f(q_p)\), the sample quantile of \(R\) draws has standard error close to</p>
    <p>\[ \frac{1}{f(q_p)} \sqrt{\frac{p(1-p)}{R}} \]</p>
    <p>(van der Vaart 1998, Corollary 21.5). At \(T = 300\) the spread of my 50 experiments matches this: 0.0207 against 0.0221 at 1%, 0.0109 against 0.0127 at 5%, and 0.0090 against 0.0093 at 10%. One more correct decimal costs 100 times as many replications, which is why MacKinnon's design is so large.</p>
  </div>
</section>

<section class="aside-row ruled" id="files">
  <h2>Code and data</h2>
  <div>
    <p>The notebook is self-contained: the statistic, the simulation, the fit and the figure, with a fixed seed, so it reproduces every number on this page.</p>
    <ul class="downloads">
      <li><a class="text-link" href="{{ '/assets/mackinnon/notebook.html' | relative_url }}">Notebook (HTML)</a> · <a class="text-link" href="https://github.com/xuranlyu/xuranlyu.github.io/blob/main/assets/mackinnon/mackinnon_replication.ipynb">Notebook (.ipynb, on GitHub)</a></li>
      <li><a class="text-link" href="{{ '/assets/mackinnon/data/experiment_quantiles.csv' | relative_url }}" download>The 650 experiment quantiles (CSV)</a> · <a class="text-link" href="{{ '/assets/mackinnon/data/response_surface.json' | relative_url }}" download>Fitted coefficients (JSON)</a></li>
    </ul>
    <p>David Ye suggested this exercise. Written with AI assistance (Claude). Comments are welcome.</p>
  </div>
</section>

<section class="aside-row ruled" id="references">
  <h2>References</h2>
  <div>
    <ul class="ref-list">
      <li>Davidson, R. and J. G. MacKinnon (2004). <em>Econometric Theory and Methods</em>. Oxford University Press. Chapter 14.</li>
      <li>Engle, R. F. and C. W. J. Granger (1987). Co-integration and error correction: Representation, estimation, and testing. <em>Econometrica</em> 55(2), 251–276. <a class="text-link" href="https://doi.org/10.2307/1913236">DOI</a></li>
      <li>MacKinnon, J. G. (2010). Critical values for cointegration tests. Queen's Economics Department Working Paper 1227 (first issued 1990; reissued 2010 with a new appendix, the source of Table 2). <a class="text-link" href="https://doi.org/10.22004/ag.econ.273723">DOI</a> · <a class="text-link" href="https://www.econ.queensu.ca/research/working-papers/1227">working paper page</a></li>
      <li>Phillips, P. C. B. and S. Ouliaris (1990). Asymptotic properties of residual based tests for cointegration. <em>Econometrica</em> 58(1), 165–193. <a class="text-link" href="https://doi.org/10.2307/2938339">DOI</a></li>
      <li>van der Vaart, A. W. (1998). <em>Asymptotic Statistics</em>. Cambridge University Press. <a class="text-link" href="https://doi.org/10.1017/CBO9780511802256">DOI</a></li>
    </ul>
  </div>
</section>
