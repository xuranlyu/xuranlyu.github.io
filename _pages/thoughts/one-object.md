---
layout: academic
title: The path is already there
permalink: /thoughts/one-object/
description: Is a Brownian path a point that moves, or one finished object? Lévy’s construction, the last zero, and what a filtration is.
math: true
---

<style>
  .essay { max-width: 46rem; padding-bottom: var(--section); }
  .essay h2 { font-size: clamp(1.45rem, 2.2vw, 1.7rem); margin-top: 2.6rem; }
  .essay h2 + p { margin-top: 0.9rem; }
  .essay mjx-container[display="true"] { overflow-x: auto; overflow-y: hidden; max-width: 100%; padding-block: 0.2rem; }
</style>

<header class="page-head">
  <h1>The path is already there</h1>
  <p>Is a Brownian path a point that moves, or is it one finished object?</p>
</header>

<article class="essay ruled" markdown="1">

Everybody who learns about Brownian motion is told to imagine a small grain that is pushed around. At each moment it has a place, and then it takes the next step. The path is something that is being made.

I think that this picture is wrong, or at least that it is about something else. The path is one object, and it is complete.

## What the definition says

A Brownian motion on $$[0,1]$$ is a map from a probability space $$\Omega$$ into the space $$C[0,1]$$ of continuous functions. You choose one $$\omega$$, once. What you get is not a first step. It is a whole function

$$
t\longmapsto B_t(\omega),\qquad 0\le t\le 1,
$$

with its end, its maximum and all of its zeros. Wiener measure is a measure on functions. Nothing in it moves.

## You can build it without going forward

{% include fig.liquid name="pa-build" alt="Four stages of a Brownian path, first the end point, then the middle, then more and more points between" caption="Lévy’s construction. First you choose where the path ends, then where it is in the middle, then at the quarters and the eighths." %}

Paul Lévy built the path in another order. Let $$Z_0,Z_1,Z_2,\dots$$ be independent standard normal variables. Put

$$
B_1=Z_0,\qquad B_{1/2}=\tfrac12B_1+\tfrac12Z_1,
$$

and go on like this between any two neighbours, each time with a smaller correction. The corrections add up to a continuous function, and it has exactly the law of Brownian motion. In this construction the end is there before the middle. The path does not get longer. It gets sharper, everywhere at once.

So the order in which you make the numbers is not part of the path. The step by step picture is one way to list them.

## What grows is what you know

Then what is the movement that everybody talks about? It has a name in the theory. It is the filtration, the family $$(\mathcal F_t)$$, where $$\mathcal F_t$$ contains the events that you can decide if you have seen the path up to time $$t$$. This does grow. It is a statement about a person who watches.

{% include fig.liquid name="pa-last" alt="A Brownian path with its last zero marked, and the part after it in grey" caption="The brown point is the last zero before time 1. It is there when the path gets to it, but at that time nobody can know that it is the last one." %}

The last zero shows the difference. Let $$g$$ be the last time before 1 at which the path is zero. It is a definite number for every path, and its law is known,

$$
\mathbb P(g\le t)=\frac2\pi\arcsin\sqrt t.
$$

But $$g$$ is not a stopping time. When the path is there, whether this is the last zero depends on everything that comes after. The fact belongs to the path. The knowledge comes later. If the path were only a point and its past, there would be no such fact at that moment.

## What this does not show

It is still a model. Somebody who believes that the future does not exist yet can use all of this mathematics. He will say that the filtration is the real thing, a world that grows, and that $$\Omega$$ is only bookkeeping about what may come. No theorem decides between us. Both of us compute the same numbers.

I prefer the complete object because it needs less. There is one function, and what somebody knows at time $$t$$ is its restriction to $$[0,t]$$. In the other picture you need a new world at every moment and something that turns one into the next. And I am [a platonist about mathematics](/thoughts/found-not-made/) anyway. I do not think that the end of the path waits for anybody to get there.

Written with AI assistance (Claude), December 2026.

</article>
