---
layout: academic
title: Found, not made
permalink: /thoughts/found-not-made/
description: Why I am a platonist about mathematics, in five pictures.
---

<style>
  .essay { max-width: 46rem; padding-bottom: var(--section); }
  .essay h2 { font-size: clamp(1.45rem, 2.2vw, 1.7rem); margin-top: 2.6rem; }
  .essay h2 + p { margin-top: 0.9rem; }
</style>

<header class="page-head">
  <h1>Found, not made</h1>
  <p>I am a platonist about mathematics. Here is what I mean, in five pictures.</p>
</header>

<article class="essay ruled" markdown="1">

I think that mathematical objects exist whether or not anybody thinks of them. They are not in space and they have no date of birth. We find out about them, the way we find out about anything else that does not depend on us.

{% include fig.liquid name="pl-worlds" alt="Many small mathematical objects above, pictures of the physical world and a brain below, joined in a loop by three arrows" caption="The loop is Roger Penrose’s idea. The objects in blue are the ones that the demos on this site needed: waves, harmonics on a sphere, orbits, Markov chains. The dots at the edge stand for everything that nobody has found yet. The four pictures from the physical world and the brain are made from real data." %}

## There are five, and nobody decided it

Build a convex solid from equal regular polygons, with the same number of them at every corner. You get these five and no others. Euclid’s _Elements_ ends with the proof. In four dimensions there are six such figures, and in every dimension above that there are only three. If we had made this up, we would have made up something tidier.

{% include fig.liquid name="pl-shadows" alt="Five regular solids with their shadows below, and the shadow of a sixth figure that needs four dimensions" caption="The five regular solids and the shadows that they throw on a wall. The 24-cell is one of the six in four dimensions, and it has no relative among the five. I can only show you its shadow, but we know as much about it as about the cube." %}

## The same numbers in three scripts

Each number is the sum of the two above it. Al-Karajī had this triangle around the year 1000, and Jia Xian had it in the eleventh century. We know about Jia Xian because Yang Hui explained his method in 1261. Pascal wrote his treatise about it in 1654. The scripts are different and so were the reasons, but nobody had a choice about the numbers.

{% include fig.liquid name="pl-triangle" alt="The arithmetic triangle in Arabic, Chinese and European numerals" caption="The first seven rows in the numerals of each place. I set them from the numbers. They are not copies of the old pages." %}

## π keeps turning up

There is no circle in any of these four problems.

{% include fig.liquid name="pl-pi" alt="Four small pictures: a grid of number pairs, a bell curve, two sliding blocks and paths of coin tosses, each with a number close to pi" caption="Pick two whole numbers at random. The chance that they have no common factor is 6/π², and all pairs up to 3000 give 3.1413. Add up the bell curve in steps of one half, square the sum, and you have π to more digits than fit here. Let a heavy block slide into a light one in front of a wall and <a href='https://www.maths.tcd.ie/~lebed/Galperin.%20Playing%20pool%20with%20pi.pdf'>count the hits</a>. If it is 1, 100, 10,000 and a million times as heavy, there are 3, 31, 314 and 3141. The last number comes from how far you are from even, on average, after ten thousand tosses of a coin." %}

## Two roads to one curve

In 1972 Hugh Montgomery [told Freeman Dyson over tea](https://www.ias.edu/about/publications/ias-letter/articles/2013-spring/primes-random-matrices) how the zeros of the zeta function are spaced. Dyson knew the formula. It was the one for the eigenvalues of large random matrices, which physicists used for the energy levels of heavy nuclei. The zeros know where the primes are. The matrices were made for physics. Nobody has proved why the two should agree.

{% include fig.liquid name="pl-twice" alt="Histogram of gaps between zeta zeros with the curve for random matrices on top" caption="The bars are 99,999 gaps between zeros, and the line is 35,760 gaps between eigenvalues of matrices that I filled at random. They are close but not equal. <a href='https://www.ams.org/journals/mcom/1987-48-177/S0025-5718-1987-0866115-0/'>Odlyzko found</a> that the agreement gets better further up." %}

## What I cannot answer

If mathematical objects are not in space and time, how do we come to know about them? Paul Benacerraf [asked this in 1973](https://iep.utm.edu/benacerraf-problem-of-mathematical-truth-and-knowledge/), and I do not have a good answer. People who think that we invent mathematics have the opposite problem. It is easy for them to say how we know it, and hard to say why the last two pictures come out as they do. I prefer my problem to theirs. In [Was it true in October?]({{ '/thoughts/true-in-october/' | relative_url }}) I try this out on a theorem that is a few weeks old.

The three worlds are in the first chapter of Penrose’s _The Road to Reality_. The figures were computed and drawn with Claude. December 2026.

</article>
