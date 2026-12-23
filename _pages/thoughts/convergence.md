---
layout: academic
title: It converges, but at no point
permalink: /thoughts/convergence/
description: Modes of convergence, from almost everywhere to weak convergence and convergence in distribution. With labs for the weak and the strong law of large numbers and the law of small numbers, and why a platonist finds this beautiful.
math: true
---

<style>
  .essay { max-width: 46rem; padding-bottom: var(--section); }
  .essay h2 { font-size: clamp(1.45rem, 2.2vw, 1.7rem); margin-top: 2.6rem; }
  .essay h2 + p { margin-top: 0.9rem; }
  .essay ul { margin-top: 0.6rem; }
  .essay li + li { margin-top: 0.45rem; }
  .essay mjx-container[display="true"] { overflow-x: auto; overflow-y: hidden; max-width: 100%; padding-block: 0.2rem; }
  .cv-lab { margin-block: 1.8rem 2rem; padding-block: 1.2rem; border-block: 1px solid var(--line); }
  .cv-lab svg { display: block; width: 100%; overflow: visible; }
  .cv-lab .plot { cursor: ew-resize; touch-action: pan-y; }
  .cv-lab svg text { fill: var(--muted); font-size: 12px; }
  .cv-lab path { fill: none; }
  .cv-lab .grid { stroke: var(--line); stroke-width: 1; }
  .cv-lab .fn { stroke: var(--accent); stroke-width: 2; }
  .cv-lab .rest { stroke: var(--line); stroke-width: 1.4; }
  .cv-lab .fill { fill: var(--accent); opacity: 0.16; }
  .cv-lab .at { stroke: var(--clay); stroke-width: 1.4; stroke-dasharray: 4 4; }
  .cv-lab circle { fill: var(--clay); }
  .cv-lab canvas { display: block; width: 100%; cursor: ew-resize; touch-action: pan-y; font-family: var(--sans); }
  .cv-lab .goal { stroke: var(--clay); stroke-width: 1.2; stroke-dasharray: 3 3; }
  .cv-lab .now { stroke: var(--clay); stroke-width: 1.8; }
  .cv-lab .soft { stroke: var(--gold); stroke-width: 1.8; stroke-dasharray: 7 4; }
  .cv-lab .stick { stroke: var(--clay); stroke-width: 3; }
  .cv-lab path.hit, .cv-lab rect.bar { fill: var(--clay); }
  .cv-lab rect.bar { opacity: 0.38; }
  .cv-lab circle.limit { fill: var(--accent); }
  .cv-lab .kick { stroke: var(--ink); stroke-width: 2; }
  .cv-lab svg text.count { font-size: 11px; fill: var(--ink); font-variant-numeric: tabular-nums; }
  .cv-lab #ls-n, .cv-lab #ls-l { flex-basis: 7rem; }
  #ls-lab .plot { cursor: default; }
  .cv-lab .note { margin: 0.2rem 0 1rem; min-height: 4.8em; color: var(--muted); font-size: 0.94em; }
  .cv-lab .key { display: inline-block; width: 1.5rem; height: 0; margin: 0 0.3rem 0.25em 0; border-top: 2px solid var(--accent); vertical-align: middle; }
  .cv-lab .key.brown { border-color: var(--clay); }
  .cv-lab .key.gold { border-top: 2px dashed var(--gold); }
  .cv-lab .legend { display: flex; flex-wrap: wrap; gap: 0.2rem 1.3rem; margin: 0 0 0.7rem; font-size: 0.92em; color: var(--muted); }
  .essay .law { margin: 1.3rem 0; padding-left: 1.1rem; border-left: 3px solid var(--line); }
  .cv-lab svg text.you { fill: var(--clay); font-weight: 600; paint-order: stroke; stroke: var(--page); stroke-width: 5px; }
  .cv-lab .row { display: flex; flex-wrap: wrap; gap: 0.4rem 0.8rem; align-items: center; margin-block: 0 0.9rem; }
  .cv-lab .kinds { gap: 0.4rem; }
  .cv-lab .run { margin-block: 0.6rem 1.1rem; }
  .cv-lab button { padding: 0.35rem 0.75rem; border: 1px solid var(--line); border-radius: 0.4rem; background: transparent; color: var(--text); cursor: pointer; }
  .cv-lab button[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); }
  .cv-lab input { flex: 1 1 10rem; min-width: 0; accent-color: var(--accent); cursor: pointer; }
  .cv-lab .n { min-width: 2.2rem; font-variant-numeric: tabular-nums; }
  .cv-lab .gauge { display: grid; grid-template-columns: minmax(0, 1fr) 12.5rem 3.6rem 8.5rem; gap: 0 1rem; align-items: center; padding-block: 0.45rem; border-top: 1px solid var(--line); }
  .cv-lab .gauge output { text-align: right; font-variant-numeric: tabular-nums; }
  .cv-lab .gauge small { display: block; color: var(--muted); font-size: 0.86em; }
  .cv-lab b { font-weight: 600; }
  .cv-lab b.yes { color: var(--accent); }
  .cv-lab b.no { color: var(--clay); }
  @media (width < 640px) {
    .cv-lab .gauge { grid-template-columns: minmax(0, 1fr) 9.5rem; gap: 0.2rem 0.8rem; }
    .cv-lab .gauge output { order: 1; }
  }
