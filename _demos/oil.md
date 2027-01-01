---
layout: academic
title: What the oil market was afraid of
description: Real option prices from one day in 2012 show what oil traders were afraid of. Differentiate twice and read off the odds.
short: "Real option prices from one day in 2012. Differentiate twice and read off the odds."
lead: Somebody paid three cents a barrel in case oil lost a third of its price. Was that silly?
topic: Distributions · Real option prices
demo: oil
order: 0.8
figure: oil
color: clay
math: true
story: true
---

<section class="story" data-for="oil-demo" aria-label="The story">
  <ol>
    <li data-do="set a 12;set level 65">
      <h2>Three cents of fear</h2>
      <p>It is 1 October 2012, and oil costs $93 a barrel. For three cents a barrel you can buy the right to sell it at $65 in the middle of November. That is only worth something if oil loses almost a third of its price in six weeks. Who would buy that, and what do they think is going to happen?</p>
    </li>
    <li data-do="set a 12;set level 65">
      <h2>What the textbook says</h2>
      <p>The standard formula for these options is from 1976 and rests on a bell curve, the dashed line. It gives the fall a chance of 0.04%, one in 2,500. By that count, three cents is far too much to pay.</p>
    </li>
    <li data-do="slide a 0;set level 65">
      <h2>Ask the prices</h2>
      <p>Nobody has to guess, because the prices say it. In 1978 Breeden and Litzenberger noticed that the second derivative of the option price is the probability that the market is paying for. So differentiate twice. The result is a mess. The prices are rounded to a cent, and that is enough to ruin it.</p>
    </li>
    <li data-do="slide a 12;set level 65">
      <h2>One in 170</h2>
      <p>Do it more carefully, and a curve appears. It agrees with the textbook in the middle. On the far left it is fatter. The market gives the fall about 0.6%, fourteen times as much as the bell curve does. Three cents was not a mistake. It was the price of sleeping well.</p>
    </li>
    <li data-do="set a 12;set level 85">
      <h2>Nothing happens</h2>
      <p>In the middle of November oil stands at about $85. The three cents are gone. That is how insurance looks in most years.</p>
    </li>
    <li data-do="set a 12;slide level 50">
      <h2>20 April 2020</h2>
      <p>Less than eight years later there is a pandemic, and nobody has room left to store oil. The price falls below $65, then below $20, and then below zero. That day it settles at −$37.63. The bell curve on this page gives that a chance of exactly nothing, since it cannot go below zero. Two days later the exchange changed its formula to one that can.</p>
    </li>
  </ol>
</section>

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

{% include fig.liquid name="oi-trade" alt="Payoff of one call and of the trade of three" caption="The trade in pictures, with K = 100 and h = 10. The slope of the call jumps once. The three calls together make a small tent, and as h shrinks the tent divided by its area becomes a point mass." %}

## Then you try it

The top picture is the formula applied to the real prices, which are quoted at every half dollar or so. Of 205 values, 34 are negative. The prices are not wrong. They are rounded to a cent, and dividing twice by a small step turns half a cent into a large error. Differentiation is not a bounded operator, so tiny changes in $$C$$ can make any change in $$C''$$.

{% include fig.liquid name="oi-round" alt="Second differences from the market and from rounded theoretical prices" caption="<span class='w'>Left</span><span class='n'>Above</span>, the formula on the real prices, with negative probabilities in brown. <span class='w'>Right</span><span class='n'>Below</span>, I took prices from a perfect bell curve, rounded them to a cent and did the same. The mess is the same, so most of it is the rounding." %}

## What to do about it

Turn the problem around. Among all densities that are positive, have total mass 1 and give the right average price, look for the one that balances two wishes:

$$
\min_{p\ge 0}\ \sum_j\Big(C_j-\int (s-K_j)^+p(s)\,ds\Big)^2+\alpha\int \lvert p''\rvert^2 .
$$

The slider sets $$\alpha$$, in powers of ten. On the left the curve believes every last cent and breaks into spikes. On the right it is too stiff and misses the prices. There is a natural place to stop. Rounding to a cent gives a typical error of $$1/\sqrt{12}=0.29$$ cents, so a curve that comes closer than that is fitting the rounding. The slider starts a little to the right of that point. Do not read anything into small ripples that remain.

{% include fig.liquid name="oi-stop" alt="The miss for each amount of smoothing, and three of the curves" caption="How far the curve misses the prices for each setting of the slider, and three of the curves that come out." %}

## What the market was paying for

The dashed line is the bell curve of Black’s model, with the volatility of the options nearest to the current price. The two agree in the middle and part in the tails. For a fall below $65 the option prices put in a chance of about 0.6%, and the bell curve gives 0.04%, some fourteen times less. That holds up. Wherever you put the smoothing slider, the answer stays between 0.5% and 0.7%, even when the curve itself is nonsense, because a tail probability is an integral and integration forgives what differentiation does not.

These are not forecasts. They are probabilities that make the prices right, and they include what people pay to be safe. Insurance against a fire costs more than the chance of a fire.

{% include fig.liquid name="oi-tail" alt="Both curves on a logarithmic scale" caption="The two curves again, on a logarithmic scale, where the tails are easy to see. On the far left the options pay for something that the bell curve calls impossible." %}

## Sources

The prices are settlement prices of options on West Texas crude oil futures, from the data that come with the R package [RND](https://cran.r-project.org/package=RND). These options can be exercised early, and I treat them as if they could not. With interest near zero and six weeks to go the difference is small. The price in November 2012 is from the [_Oil & Gas Journal_](https://www.ogj.com/general-interest/economics-markets/article/17273422/market-watch-crude-markets-torn-between-middle-east-conflict-weak-demand), the one of April 2020 from the [regulator’s report](https://cftc.gov/media/5296/InterimStaffReportNYMEX_WTICrudeOil/download), and the change of formula from [Risk.net](https://www.risk.net/commodities/7546071/bachelier-a-strange-new-world-for-oil-options). Nothing here is advice about trading.

</div>
