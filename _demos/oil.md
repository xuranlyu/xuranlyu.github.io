---
layout: academic
title: What the oil market was afraid of
description: Take 332 real option prices from one day in 2012, differentiate twice, and read off the probabilities that traders were paying for.
lead: On 1 October 2012 a barrel of oil for December delivery cost about $93. Option prices from that day contain a whole probability distribution for the price six weeks later. You only have to differentiate twice, and that is where the trouble starts.
topic: Distributions · Real option prices
demo: oil
order: 0.8
figure: oil
color: clay
math: true
---

<div class="demo-widget" id="oil-demo" data-base="{{ '/assets/profile/data/' | relative_url }}">
  <canvas data-role="raw" height="170" role="img" aria-label="Second differences of the option prices against the strike"></canvas>
  <p class="demo-caption">The formula applied directly. It should be a smooth, positive curve.</p>
  <canvas data-role="density" height="260" role="img" aria-label="The probability density found from the option prices, and the lognormal curve"></canvas>
  <div class="demo-controls" style="margin-top: 1rem">
    <label>Smoothing <input aria-label="Strength of the smoothing" type="range" min="0" max="18" step="1" value="12" data-role="a" /> <span class="v" data-role="a-out">5</span></label>
    <label>Price level <input aria-label="Price level in dollars" type="range" min="50" max="140" step="1" value="65" data-role="level" /> <span class="v" data-role="level-out">$65</span></label>
  </div>
  <div class="demo-readout">
    <div><span class="k">typical miss on the prices</span><span class="v" data-role="miss">–</span></div>
    <div><span class="k">chance of ending <span data-role="side">below</span> the level, from the prices</span><span class="v" data-role="market">–</span></div>
    <div><span class="k">the same from the bell curve</span><span class="v" data-role="plain">–</span></div>
  </div>
  <p class="demo-caption" data-role="status" aria-live="polite">Loading the option prices.</p>
</div>

<div class="explanation" markdown="1">

## The second derivative of a price

A call option with strike $$K$$ pays $$(S-K)^+$$ when it ends, where $$S$$ is the price of oil on that day. If the market prices it as an expected value under some probability with density $$p$$, and we ignore six weeks of almost zero interest, then

$$
C(K)=\int_0^\infty (s-K)^+\,p(s)\,ds .
$$

As a function of $$K$$, the payoff has a corner. Its second derivative in the sense of distributions is a point mass:

$$
\partial_K^2\,(s-K)^+=\delta_s(K)\qquad\Longrightarrow\qquad C''(K)=p(K).
$$

So $$C$$ is convex, and its curvature is the probability. Breeden and Litzenberger pointed this out in 1978. You can also say it with a trade. Buy one call at $$K-h$$, sell two at $$K$$, buy one at $$K+h$$. That pays only if the price ends near $$K$$, so what it costs, divided by $$h^2$$, is the density there.

## Then you try it

The top picture is the formula applied to the real prices, which are quoted at every half dollar or so. Of 205 values, 34 are negative. The prices are not wrong. They are rounded to a cent, and dividing twice by a small step turns half a cent into a large error. Differentiation is not a bounded operator, so tiny changes in $$C$$ can make any change in $$C''$$.

## What to do about it

Turn the problem around. Among all densities that are positive, have total mass 1 and give the right average price, look for the one that balances two wishes:

$$
\min_{p\ge 0}\ \sum_j\Big(C_j-\int (s-K_j)^+p(s)\,ds\Big)^2+\alpha\int \lvert p''\rvert^2 .
$$

The slider sets $$\alpha$$, in powers of ten. On the left the curve believes every last cent and breaks into spikes. On the right it is too stiff and misses the prices. There is a natural place to stop. Rounding to a cent gives a typical error of $$1/\sqrt{12}=0.29$$ cents, so a curve that comes closer than that is fitting the rounding. The slider starts a little to the right of that point. Do not read anything into small ripples that remain.

## What the market was paying for

The dashed line is the bell curve of Black’s model, with the volatility of the options nearest to the current price. The two agree in the middle and part in the tails. For a fall below $65 the option prices put in a chance of about 0.6%, and the bell curve gives 0.04%, some fourteen times less. That holds up. Wherever you put the smoothing slider, the answer stays between 0.5% and 0.7%, even when the curve itself is nonsense, because a tail probability is an integral and integration forgives what differentiation does not.

These are not forecasts. They are probabilities that make the prices right, and they include what people pay to be safe. Insurance against a fire costs more than the chance of a fire.

## Sources

The prices are settlement prices of options on West Texas crude oil futures, from the data that come with the R package [RND](https://cran.r-project.org/package=RND). These options can be exercised early, and I treat them as if they could not. With interest near zero and six weeks to go the difference is small. The analysis and the page were made with Claude. Nothing here is advice about trading.

</div>