</style>

<header class="page-head">
  <h1>It converges, but at no point</h1>
  <p>Modes of convergence, in analysis and in probability. The laws of large numbers, the law of small numbers, and why I do not think that we made any of this up.</p>
</header>

<article class="essay ruled" markdown="1">

In my probability class this autumn there was a sequence of functions that is called the typewriter. The first function is 1 on the whole interval from 0 to 1. The next one is 1 on the left half and 0 elsewhere, and the one after that is 1 on the right half. Then come the four quarters, the eight eighths, and so on. At the end of a line it goes back to the left and starts again with smaller letters.

{% include fig.liquid name="cv-type" alt="The first 31 functions of the typewriter sequence as bars, with a vertical line at 0.62" caption="The first 31 functions. Each bar shows where the function is 1. The brown ones cover the point 0.62." %}

Where does this go? The bars get shorter, so the chance that a random point is covered goes to zero. In this sense the functions go to 0. But take any point that you like, for example 0.62. In every line there is one bar that covers it. The value there is 1 again and again, for ever, with longer and longer stretches of 0 between. It does not settle down at 0.62, and it does not settle down anywhere else.

{% include fig.liquid name="cv-hits" alt="Values at the point 0.62, with a one in every line, and the length of the bars going to zero" caption="Above, the values at 0.62. Below, the length of the bar. The axis is stretched so that every line of the typewriter has the same width." %}

It converges to zero, and it converges at no point. This sounds like a contradiction. It is none, because the word “converges” has two meanings here.

## What the word can mean

In fact it has at least six. Let $$\mu$$ be a probability measure, for example length on $$[0,1]$$, and let $$f_n$$ and $$f$$ be measurable functions with real values. Then $$f_n$$ converges to $$f$$

- **uniformly** if $$\sup_x\lvert f_n(x)-f(x)\rvert\to0$$,
- **almost everywhere**, or **almost surely** in probability, if the points $$x$$ at which $$f_n(x)$$ does not converge to $$f(x)$$ form a set of measure zero,
- **in measure**, or **in probability**, if $$\mu\{x:\lvert f_n(x)-f(x)\rvert>\varepsilon\}\to0$$ for every $$\varepsilon>0$$,
- **in mean** if the functions are integrable and $$\int\lvert f_n-f\rvert\,d\mu\to0$$, and **in mean square** if the functions are in $$L^2$$ and $$\int\lvert f_n-f\rvert^2d\mu\to0$$,
- **weakly in** $$L^2$$ if the functions are in $$L^2$$ and $$\int f_n\,g\,d\mu\to\int f\,g\,d\mu$$ for every $$g\in L^2$$,
- **in distribution**, which probabilists also call **weakly**, if $$\mu\{f_n\le t\}\to\mu\{f\le t\}$$ for every number $$t$$ at which the right side is continuous in $$t$$.

