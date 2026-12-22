---
layout: academic
title: Waves that are not there
permalink: /thoughts/fourier-trading/
description: What Fourier analysis can and cannot do for a trader, tried on a century of stock prices, on Bitcoin and on oil options.
math: true
---

<style>
  .essay { max-width: 46rem; padding-bottom: var(--section); }
  .essay h2 { font-size: clamp(1.45rem, 2.2vw, 1.7rem); margin-top: 2.6rem; }
  .essay h2 + p { margin-top: 0.9rem; }
  .essay mjx-container[display="true"] { overflow-x: auto; overflow-y: hidden; max-width: 100%; padding-block: 0.2rem; }
  .ft-lab { margin-block: 1.8rem 2rem; padding-block: 1.2rem; border-block: 1px solid var(--line); }
  .ft-lab svg { display: block; width: 100%; overflow: visible; }
  .ft-lab svg text { fill: var(--muted); font-size: 12px; }
  .ft-lab path { fill: none; }
  .ft-lab .grid { stroke: var(--line); stroke-width: 1; }
  .ft-lab .hold { stroke: var(--muted); stroke-width: 1.4; }
  .ft-lab .rule { stroke: var(--clay); stroke-width: 2.2; }
  .ft-lab label { display: flex; flex-wrap: wrap; gap: 0.2rem 0.9rem; align-items: center; }
  .ft-lab input { flex: 1 1 12rem; min-width: 0; accent-color: var(--accent); cursor: pointer; }
  .ft-lab output { min-width: 5rem; font-variant-numeric: tabular-nums; }
  .ft-lab .who { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; margin-block: 0.8rem 1rem; }
  .ft-lab button { padding: 0.35rem 0.85rem; border: 1px solid var(--line); border-radius: 0.4rem; background: transparent; color: var(--text); cursor: pointer; }
  .ft-lab button[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); }
  .ft-lab .said { margin: 0.9rem 0 0; font-variant-numeric: tabular-nums; }
  .ft-lab .mine { color: var(--clay); font-weight: 600; }
</style>

<header class="page-head">
  <h1>Waves that are not there</h1>
  <p>What Fourier analysis can and cannot do for a trader. Everything here uses real prices.</p>
</header>

<article class="essay ruled" markdown="1">

Here is a trading rule. Take the American stock market, day by day, for a hundred years. The price is jumpy, so smooth it. Write it as a sum of waves, throw away every wave shorter than forty days, and add up what is left. If the smooth curve went up yesterday, own the market today. If it went down, hold Treasury bills.

One dollar in 1933 becomes 515 billion dollars.

{::nomarkdown}

<div class="ft-lab" id="ft-lab" data-src="{{ '/assets/profile/data/fourier-trading.json' | relative_url }}">
  <label>Throw away waves shorter than <input type="range" min="0" max="11" value="4" step="1"> <output>40 days</output></label>
  <div class="who"><span>The curve is drawn with</span> <button type="button" value="all" aria-pressed="true">all hundred years</button> <button type="button" value="past" aria-pressed="false">only the past</button></div>
  <svg role="img" aria-label="Growth of one dollar"></svg>
  <p class="said">With the rule, $1 becomes <span class="mine">$515 billion</span>, with a Sharpe ratio of <span class="sharpe">2.45</span>. If you just hold the market it becomes <span class="held">$20,240</span>, with a Sharpe ratio of <span class="held-sharpe">0.53</span>.</p>
</div>
{:/}

The Sharpe ratio is the average return above Treasury bills divided by its standard deviation, per year. A fund that keeps it above 2 for long is famous. This rule does it for a century, and it never uses today’s price to decide about today. It is still worth nothing. Press “only the past”.

## Where the money came from

To throw away all waves shorter than $$L$$ days is the same as to replace each price $$x_t$$ by a weighted average of its neighbours,

$$
y_t=\sum_{j=-\infty}^{\infty}h_j\,x_{t-j},\qquad h_0=\frac2L,\quad h_j=\frac{\sin(2\pi j/L)}{\pi j}\quad(j\neq0).
$$

{% include fig.liquid name="ft-kernel" alt="Weights of the average, half of them on days in the future" caption="The weights for 40 days. Half of them belong to days that have not happened yet." %}

So “the curve went up yesterday” already contains next week’s prices. To wait one day before you trade does not help, because the curve itself has seen the future. The spring of 2020 shows how this feels.

{% include fig.liquid name="ft-late" alt="The market in spring 2020 with the smooth curve as drawn afterwards and as known on each day" caption="Grey is the market. The blue curve was drawn with the whole history, and it turns up on 27 March, four trading days after the low. Brown is what the same recipe said on each day with the prices known by then. It turned on 14 April." %}

