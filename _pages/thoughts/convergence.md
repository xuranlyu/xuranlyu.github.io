---
layout: academic
title: It converges, but at no point
permalink: /thoughts/convergence/
description: Six meanings of the word “converges”, five small functions that tell them apart, and why a platonist finds this beautiful.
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
  <p>Six ways in which functions can come closer, and why I do not think that we made them up.</p>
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
- **almost everywhere** if the points $$x$$ at which $$f_n(x)$$ does not converge to $$f(x)$$ form a set of measure zero,
- **in measure** if $$\mu\{x:\lvert f_n(x)-f(x)\rvert>\varepsilon\}\to0$$ for every $$\varepsilon>0$$,
- **in mean** if the functions are integrable and $$\int\lvert f_n-f\rvert\,d\mu\to0$$, and **in mean square** if the functions are in $$L^2$$ and $$\int\lvert f_n-f\rvert^2d\mu\to0$$,
- **weakly** if the functions are in $$L^2$$ and $$\int f_n\,g\,d\mu\to\int f\,g\,d\mu$$ for every $$g\in L^2$$,
- **in distribution** if $$\mu\{f_n\le t\}\to\mu\{f\le t\}$$ for every number $$t$$ at which the right side is continuous in $$t$$.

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

{% include fig.liquid name="cv-table" alt="A table of five sequences and six kinds of convergence, with yes and no" caption="Which sequence goes to 0 in which sense. No two rows are the same, so no two of these notions are the same. Nothing here goes to 0 uniformly. The constants 1/n would." %}

In distribution is not in the table. If the limit is a constant, it is the same as in measure. For the wave it has a surprise.

{% include fig.liquid name="cv-wave" alt="Three waves of growing frequency, and three identical histograms" caption="The wave for three values of n, and how often each height occurs. The histograms are equal." %}

The wave goes to 0 weakly, because its ups and downs cancel over every fixed piece. But if you forget where the values are and only count them, nothing ever changes. So in distribution it converges to $$\sin2\pi x$$, and that is not 0. Both notions are called weak, and they give two different answers for the same sequence. I have not got to the bottom of weak convergence yet. That is for next semester.

## A machine that never stops failing

In probability the difference is not a curiosity. Take a machine that fails on day $$n$$ with chance $$1/n$$, independently of the other days. Let $$X_n$$ be 1 if it fails on day $$n$$ and 0 if not. Then $$X_n\to0$$ in measure, which is called “in probability” here. On a day far in the future you can rely on it.

But $$\sum1/n=\infty$$. By a lemma of Borel and Cantelli it follows that, with probability one, the machine fails infinitely often. If the chance is $$1/n^2$$, the sum is finite, and with probability one there is a last failure.

{% include fig.liquid name="cv-machines" alt="Failures of 26 machines over 100,000 days for both chances" caption="Every row is one machine, simulated for 100,000 days. <span class='w'>On the left</span><span class='n'>Above</span>, every machine fails about 2.3 times between day 100 and day 1,000, and again 2.3 times between day 1,000 and day 10,000, and this never ends. <span class='w'>On the right</span><span class='n'>Below</span>, it ends." %}

So whether a machine will ever be done with failing depends on whether the harmonic series diverges. The weak and the strong law of large numbers differ in the same way. The weak law says that the average of many tries is probably close to the mean. The strong law says that, with probability one, it comes close and stays close.

## The arrows are not ours

{% include fig.liquid name="cv-map" alt="A map of the notions with arrows between them" caption="If a sequence converges in one sense, it also converges in every sense that you reach along the blue arrows, as long as that sense applies to it. The dashed arrow is a theorem of F. Riesz, and it holds only for some subsequence. There are no other arrows." %}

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