{% include fig.liquid name="cv-modes" alt="Six small pictures, one for each kind of convergence" caption="Blue is the limit and brown is the function. Uniformly, it stays in the band. Almost everywhere, you watch single points. In measure, the black stretch where it leaves the band gets short. In mean, the brown area gets small. Weakly, the averages over every fixed piece agree. In distribution, you only count how often each value occurs." %}

## Five functions

Here are five sequences. Do they go to 0? Move $$n$$, and pull the brown point to another place.

{::nomarkdown}

<div class="cv-lab" id="cv-lab">
  <div class="row kinds" role="group" aria-label="Choose a sequence"><button type="button" data-kind="typewriter" aria-pressed="true">Typewriter</button><button type="button" data-kind="spike" aria-pressed="false">Spike of height n</button><button type="button" data-kind="root" aria-pressed="false">Spike of height √n</button><button type="button" data-kind="wave" aria-pressed="false">Wave sin 2πnx</button><button type="button" data-kind="power" aria-pressed="false">Power xⁿ</button></div>
  <svg class="plot" role="img" aria-label="The function with number n on the interval from 0 to 1"></svg>
  <div class="row run"><label for="cv-n">n = <span class="n">5</span></label><input id="cv-n" type="range" min="1" max="127" value="5" step="1"><button type="button" class="play">Let it run</button></div>
  <div class="gauge"><span>Value at your point <small>almost everywhere</small></span><svg viewBox="0 0 200 44" aria-hidden="true"></svg><output></output><b></b></div>
  <div class="gauge"><span>Length where |f| &gt; ½ <small>in measure</small></span><svg viewBox="0 0 200 44" aria-hidden="true"></svg><output></output><b></b></div>
  <div class="gauge"><span>Area under |f| <small>in mean</small></span><svg viewBox="0 0 200 44" aria-hidden="true"></svg><output></output><b></b></div>
  <div class="gauge"><span>Area under f² <small>in mean square</small></span><svg viewBox="0 0 200 44" aria-hidden="true"></svg><output></output><b></b></div>
  <div class="gauge"><span>Area to the left of your point <small>weakly</small></span><svg viewBox="0 0 200 44" aria-hidden="true"></svg><output></output><b></b></div>
</div>
{:/}

The two spikes stand on the interval from 0 to $$1/n$$. The high one has area 1 for every $$n$$. At every point it is zero in the end, but its area does not go away. It only gets narrower.

{% include fig.liquid name="cv-table" alt="A table of five sequences and seven kinds of convergence, with yes and no" caption="Which sequence goes to 0 in which sense. No two of the first six rows are the same, so no two of these notions are the same. Nothing here goes to 0 uniformly. The constants 1/n would. The last row repeats “in measure”, because that is what happens when the limit is a constant." %}

## Forget where, keep how often

The last row hides a surprise. Look at the wave again.

{% include fig.liquid name="cv-wave" alt="Three waves of growing frequency, and three identical histograms" caption="The wave for three values of n, and how often each height occurs. The histograms are equal." %}

The wave goes to 0 weakly in $$L^2$$, because its ups and downs cancel over every fixed piece. But if you forget where the values are and only count them, nothing ever changes. So in distribution it converges to $$\sin2\pi x$$, and that is not 0. Both notions are called weak, and they give two different answers for the same sequence.

There is a reason why they share the name. The **distribution** of $$f$$ is the measure $$\nu(B)=\mu\{f\in B\}$$ on the line. Probability measures $$\nu_n$$ on $$\mathbb R$$ **converge weakly** to a probability measure $$\nu$$ if

$$
\int g\,d\nu_n\longrightarrow\int g\,d\nu\qquad\text{for every bounded continuous }g:\mathbb R\to\mathbb R ,
$$

and this is the same as convergence in distribution. In both cases you never look at the thing itself. You ask it questions $$g$$ and watch the answers. In one case the questions are functions in $$L^2$$, in the other they are bounded and continuous.

Why continuous? Here is a sharp question, whether the value is at most $$t$$, and a soft one, which is allowed to say “nearly”. Choose a sequence, and pull the brown line.

{::nomarkdown}

