---
layout: academic
title: What a ranking forgets
permalink: /thoughts/what-a-ranking-forgets/
description: Arrow’s theorem with 8,980 real ballots from one election, and the condition that I would give up.
math: true
---

<style>
  .essay { max-width: 46rem; padding-bottom: var(--section); }
  .essay h2 { font-size: clamp(1.45rem, 2.2vw, 1.7rem); margin-top: 2.6rem; }
  .essay ul { margin-block: 0.9rem 1.1rem; }
  .essay li + li { margin-top: 0.35rem; }
  .essay h2 + p { margin-top: 0.9rem; }
  .essay mjx-container[display="true"] { overflow-x: auto; overflow-y: hidden; max-width: 100%; padding-block: 0.2rem; }
</style>

<header class="page-head">
  <h1>What a ranking forgets</h1>
  <p>Arrow’s theorem, with 8,980 real ballots.</p>
</header>

<article class="essay ruled" markdown="1">

In March 2009 the city of Burlington in Vermont elected a mayor. The voters could rank the candidates, and all the ballots were published. There were 8,980 of them, and three candidates who could win: Bob Kiss, Andy Montroll and Kurt Wright.

{% include fig.liquid name="vo-rules" alt="Three ways to count the same ballots, with a different winner each time" caption="The same ballots, counted in three ways. The coloured bar is the winner. In the official count of the last round it was 4,313 to 4,061." %}

If you count first choices, Wright wins. The rule of the city was the instant runoff, where you drop the last candidate and hand his votes on until somebody has a majority. By that rule Kiss won, and he became mayor. But if you ask the voters about two candidates at a time, Montroll beats Kiss and he also beats Wright. All three rules sound fair. Nobody changed a ballot.

## A loser who decides

Now take Wright out and count again by the same rule. He lost, so it should not matter. But then **Montroll wins**. Of the voters who had put Wright ahead of both others, 1,513 prefer Montroll and 496 prefer Kiss.

So whether Kiss or Montroll is mayor depends on whether somebody else is on the ballot who does not win in either case. Kenneth Arrow wanted to exclude this. In 1951 he wrote down what a fair way from rankings to a common ranking should do:

- It works for every possible set of ballots.
- If everybody prefers A to B, then so does the result.
- The order of A and B in the result depends only on how the voters order A and B. This is called independence of irrelevant alternatives.
- There is no dictator, whose ranking is always the result.

Then he proved that with three or more candidates **no rule does all four**. It is not that nobody has found one yet. There is none.

## Which one I would give up

You have to drop one. I would drop independence.

The reason is what a ranking leaves out. Think of the three candidates as points on a line, and of how much a voter likes them as a distance.

{% include fig.liquid name="vo-line" alt="Two voters with the same ranking A, B, C but with B at very different distances" caption="Two voters who write down the same ballot, A before B before C. For the first one B is nearly as good as A. For the second B is nearly as bad as C." %}

Both of them hand in the same ranking. An order has no distances. In analysis I would never do this. If somebody gives me three vectors and I keep only their order by length, I have thrown away most of what I knew. So it does not surprise me that you cannot build something good from what is left.

If a ranking is all that you have, then the third candidate is the only thing that tells you anything about distance. Somebody who puts C between A and B says more about A and B than somebody who puts C at the end. Independence forbids you to use this. It calls the only measuring stick irrelevant.

## What speaks against it

A lot. Burlington is what you get when independence fails, and a year later the city voted to drop the rule, by 52% to 48%. Others said that the rule had done what it promises, since the winner had a majority in the last round. In 2023 the city [voted to bring it back](https://burlingtonvt.gov/node/9614), with 64%. Without independence it pays to put up a candidate who only splits the votes of the other side, and it pays to rank people in a way that you do not mean. Those who want to keep independence usually give up the first condition. If all voters see the candidates in the same order from one end to the other, and everybody likes them less the further away they are, then asking about two at a time always works, as Duncan Black showed. Often that is nearly true. Nobody can promise it.

You can also ask voters for numbers instead of rankings. Then you have distances, and Arrow’s theorem does not apply. But my 7 may not be your 7, and there is a theorem by Allan Gibbard that says that people will still have reasons not to be honest.

So I do not think that there is a right answer here that I could prove. Arrow’s theorem tells you that you have to pay. It lets you choose with what.

The ballots are from [PrefLib](https://preflib.github.io/PrefLib-Jekyll/dataset/00005) and come from Jeffrey O’Neill’s OpenSTV. I counted them myself. Written with AI assistance (Claude), December 2026.

</article>