With only the past, the rule ends between $577 and $6,057, depending on where you cut. Every one of these is less than you get for doing nothing, and I have not even charged for the trades.

## Smooth or on time

Could a better filter save the rule? A filter is $$y_t=\sum_jh_jx_{t-j}$$ with $$\sum_j\lvert h_j\rvert^2<\infty$$. What it does to a wave of frequency $$\omega$$ is in one function,

$$
H(\omega)=\sum_jh_je^{-ij\omega}.
$$

Its size $$\lvert H(\omega)\rvert$$ is the share of the wave that gets through, and its angle is the delay. The filter is _causal_ if $$h_j=0$$ for $$j<0$$, which means that it uses only the past. Now there is a theorem, due to Szegő, and to Paley and Wiener for continuous time. If a causal filter is not zero, then

$$
\int_{-\pi}^{\pi}\log\lvert H(\omega)\rvert\,d\omega>-\infty .
$$

If $$H$$ were zero on a whole band of frequencies, the integral would be $$-\infty$$. So no filter that uses only the past can throw away all the fast waves. And a filter with no delay at any frequency has a real $$H$$, which forces $$h_{-j}=h_j$$. If it is also causal, only $$h_0$$ is left, and that does not smooth anything.

{% include fig.liquid name="ft-gain" alt="Three moving averages, how much of each wave they let through and how they answer to a sudden step" caption="The usual compromise, the average of the last 5, 20 or 60 days. <span class='w'>Left</span><span class='n'>Above</span>, how much of each wave it lets through. <span class='w'>Right</span><span class='n'>Below</span>, how late it is. The delay is 2, 9.5 and 29.5 days." %}

You can have an indicator that is smoother or one that is earlier. An indicator that is smooth and has no delay is not hard to find. It does not exist.

## Waves that are not there

Even without the future, the eye finds waves in prices. Here I took the logarithm of the market, subtracted a straight line and kept only the five strongest waves.

{% include fig.liquid name="ft-waves" alt="A century of the market with its five strongest waves, and the same for shuffled returns" caption="Above, the market since 1926 and the sum of its five strongest waves. They explain 77% of the variation. Below, I put the same daily returns in a random order and did the same. There they explain 86%." %}