<div class="cv-lab" id="cd-lab">
  <div class="row kinds" role="group" aria-label="Choose a sequence of distributions"><button type="button" data-kind="point" aria-pressed="true">One point at 1/n</button><button type="button" data-kind="grid" aria-pressed="false">n points in a row</button><button type="button" data-kind="coins" aria-pressed="false">n coins, divided by √n</button><button type="button" data-kind="away" aria-pressed="false">One point at n</button></div>
  <p class="legend"><span><i class="key"></i>limit, chance of at most x</span><span><i class="key brown"></i>the same for n, with its weights below</span><span><i class="key gold"></i>soft question</span></p>
  <svg class="plot" role="img" aria-label="Distribution function with number n, its limit, and a sharp and a soft question"></svg>
  <div class="row run"><label for="cd-n">n = <span class="n">5</span></label><input id="cd-n" type="range" min="1" max="100" value="5" step="1"><button type="button" class="play">Let it run</button></div>
  <p class="note" aria-live="polite"></p>
  <div class="gauge"><span>Sharp question <small>chance of a value up to your line</small></span><svg viewBox="0 0 200 44" aria-hidden="true"></svg><output></output><b></b></div>
  <div class="gauge"><span>Soft question <small>mean of a continuous function</small></span><svg viewBox="0 0 200 44" aria-hidden="true"></svg><output></output><b></b></div>
</div>
{:/}

So the condition in the definition, “at which the right side is continuous in $$t$$”, is not a footnote. A sharp question may be asked only where the limit has no weight.

In distribution is the weakest notion on this page. The functions do not even have to live on the same space. So it is a surprise what Anatoliy Skorokhod found in 1956. If $$\nu_n\to\nu$$ weakly, then there are random variables $$Y_n$$ and $$Y$$ on one space, with exactly these distributions, such that $$Y_n\to Y$$ almost surely. On the line you can write them down. Take the interval $$(0,1)$$ with length, and turn the distribution function on its side,

$$
Y_n(\omega)=\inf\{t:\nu_n(-\infty,t]\ge\omega\}.
$$

{% include fig.liquid name="cv-skoro" alt="Distribution functions of coin sums, and the same curves with the axes exchanged" caption="Coins again, for n = 4 and n = 40, with the normal limit in blue. <span class='w'>On the left</span><span class='n'>Above</span>, the distribution functions. <span class='w'>On the right</span><span class='n'>Below</span>, the same curves turned on their side. Now they are functions on (0, 1), and they converge at every point." %}

The weakest notion turns out to be the strong one in disguise, if you are free to choose where things happen.

## A machine that never stops failing

In probability the difference is not a curiosity. Take a machine that fails on day $$n$$ with chance $$1/n$$, independently of the other days. Let $$X_n$$ be 1 if it fails on day $$n$$ and 0 if not. Then $$X_n\to0$$ in measure, which is called “in probability” here. On a day far in the future you can rely on it.

But $$\sum1/n=\infty$$. By a lemma of Borel and Cantelli it follows that, with probability one, the machine fails infinitely often. If the chance is $$1/n^2$$, the sum is finite, and with probability one there is a last failure.

{% include fig.liquid name="cv-machines" alt="Failures of 26 machines over 100,000 days for both chances" caption="Every row is one machine, simulated for 100,000 days. <span class='w'>On the left</span><span class='n'>Above</span>, every machine fails about 2.3 times between day 100 and day 1,000, and again 2.3 times between day 1,000 and day 10,000, and this never ends. <span class='w'>On the right</span><span class='n'>Below</span>, it ends." %}

So whether a machine will ever be done with failing depends on whether the harmonic series diverges. This is also the difference between the two laws of large numbers.

## The two laws of large numbers

Let $$X_1,X_2,\dots$$ be independent, all with the same distribution, and suppose that they have a mean $$m=\mathbb E X_1$$. Let $$A_n=(X_1+\dots+X_n)/n$$.

**Weak law.** For every $$\varepsilon>0$$, $$\ \mathbb P(\lvert A_n-m\rvert>\varepsilon)\to0$$. So $$A_n\to m$$ in probability.
{: .law }

**Strong law.** $$\mathbb P\big(\lim_{n\to\infty}A_n=m\big)=1$$. So $$A_n\to m$$ almost surely.
{: .law }

