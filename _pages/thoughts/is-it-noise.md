---
layout: academic
title: Is it noise?
permalink: /thoughts/is-it-noise/
description: How do you know that a backtest is not noise, and how do you know it of anything else that you see? Tried on a century of stock prices and on two black holes.
math: true
---

<style>
  .essay { max-width: 46rem; padding-bottom: var(--section); }
  .essay h2 { font-size: clamp(1.45rem, 2.2vw, 1.7rem); margin-top: 2.6rem; }
  .essay h2 + p { margin-top: 0.9rem; }
  .essay mjx-container[display="true"] { overflow-x: auto; overflow-y: hidden; max-width: 100%; padding-block: 0.2rem; }
  .nz-lab { margin-block: 1.8rem 2rem; padding-block: 1.2rem; border-block: 1px solid var(--line); }
  .nz-lab svg { display: block; width: 100%; overflow: visible; }
  .nz-lab svg text { fill: var(--muted); font-size: 12px; }
  .nz-lab path { fill: none; }
  .nz-lab .grid { stroke: var(--line); stroke-width: 1; }
  .nz-lab .hold { stroke: var(--muted); stroke-width: 1.4; }
  .nz-lab .rule { stroke: var(--clay); stroke-width: 2.2; }
  .nz-lab .later { fill: var(--accent); opacity: 0.08; }
  .nz-lab .months, .nz-lab .do { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-block: 0 0.9rem; }
  .nz-lab .do { margin-block: 0.9rem 0.6rem; }
  .nz-lab button { padding: 0.35rem 0.75rem; border: 1px solid var(--line); border-radius: 0.4rem; background: transparent; color: var(--text); cursor: pointer; }
  .nz-lab .months button { flex: 1 1 3.1rem; padding-inline: 0.2rem; }
  .nz-lab button[aria-pressed="true"] { border-color: var(--clay); background: var(--clay); color: var(--page); }
  .nz-lab table { width: 100%; margin: 0; border-collapse: collapse; font-variant-numeric: tabular-nums; }
  .nz-lab th, .nz-lab td { padding: 0.3rem 0.5rem 0.3rem 0; border-bottom: 1px solid var(--line); text-align: right; font-weight: 400; }
  .nz-lab th:first-child { text-align: left; }
  .nz-lab thead th { color: var(--muted); }
  .nz-lab td:nth-child(2) { color: var(--clay); font-weight: 600; }
  .nz-lab .note { margin: 0.8rem 0 0; min-height: 1.5em; }
</style>

<header class="page-head">
  <h1>Is it noise?</h1>
  <p>How do you know that a backtest is not noise? And how do you know it of anything else that you see?</p>
</header>

<article class="essay ruled" markdown="1">

One of these six pictures is the American stock market from 1976 to 2026. The other five are the same days in a random order. Which one is real?

{% include fig.liquid name="nz-lineup" alt="Six rising price curves, numbered from 1 to 6" caption="Fifty years of stock prices, once as they were and five times shuffled. The answer comes later." %}

Each of them has crises, recoveries and long good years, and for each of them I could tell you why. In five of the six there is nothing to tell.

## Choose your months

One simple kind of trading rule goes by the calendar. You own the market in some months of the year and hold Treasury bills in the others. If you leave out “always” and “never”, there are 4,094 ways to choose the months. I tried all of them on the years from 1926 to 1976. The best rule was January, July, August and December.

{::nomarkdown}

<div class="nz-lab" id="nz-lab" data-src="{{ '/assets/profile/data/noise.json' | relative_url }}">
  <div class="months" role="group" aria-label="Months in which you own the market"><button type="button" aria-pressed="true">Jan</button><button type="button" aria-pressed="false">Feb</button><button type="button" aria-pressed="false">Mar</button><button type="button" aria-pressed="false">Apr</button><button type="button" aria-pressed="false">May</button><button type="button" aria-pressed="false">Jun</button><button type="button" aria-pressed="true">Jul</button><button type="button" aria-pressed="true">Aug</button><button type="button" aria-pressed="false">Sep</button><button type="button" aria-pressed="false">Oct</button><button type="button" aria-pressed="false">Nov</button><button type="button" aria-pressed="true">Dec</button></div>
  <svg class="chart" role="img" aria-label="Growth of one dollar"></svg>
  <div class="do"><button type="button" value="best">Best rule before 1976</button><button type="button" value="winter">No summer</button><button type="button" value="mix">Mix up the months</button><button type="button" value="real">Real calendar</button></div>
  <table>
    <thead><tr><th scope="col">Sharpe ratio</th><th scope="col">Your rule</th><th scope="col">Always hold</th><th scope="col">Place of 4,094</th></tr></thead>
    <tbody><tr><th scope="row">1926 to 1976</th><td>0.66</td><td>0.41</td><td>1</td></tr><tr><th scope="row">1976 to 2026</th><td>0.36</td><td>0.51</td><td>2,097</td></tr></tbody>
  </table>
  <p class="note" aria-live="polite"></p>