The lower picture has no cycles in it, because I shuffled the days myself. In a thousand shuffles the five waves typically explain 84%, and three shuffles out of four beat the real market. Eugen Slutsky [saw this in 1927](https://www.minneapolisfed.org/article/2009/the-meaning-of-slutsky). He took random numbers from a lottery, added neighbours together, and got something that looked like the business cycle. If you add up noise, the strength of a wave grows like the square of its length, so the longest waves always win.

It is better to look at the returns themselves. A cycle in them would be a peak.

{% include fig.liquid name="ft-flat" alt="The strength of all waves in the daily returns, with the largest one marked" caption="All 13,179 waves in a century of daily returns. The strongest one has a period of 9.8 days. In shuffled returns the strongest wave lies in the blue band nine times out of ten. <span class='w'>Right</span><span class='n'>Below</span>, how many waves are stronger than a given level, against the law for pure noise." %}

A wave of 9.8 days looks like a discovery until you ask how strong the best of 13,179 useless waves would be. Shuffled returns beat it 53% of the time. I say more about this kind of test in [Is it noise?]({{ '/thoughts/is-it-noise/' | relative_url }})

## How much there is to know

There is a formula for how much the waves can tell you. Let a stationary series have spectral density $$f$$, which says how its variance is spread over the frequencies. If you predict tomorrow by any weighted sum of the whole past, the smallest possible mean squared error is

$$
\sigma^2=2\pi\exp\Bigl(\frac1{2\pi}\int_{-\pi}^{\pi}\log f(\omega)\,d\omega\Bigr).
$$

Szegő had the analysis in 1920 and Kolmogorov the prediction in 1941. It says that you should compare two averages of the spectrum. The variance is the ordinary average, and the error is the geometric one. If the spectrum is flat they are equal and nothing can be predicted.

{% include fig.liquid name="ft-know" alt="The smoothed spectrum of returns, nearly flat, and of the size of returns, steep near zero" caption="The spectrum of the daily return is almost flat. The spectrum of its size, up or down, is steep near zero, because wild days come in long stretches." %}

For the returns the formula gives 1.0% of the variance. When I tried to use it on days that the forecast had not seen, nothing was left. Before 1975 it was a little better, 2.6%, and 1.9% on new days. For the size of the returns it gives 25%, and 24% on new days. So the past says a lot about how wild tomorrow will be, and next to nothing about the direction. Chapter 4 of [my time series notes]({{ '/notes/time-series/' | relative_url }}) checks the formula on simple models. It also has a process whose memory fades and that can still be predicted perfectly.

## Waves that are there

Some waves in a market are real, because people sleep. This is Bitcoin, hour by hour, since 2020.

{% include fig.liquid name="ft-clock" alt="The spectrum of Bitcoin trading volume with sharp peaks, and the volume by hour of the day" caption="<span class='w'>Left</span><span class='n'>Above</span>, the volume has sharp peaks at one wave a day and at two, three and four, and a group at the far left that belongs to the week. The returns of the same hours have none. <span class='w'>Right</span><span class='n'>Below</span>, the average day, and the sum of its first four waves. The hump is the morning in New York." %}

These peaks do not make a trading signal, but they are useful. If you have to sell a lot, you want to sell when others are trading. I fitted the four waves on 2020 to 2024 and used them to plan the 699 days after that. An even plan puts 23.4% of the order into the wrong hours, and the four waves 20.9%. To copy yesterday is worse than both, with 28.5%. It is a small gain, and it is there every day.

## Where it is daily work

The best use of Fourier analysis in finance has nothing to do with cycles. The price of a call is an average, $$C=\mathbb E\,(S-K)^+$$, over the price $$S$$ at the end. In many good models nobody can write down the probabilities of $$S$$, but their Fourier transform is one line. It is called the characteristic function,

$$
\varphi(u)=\mathbb E\,e^{iu\log(S/F)},
$$

where $$F$$ is the price today for delivery at the end. In the variance gamma model, for example, the price moves like a Brownian motion with drift $$\theta$$ and volatility $$\sigma$$, but its clock runs unevenly. In time $$t$$ the clock moves by a gamma variable with mean $$t$$ and variance $$\nu t$$. Then

$$
\varphi(u)=e^{iuwt}\Bigl(1-iu\theta\nu+\tfrac12\sigma^2\nu u^2\Bigr)^{-t/\nu},\qquad w=\frac1\nu\log\bigl(1-\theta\nu-\tfrac12\sigma^2\nu\bigr).
$$

One thing is in the way. The payoff of a call grows forever, so it has no Fourier transform. But $$(S-K)^+=S-\min(S,K)$$, and the second part does have one if you move $$u$$ half a step off the real line. Parseval’s identity then gives [a formula of Alan Lewis](https://ideas.repec.org/p/vsv/svpubs/explevy.html),

$$
C(K)=F-\frac{\sqrt{FK}}{\pi}\int_0^\infty\operatorname{Re}\Bigl[e^{iuk}\,\varphi\bigl(u-\tfrac i2\bigr)\Bigr]\frac{du}{u^2+\frac14},\qquad k=\log\frac FK .
$$

I ignored interest here, which is small over six weeks. The other well-known way, by [Carr and Madan](https://www.ma.imperial.ac.uk/~ajacquie/IC_Num_Methods/IC_Num_Methods_Docs/Literature/CarrMadan.pdf), multiplies the price by a damping factor. It is the same step off the real line.

{% include fig.liquid name="ft-phi" alt="The characteristic function as a curve, and the pricing error against the number of its values" caption="<span class='w'>Left</span><span class='n'>Above</span>, the characteristic function for oil. <span class='w'>Right</span><span class='n'>Below</span>, the error over all 207 strikes if you use only a few of its values. With 100 values every price is right to within a twentieth of a cent." %}

I tried it on the prices from [my page about oil options]({{ '/demos/oil/' | relative_url }}), 207 strikes with 43 days to go. The model has three numbers to choose.

{% include fig.liquid name="ft-smile" alt="Difference between model and market prices for the bell curve and for the variance gamma model" caption="How far each model is from the market. The best bell curve is typically 11 cents off and at worst 23. The model with three numbers is 5 cents off and at worst 9. Prices move in steps of one cent, so it is better and still not right." %}

The computer needs seven thousandths of a second for all 207 prices. That is why it can try thousands of values for the three numbers, and why this is done all day long.

So a wave in a price is usually made by the person who looks for it. Where Fourier analysis earns its money, nobody sees a wave at all.

The daily market returns are from [Kenneth French’s library](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html), from July 1926 to October 2026, and the rule starts in May 1933 because it needs eight years of history. The hourly Bitcoin data are from [Binance](https://data.binance.vision/). Nothing here is advice. Written with AI assistance (Claude), December 2026.

</article>

<script defer src="{{ '/assets/profile/essays/fourier-trading.js' | relative_url | bust_file_cache }}"></script>