They look nearly the same, but the limit stands in different places. In the weak law you compute a probability for each $$n$$, and then you take a limit of numbers. In the strong law every path has its own limit, and then you compute one probability. In other words, the weak law says that on a late day hardly anybody is outside the band $$m\pm\varepsilon$$. The strong law says that hardly anybody will be outside on that day _or on any later day_.

{% include fig.liquid name="cv-lln" alt="Thirty paths as rows, with thick bars on the days when the average is outside the band" caption="Thirty paths of the jackpot game below, one in each row. The bar is thick while the average is more than 0.2 away from 0. The weak law looks along the brown line, on day 10,000, and there 3 of the 30 players are outside. The strong law looks at everything to the right of it. In this picture 19 of them are outside again at some time before day one trillion, and if you wait long enough, all of them will be." %}

Is there really a game for which only the weak law holds? Yes, if the days are not all alike. The first and the third game here have the same rules every day. The second one does not.

{::nomarkdown}

<div class="cv-lab" id="ll-lab">
  <div class="row kinds" role="group" aria-label="Choose a game"><button type="button" data-game="coin" aria-pressed="true">Fair coin</button><button type="button" data-game="jackpot" aria-pressed="false">Rare jackpot</button><button type="button" data-game="cauchy" aria-pressed="false">Cauchy</button><button type="button" class="again">Play again</button></div>
  <canvas role="img" aria-label="Averages of sixty players over a trillion days, with a band around zero"></canvas>
  <div class="row run"><label for="ll-n">Day n = <span class="n">100</span></label><input id="ll-n" type="range" min="0.3" max="6" value="2" step="0.05"></div>
  <p class="note" aria-live="polite"></p>
  <div class="gauge"><span>Outside on day n <small>the weak law</small></span><svg viewBox="0 0 200 44" aria-hidden="true"></svg><output></output><b></b></div>
  <div class="gauge"><span>Outside at some time between day n and day n² <small>the strong law</small></span><svg viewBox="0 0 200 44" aria-hidden="true"></svg><output></output><b></b></div>
</div>
{:/}

The picture shows the averages of 60 players, and the numbers count 400 of them. In the jackpot game the variance of $$A_n$$ is at most $$C/\log n$$, so the weak law holds. But

$$
\sum_{k\ge3}\frac1{k\log k}=\infty ,
$$

so with probability one a player hits infinitely many jackpots, and each of them moves the average by about 1. The chance of no jackpot between day $$n$$ and day $$n^2$$ is close to

$$
\frac{\log n}{\log n^2}=\frac12 ,
$$

no matter how large $$n$$ is. It gets quieter and quieter, and it is never over. That is the typewriter again, but this time it is a game that somebody could play.

If all days are alike, the strong law holds exactly when $$\mathbb E\lvert X_1\rvert<\infty$$. Andrey Kolmogorov proved this. The easy case comes down to the failing machine. If $$X_1$$ has a variance $$\sigma^2$$, then Chebyshev’s inequality gives

$$
\mathbb P(\lvert A_n-m\rvert>\varepsilon)\le\frac{\sigma^2}{\varepsilon^2n} .
$$

This is the weak law in one line. But it is the machine with chance $$1/n$$, and you cannot conclude that the failures end. If $$X_1$$ has a fourth moment, the same argument with fourth powers gives $$C/(\varepsilon^4n^2)$$. Now it is the machine with chance $$1/n^2$$. The sum is finite, so with probability one there is a last failure for every $$\varepsilon$$, and that is the strong law.