</div>
{:/}

The Sharpe ratio is the average return above Treasury bills divided by its standard deviation, per year. On fifty years of real prices the rule has 0.66, and the market itself has 0.41. The rule owns stocks for only a third of the time and still makes almost as much money, 54 dollars from one dollar instead of 60. You can even find a reason for it. At Christmas people are in a good mood, and in summer nobody is at his desk to sell.

Then come the next fifty years. The rule has 0.36, and the market has 0.51. One dollar becomes 33 dollars instead of 298.

Half a century of data was not enough. What could I have done in 1976 to know?

## Build the world in which there is nothing

You cannot find noise by looking harder at the data. You have to know what nothing looks like, and for that you have to make it.

Take the real returns and put the months of every year into a random order. All the good and bad months are still there, but “January” does not mean anything now. Then do exactly what you did before. Try all 4,094 rules and keep the best. The button “Mix up the months” does this. Press it a few times. There is always a best rule, and it usually looks good.

{% include fig.liquid name="nz-null" alt="Histogram of the best Sharpe ratio in shuffled data, with the real value inside it" caption="The best rule in 10,000 half centuries without a calendar. On average it has 0.60. More than one in five of them beat the real one." %}

So 0.66 is about what you get when there is nothing at all. I had asked whether 0.66 is a lot. The right question is what the best of 4,094 would have had anyway.

{% include fig.liquid name="nz-later" alt="Every rule as a dot, with its Sharpe ratio before 1976 and after" caption="Every dot is a rule. The cloud leans to the right because rules that own the market for more months do better in both halves. The winner of the first half ends up in the middle of the field." %}

## Count what you tried

Suppose that you try $$K$$ rules on $$T$$ years of data and that all of them are worthless. The Sharpe ratio that you measure for each of them is roughly normal, with mean 0 and standard deviation $$1/\sqrt T$$. Then the best one has on average

$$
\mathbb E\max_{k\le K}\widehat S_k\;\le\;\sqrt{\frac{2\log K}{T}} .
$$

This grows slowly in $$K$$, but it never stops growing.

{% include fig.liquid name="nz-tries" alt="The best Sharpe ratio of useless rules against their number, for 2, 5, 20 and 100 years of data" caption="What the best of many useless and independent rules has on average. With five years of data, 45 of them are enough for a Sharpe ratio of 1. This example is from <a href='https://scholarworks.wmich.edu/math_pubs/40/'>a paper by Bailey, Borwein, López de Prado and Zhu</a>." %}

