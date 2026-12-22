---
layout: academic
title: Five brews, one rule
permalink: /thoughts/coffee/
description: Why espresso takes half a minute and cold brew takes a night. A short piece on coffee and the heat equation.
math: true
---

<style>
  .essay { max-width: 46rem; padding-bottom: var(--section); }
  .essay h2 { font-size: clamp(1.45rem, 2.2vw, 1.7rem); margin-top: 2.6rem; }
  .essay h2 + p { margin-top: 0.9rem; }
  .essay mjx-container[display="true"] { overflow-x: auto; overflow-y: hidden; max-width: 100%; padding-block: 0.2rem; }
</style>

<header class="page-head">
  <h1>Five brews, one rule</h1>
  <p>Espresso takes half a minute and cold brew takes a night. It is the same problem.</p>
</header>

<article class="essay ruled" markdown="1">

At home I use a Nespresso machine and mostly make lattes, so I am in no position to lecture anybody about coffee. But I like that there are so many ways to do one simple thing. You put ground beans in water and wait. How long you have to wait is a question about the heat equation.

## Inside a grain

Think of a grain as a ball of radius $$R$$. Caffeine moves through it by diffusion, and at the surface the water carries it away. So the concentration $$c$$ solves

$$
\partial_tc=D\,\Delta c\ \text{ in the ball},\qquad c=0\ \text{ on its surface},\qquad c=1\ \text{ at the start}.
$$

This is the heat equation, and the ball has a list of patterns for it. Each pattern fades at its own rate. After a short while only the slowest one matters, and it fades like $$e^{-\pi^2Dt/R^2}$$.

{% include fig.liquid name="co-grain" alt="Cross-sections of a grain at four times, getting paler from the outside" caption="A grain one millimetre across in water at 80 °C, computed from this equation. The outside is empty at once. The middle takes minutes." %}

Time only appears together with $$R^2$$. If a grain is twice as wide, everything takes four times as long. You can check this against real measurements. A group in South Africa measured how fast caffeine leaves grains with a radius of 0.925 mm. An older experiment in another laboratory had used grains of 0.51 mm. [They multiplied the old rate by the ratio of the squares](https://pages.uoregon.edu/chendon/coffee_literature/old_literature/1999%20J.%20Sci.%20Food%20Agric.,%20Mineral%20extraction%20from%20coffee.pdf) and it came out within about 10% of the new one.

## All the ways to make a cup

{% include fig.liquid name="co-rule" alt="Grain size against brewing time for five brews, with a line for hot and one for cold water" caption="Five brews, with the usual size of the grains and the usual time. The brown line shows when half of the caffeine has left a grain in water at 80 °C. The blue line is the same at 20 °C." %}

Espresso, pour-over and French press look very different, and each of them waits about ten times as long as it takes for half to come out. A finer grind and a shorter time are the same decision. Turkish coffee does not play this game. Its grains are so small that they are empty almost at once, and they stay in the cup.

Cold brew is coarse and cold. In the measurements that I used for the blue line, diffusion slows down so much in cold water that everything takes about 65 times as long. I had to extend them a little beyond the range where they were made, so do not trust the second digit. But ten times the half-time is now about eight hours, and that is a night.

## What the rule does not know

Caffeine is one substance, and coffee has hundreds. People say that the sour ones come out early and the bitter ones late, so when you stop also decides how it tastes. A group in California brewed drip coffee at 87, 90 and 93 °C and changed the grind until the strength and the share of the bean in the cup were the same. The tasters [could hardly tell the temperatures apart](https://www.nature.com/articles/s41598-020-73341-4). The way that you got there did not matter much, only where you stopped.

That is what I like about it. There are five rituals with their own pots and their own opinions, and under all of them is a ball that loses heat.

The grain sizes are from the [Honest Coffee Guide](https://honestcoffeeguide.com/guides/coffee-grind-size-chart/), and the times are the ones that people commonly recommend. The effect of temperature is from [a Brazilian study](https://repositorio.unesp.br/entities/publication/d83211f4-e442-4908-99e1-fb3cb6285b71). Real grains are not balls, and a real grinder makes all sizes at once. Written with AI assistance (Claude), December 2026.

</article>