Jacob Bernoulli proved the weak law for coins. It was printed in 1713, eight years after his death. Émile Borel found the strong one [in 1909](https://arxiv.org/abs/1802.06071), the year of Riesz’s convergence in measure. So for almost 200 years people had the weak law and did not see that something was missing.

## The law of small numbers

There is a third law, and it has the best name. Let $$K_n$$ be the number of hits in $$n$$ independent tries, each with chance $$p$$. If you keep $$p$$ fixed, $$K_n/n$$ goes to $$p$$. That was the law of large numbers. Now let the tries become many and each of them rare, so that $$\lambda=np$$ stays fixed.

**Law of small numbers.** Let $$\lambda>0$$ and let $$K_n$$ be binomial with $$n$$ tries and chance $$\lambda/n$$. For every $$k=0,1,2,\dots$$ the chance $$\mathbb P(K_n=k)$$ goes to $$e^{-\lambda}\dfrac{\lambda^k}{k!}$$. So $$K_n$$ converges **in distribution** to a Poisson variable.
{: .law }

So the weak law is convergence in probability, the strong law is convergence almost surely, and this one is convergence in distribution, the weak convergence from above. For whole numbers it is enough to check every single $$k$$. And it is not more than that. The count does not settle down to a number, only its distribution does. If you draw fresh tries for every $$n$$, then $$K_n$$ does not converge in probability at all, because two late counts still differ as often as two independent Poisson numbers do.

{::nomarkdown}

<div class="cv-lab" id="ls-lab">
  <p class="legend"><span><i class="key brown"></i>n tries with chance λ/n</span><span><i class="key"></i>Poisson, the limit</span></p>
  <svg class="plot" role="img" aria-label="Sixteen experiments with their hits, and the distribution of the number of hits next to the Poisson distribution"></svg>
  <div class="row run"><label for="ls-n">n = <span class="n">4</span></label><input id="ls-n" type="range" min="0" max="60" value="3" step="1"><button type="button" class="play">Let it run</button></div>
  <div class="row run"><label for="ls-l">λ = <span class="l">3.00</span></label><input id="ls-l" type="range" min="0.2" max="8" value="3" step="0.01"><button type="button" class="horses" aria-pressed="false">Horse kicks</button></div>
  <p class="note" aria-live="polite"></p>
  <div class="gauge"><span>Chance of no hit <small>(1 − λ/n)ⁿ</small></span><svg viewBox="0 0 200 44" aria-hidden="true"></svg><output></output><b></b></div>
  <div class="gauge"><span>Distance between the two <small>in distribution, at most λ²/n</small></span><svg viewBox="0 0 200 44" aria-hidden="true"></svg><output></output><b></b></div>
</div>
{:/}

Let $$n$$ grow and watch the rows. The blocks get thin, and then they stay where they are. I have drawn all $$n$$ from the same random points, and so every single row settles, although the theorem only promises it for the distribution. That is Skorokhod’s trick once more.

The name is from Ladislaus von Bortkiewicz, who called his book of 1898 _Das Gesetz der kleinen Zahlen_. He counted the soldiers who were killed by the kick of a horse. [His table](https://www.york.ac.uk/depts/maths/histstat/bortkiewicz.pdf) has ten corps of the Prussian army over 20 years. In 109 of these 200 cases nobody died, in 65 one man, in 22 two, in 3 three, and once it was four. That is 0.61 on average. Press the button above, and short lines show how often each number happened. You find the horses among fifteen other data sets in [the lab of distributions]({{ '/demos/distributions/' | relative_url }}).

{% include fig.liquid name="cv-three" alt="Three columns of histograms for growing n, one for each of three ways to rescale the number of heads" caption="One coin and three limits. K is the number of heads in n throws. If p is fixed and you divide by n, everything gathers at one point. If you enlarge the difference by √n, a bell remains. If p = λ/n, you divide by nothing, and Poisson’s distribution remains. All three converge in distribution. Only in the first case does a single player see the numbers settle down." %}

{% include fig.liquid name="cv-laws" alt="Four theorems with what converges and in which sense" caption="The four theorems of this page and their modes of convergence." %}

## The arrows are not ours

{% include fig.liquid name="cv-map" alt="A map of the notions with arrows between them" caption="If a sequence converges in one sense, it also converges in every sense that you reach along the blue arrows, as long as that sense applies to it. The dashed arrow is a theorem of F. Riesz, and it holds only for some subsequence. There are no other arrows, except that you can go back from “in distribution” to “in measure” if the limit is a constant." %}

Somebody wrote these definitions. Frigyes Riesz [defined convergence in measure](https://projecteuclid.org/journals/real-analysis-exchange/volume-22/issue-2/A-note-on-convergence-in-measure/rae/1337713160.pdf) in 1909, and he could have defined something else. So are the modes of convergence not simply made by people?

The definitions are. The arrows are not. Nobody decided that you cannot go back from “in measure” to “almost everywhere”, or that you can if you may leave out some of the functions. It does not stand in the definitions. You have to find out.

My favourite example is a wish that does not come true. For convergence in measure there is a distance,

$$
d(f,g)=\int\min(\lvert f-g\rvert,1)\,d\mu ,
$$

and $$f_n\to f$$ in measure exactly if $$d(f_n,f)\to0$$. I would like to have a distance for “almost everywhere” too. That notion is the stronger one, and it sounds simpler. But there is no such distance. There is not even a topology.

{% include fig.liquid name="cv-nospace" alt="A set U around zero, points outside it, and an arrow from one of them to zero" caption="Infinitely many functions stay outside U, and some of them have to go to 0." %}

The proof takes four lines. Suppose that there were a topology in which exactly the sequences that converge almost everywhere converge. The typewriter does not go to 0 almost everywhere, so there is an open set $$U$$ around 0 that infinitely many of its functions do not enter. These functions still go to 0 in measure. By the theorem of Riesz some subsequence of them goes to 0 almost everywhere, and so it has to enter $$U$$. But we had taken only functions that do not enter $$U$$.

I would have liked it to be the other way round. When I make something up, it does what I want.

## Two languages

{% include fig.liquid name="cv-words" alt="A dictionary between analysis and probability with six entries" caption="A small dictionary. Everything above can be read in both languages." %}

I learned measure theory and probability in the same autumn, in two different courses. The econometrics books write “plim” everywhere, and for a long time I had no idea what it meant. Then it clicked. It is convergence in measure.

Riesz was thinking about functions and integrals. For chance, the notion was made clear by [Eugen Slutsky](https://encyclopediaofmath.org/wiki/Slutsky,_Evgenii_Evgenievich) in 1925. Economists know him for his work on demand, and two years later he made [business cycles out of lottery numbers]({{ '/thoughts/fourier-trading/' | relative_url }}). If two people want different things and come back with the same object, then I think that the object was there.

A formalist has an answer to this. Of course the arrows are forced, he says. You choose the definitions, and logic does the rest. In chess it is also forced that a king and a rook win against a lone king, and nobody believes that chess was waiting for us in heaven.

I agree about the rook. The rules of chess were made, and what follows from them was found. But the rules of chess are not aimed at anything. You could change them, and nothing outside the board would notice. Now change “almost everywhere” into “everywhere”. Then the strong law of large numbers is false, because a coin can show heads for ever. Our definitions can miss, and so there is something that they are aimed at.

## Beautiful

G. H. Hardy wrote that great theorems have [“unexpectedness, combined with inevitability and economy”](https://doi.org/10.1017/CBO9781139644112.020). The typewriter has all three. You can describe it in two sentences. Nobody expects it. And once you have seen it, you see that it could not be otherwise.

This does not prove anything. In 1893 Charles Hermite wrote in [a letter to Stieltjes](https://www.imj-prg.fr/~catherine.goldstein/HermiteFondements.pdf) that he turned away in horror from continuous functions without derivatives. Almost every [Brownian path]({{ '/thoughts/one-object/' | relative_url }}) is one of those, and I find them beautiful. So beauty changes with the person who looks, and the functions stay what they are.

But look at Hardy’s three words again. What is unexpected depends on what I knew before. Economy depends on how you tell it. Only the inevitable has nothing to do with me. When a proof is beautiful, I think that this is what I feel. It could not have been otherwise, and nobody asked me. I cannot come closer than that to seeing that something is there.

The hard question stays open, the one from [Found, not made]({{ '/thoughts/found-not-made/' | relative_url }}). If these things are not in space and time, how can we know anything about them? I have no answer. I find it remarkable that this framework exists, and that we are able to understand it.

Written with AI assistance (Claude), December 2026.

</article>

<script defer src="{{ '/assets/profile/essays/convergence.js' | relative_url | bust_file_cache }}"></script>
<script defer src="{{ '/assets/profile/essays/laws.js' | relative_url | bust_file_cache }}"></script>