The trouble is that $$K$$ is not in the backtest. It is in the wastebasket. If somebody shows me one rule with a Sharpe ratio of 1 and does not say how many he threw away, he has told me nothing yet. In the 1990s David Leinweber went through data from 140 countries to find what goes best with the American stock market. It was [the butter production of Bangladesh](https://www.cbsnews.com/news/what-butter-production-means-for-your-portfolio). He meant it as a joke, and people called him to ask about the butter.

Even one honest rule needs time. If its true Sharpe ratio is $$S$$, then after $$T$$ years it lies about $$S\sqrt T$$ standard errors above zero. If you want three of them, you have to wait $$9/S^2$$ years.

{% include fig.liquid name="nz-years" alt="Years of data needed against the true Sharpe ratio" caption="How long you have to wait for three standard errors. The market itself is close to 0.5." %}

## The same days, another question

Now the answer. The real market is number 5. Here are the six again, with the daily moves instead of the prices.

{% include fig.liquid name="nz-moves" alt="Daily returns of the six series, with calm and wild stretches only in number 5" caption="The daily returns behind the six pictures. The longest lines are cut off. In the real market the wild days come together, in 1987, around 2000, in 2008 and in 2020." %}

This time you do not need a test. When I shuffled the days, I destroyed something that everybody can see.

So the same numbers are noise for one question and not for another. The direction of the market looks like a shuffle, and the size of its moves does not. Noise is not a kind of thing. It is an answer to the question whether it would have looked like this anyway.

## Mondays

In 1980 Kenneth French published [a paper on Mondays](https://doi.org/10.1016/0304-405X%2880%2990021-5). From 1953 to 1977 the market had lost money on Mondays, on average, and earned money on the other days. I did it again with my data. The average Monday lost 0.16% and the average other day gained 0.07%. The difference is nine standard errors. No wastebasket is large enough for that. It is also there from 1926 to 1952, in years that he did not use. This was not noise.

{% include fig.liquid name="nz-monday" alt="Average return on Mondays by decade, negative until the 1980s and then around zero" caption="The average Monday in each decade, in hundredths of a percent, with two standard errors up and down. The grey lines are the other days. All returns are above Treasury bills." %}

And then it went away. Since 1990 you cannot tell a Monday from any other day. Perhaps people had read the paper, and perhaps something else had changed. I do not know. It is not the only case. David McLean and Jeffrey Pontiff followed 97 such discoveries and found that after publication the returns were [58% lower](https://doi.org/10.1111/jofi.12365).

So a backtest can be right, and it can still be useless for tomorrow.

## Something that happened once

The opposite happened on 14 September 2015. Two detectors in Washington State and Louisiana, 3,000 km apart, moved in the same way for a fifth of a second. I have told [the story of that day]({{ '/demos/chirp/' | relative_url }}) on another page. These two black holes will never meet again. If something happens only once, how can anybody know that it was not noise?

The people at LIGO did what we did with the months. They moved the clock of one detector. A gravitational wave needs at most 10 milliseconds from one to the other. If you move the clock by more than that, no wave can be in both recordings at the same time, and every agreement is an accident. In 16 days of data they tried a great many wrong clocks, and found that accidents as strong as this one come [less than once in 203,000 years](https://arxiv.org/abs/1602.03839).

I did a small version of this with the public data, 32 seconds around the event and three other recordings of the same length.

{% include fig.liquid name="nz-clocks" alt="The two recordings on top of each other, and the agreement for wrong clocks with the real one far to the right" caption="<span class='w'>Left</span><span class='n'>Above</span>, the two recordings after the usual noise is filtered out. <span class='w'>Right</span><span class='n'>Below</span>, how well they agree at the best moment, for 4,460 wrong clocks, which makes 35 hours. The best accident has 0.23. The real clock has 0.51." %}

## How do we know anything?

Not in the way we know a theorem. The real order of the months is one of the orders that a shuffle can give. So a test can never say that noise is impossible. It can only say that noise would rarely look like this, and rare things happen to somebody every day.

What we can have is weaker, and I think that it is enough. The philosopher Deborah Mayo says that we have evidence for a claim only as far as it has passed [a test that would probably have failed](https://lse.ac.uk/philosophy/blog/2019/06/03/deborah-mayo-virginia-tech-severe-testing-a-conjecture-passes-a-severe-test-only-if-a-refutation-would-probably-have-occurred-if-its-false) if the claim were wrong. Karl Popper wanted the same from a theory. It should take a risk. My four months took none. 4,094 rules had entered, and one of them was going to win. The two black holes took a risk with every wrong clock.

This is not only about markets. You see a face in a cloud, or you think of a friend and in that moment he calls. First ask what it would look like if there were nothing. Then ask how often you have looked.

{% include fig.liquid name="nz-both" alt="Four examples and two questions, was it there and will it be there tomorrow" caption="Two questions that are easy to mix up." %}

And there is a second question that no such test answers. Will it be there tomorrow? David Hume saw that no number of past mornings proves the next one. I know no way around that. All I can do is to look for a reason why it should go on. The busy hours of Bitcoin, which I found in [another piece]({{ '/thoughts/fourier-trading/' | relative_url }}), will be there tomorrow, because people sleep.

## What I would ask

Before I believe a backtest, I want to know five things.

1. How many rules did you try, with the ones that you threw away?
2. How good would the best of them have been if there were nothing?
3. Are there data that the rule has not seen, and have you looked at them only once?
4. Who pays for this, and why does he go on paying?
5. What would make you stop?

The first person whom I should ask is myself.

The daily market returns are from [Kenneth French’s library](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html), from July 1926 to October 2026, without trading costs, and the LIGO data are from [the Gravitational Wave Open Science Center](https://gwosc.org/). Nothing here is advice. Written with AI assistance (Claude), December 2026.

</article>

<script defer src="{{ '/assets/profile/essays/noise.js' | relative_url | bust_file_cache }}"></script>
