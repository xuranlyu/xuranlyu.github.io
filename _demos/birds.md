---
layout: academic
title: The bird that nobody can beat
description: Two kinds of birds share one island and the same food. They differ only in how they move. The lazy beat the restless, the greedy starve on the hilltops, and one rule beats all the others. Draw the island yourself and try to win.
short: "Two kinds of birds share one island and the same food. They differ only in how they move."
lead: Two kinds of birds live on one island. They eat the same food and have the same number of chicks. They differ only in how they move. Which of them will be left after a thousand years? Chris Cosner has worked on this question for a long time, together with Robert Stephen Cantrell and Yuan Lou.
topic: Partial differential equations · Ecology
demo: birds
order: 1.84
figure: birds
color: green
math: true
story: true
---

<section class="story" data-for="birds-demo" aria-label="The story">
  <ol>
    <li data-do="set blue-d -2; set blue-a 1; set brown-d -2; set brown-a 1; click [data-land=bread]">
      <h2>Cambridge, winter 1979</h2>
      <p>David Harper stands at the pond of the botanic garden with a bag of bread. Another person stands twenty metres away, and there are 33 ducks. Both throw one piece at a time. If one of them throws twice as much, he should get twice as many ducks, 22 against 11, because then every duck eats the same and none has a reason to swim over. The counts come close to this in about 80 seconds. Ecologists call it the ideal free distribution.</p>
    </li>
    <li data-do="set blue-d -2.7; set blue-a 0; set brown-d -1.3; set brown-a 0; click [data-land=hills]">
      <h2>The lazy win</h2>
      <p>Now an island. The green line is the food, and there are two kinds of birds that fly around without looking. The blue ones hardly move, and the brown ones roam. The brown ones lose, every time. Whoever sits in a good place and flies off at random comes to a worse one, most of the time.</p>
    </li>
    <li data-do="set blue-d -2.4; set blue-a 0; set brown-d 0; set brown-a 0; click [data-land=hills]">
      <h2>More birds than food</h2>
      <p>Look at the curves below the island. The blue one climbs over the line of the food. There are six percent more birds than the island can feed, and it stays like this. They live in the wrong places, too many in the valleys and too few on the hills, and still they are more. Yuan Lou proved in 2006 that this always happens when birds wander like that.</p>
    </li>
    <li data-do="set blue-d -2; set blue-a 0; set brown-d -2; set brown-a 4; click [data-land=hills]">
      <h2>Too greedy</h2>
      <p>So you should follow the food. The brown birds do that, with all their force. They all sit on the two hilltops, where there is not enough for so many, and leave the valleys to the blue ones, who do not look at all. In 2007 Cantrell, Cosner and Lou showed that the two can live next to each other for ever.</p>
    </li>
    <li data-do="set blue-d -2; set blue-a 1; set brown-d -2; set brown-a 0; click [data-land=hills]">
      <h2>Miami, 2010</h2>
      <p>There is a right amount, and here it is called nose 1. Birds with this nose settle down exactly like the food, so that no place is better than another. Cantrell, Cosner and Lou show that nobody with a slightly different nose can get in, and they guess that nobody at all can. Two years later this is a theorem, by Isabel Averill, Yuan Lou and Dan Munther. Whoever comes to this island finds that everything has been eaten.</p>
    </li>
    <li data-do="set blue-d -2; set blue-a 1; set brown-d -2; set brown-a 2; click [data-land=many]">
      <h2>Your turn</h2>
      <p>The blue birds have nose 1. Draw an island with your finger, and give the brown birds any wandering and any nose that you like. You can hold out for a long time. You cannot win.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="birds-demo">
  <div class="demo-controls">
    <div class="demo-seg small-words" role="group" aria-label="Island">
      <button type="button" data-land="hills">Two hills</button><button type="button" data-land="bread">Bread</button><button type="button" data-land="slope">Slope</button><button type="button" data-land="many">Many hills</button>
    </div>
    <div class="demo-seg small-words">
      <button type="button" data-role="play">Pause</button><button type="button" data-role="again">Again</button><button type="button" data-role="invade">Send a few of the rare kind</button>
    </div>
  </div>
  <canvas data-role="island" role="img" aria-label="An island from the side. The green line is the food in each place, the blue and brown areas are the two kinds of birds. Below, the birds from above. Drag to draw the food."></canvas>
  <p class="demo-caption bi-caption" data-role="caption"></p>
  <div class="bi-kinds">
    <fieldset class="blue">
      <legend>Blue birds</legend>
      <label>Wandering <input type="range" min="-4" max="0" step="0.1" value="-2" data-role="blue-d"> <span class="v" data-role="blue-d-out">0.010</span></label>
      <label>Nose <input type="range" min="0" max="5" step="0.1" value="1" data-role="blue-a"> <span class="v" data-role="blue-a-out">1.0</span></label>
    </fieldset>
    <fieldset class="brown">
      <legend>Brown birds</legend>
      <label>Wandering <input type="range" min="-4" max="0" step="0.1" value="-2" data-role="brown-d"> <span class="v" data-role="brown-d-out">0.010</span></label>
      <label>Nose <input type="range" min="0" max="5" step="0.1" value="0" data-role="brown-a"> <span class="v" data-role="brown-a-out">none</span></label>
    </fieldset>
  </div>
  <canvas data-role="chart" role="img" aria-label="The two populations over time, compared with the food"></canvas>
  <div class="demo-readout">
    <div><span class="k">blue share</span><span class="v" data-role="blue-share">50%</span></div>
    <div><span class="k">brown share</span><span class="v" data-role="brown-share">50%</span></div>
    <div><span class="k">all birds, food = 100%</span><span class="v" data-role="birds">100%</span></div>
    <div><span class="k">the number E</span><span class="v" data-role="score">0</span></div>
  </div>
</div>

<style>
  #birds-demo canvas[data-role="chart"] { cursor: default; touch-action: auto; }
  .bi-caption { min-height: 3.2em; margin-bottom: 0.9rem; }
  .bi-kinds { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); gap: 0.6rem 2.4rem; margin-bottom: 1.2rem; font-size: 0.94rem; }
  .bi-kinds fieldset { min-width: 0; margin: 0; padding: 0.5rem 0 0; border: 0; border-top: 3px solid var(--accent); }
  .bi-kinds .brown { border-color: var(--clay); }
  .bi-kinds legend { float: left; width: 100%; padding: 0; font-weight: 600; color: var(--accent); }
  .bi-kinds .brown legend { color: var(--clay); }
  .bi-kinds .brown input { accent-color: var(--clay); }
  .bi-kinds label { display: grid; grid-template-columns: 5.6rem minmax(0, 1fr) 3.4rem; gap: 0.6rem; align-items: center; clear: both; font-variant-numeric: tabular-nums; }
  #birds-demo .demo-readout { grid-template-columns: repeat(auto-fit, minmax(min(150px, 45%), 1fr)); }
  .explanation ul { margin-block: 0.8rem 1.3rem; }
  .explanation .rule { margin: 1.4rem 0; padding-left: 1.1rem; border-left: 3px solid var(--line); color: var(--ink); }
</style>

<div class="explanation" markdown="1">

## Two equations

Let $$\Omega$$ be the island, and let $$m(x)>0$$ be the number of birds that the place $$x$$ can feed. Let $$u(x,t)$$ and $$v(x,t)$$ be the densities of the two kinds. Then

$$
\begin{aligned}
u_t&=d\,\nabla\!\cdot(\nabla u-a\,u\,\nabla\ln m)+u\,(m-u-v),\\
v_t&=e\,\nabla\!\cdot(\nabla v-b\,v\,\nabla\ln m)+v\,(m-u-v),
\end{aligned}
$$

and nobody leaves the island. The last terms are the same for both. Where there are fewer birds than food their number grows, and where there are more it falls. The first terms are the movement. The number $$d$$ says how much the birds wander at random, and $$a$$ says how strongly they are pulled to where the food is. I call $$a$$ the nose. For $$a=0$$ it is a random walk.

If a kind is alone, it settles down to a shape that depends on its nose.

{% include fig.liquid name="bi-noses" alt="The same island three times, with the birds spread too evenly, exactly like the food, and too much on the hilltops" caption="One kind alone on the island, with wandering 0.01. Only with nose 1 do the birds match the food." %}

Why 1? You can write the movement as

$$
\nabla\!\cdot(\nabla u-u\,\nabla\ln m)=\nabla\!\cdot\Big(m\,\nabla\frac um\Big).
$$

This is zero if $$u=m$$. Then as many birds arrive at every place as leave it, and as many are born as die.

## Why nobody can beat it

This is the part I like best, because it fits into a few lines. Let the blue birds have nose 1. Look at the number

$$
E(t)=\int_\Omega\Big(u-m-m\ln\frac um+v\Big)\,dx .
$$

It is never negative, because $$s-1-\ln s\ge0$$ for all $$s>0$$. How does it change?

**The brown birds move.** They only change places, so their total number stays the same, however they do it. This gives 0.

**The blue birds move.** Integrate by parts, with $$w=u/m$$. This gives

$$
d\int_\Omega\Big(1-\frac1w\Big)\nabla\!\cdot(m\nabla w)\,dx=-d\int_\Omega m\,\frac{\lvert\nabla w\rvert^2}{w^2}\,dx\le0 .
$$

**They eat and have chicks.** This gives

$$
\int_\Omega(u-m)(m-u-v)\,dx+\int_\Omega v\,(m-u-v)\,dx=-\int_\Omega(m-u-v)^2\,dx\le0 .
$$

So $$E$$ always goes down. It can only stand still if $$u/m$$ is constant and $$u+v=m$$ everywhere. Then the brown birds are spread like the food as well. If their way of moving cannot keep that up, there are none of them left.

{% include fig.liquid name="bi-score" alt="Four falling curves" caption="The number E for blue birds with nose 1 against four kinds of brown ones. It falls slowly at the end. The last few brown birds hold out for a very long time." %}

Look at what was used about the brown birds. It is only that moving does not change their number. They may have any nose and wander as much as they like. This $$E$$ is in a paper that Cantrell, Cosner and Lou wrote with Daniel Ryan in 2012, for birds that jump over long distances.

## Who gets in

And if the birds on the island do not have nose 1? Let them settle down, and then send a few newcomers with another nose. I tried 2,500 pairs on the island with two hills, with the same wandering for both.

{% include fig.liquid name="bi-who" alt="A square of all pairs of noses. Newcomers get in if their nose is on the same side as the number one" caption="Brown means that the newcomers become more. The blue line is nose 1. Nobody gets in there." %}

On this island it is the same rule every time. Seen from the birds that live there, the newcomers have to be on the side where 1 is. If all have too little nose, more is better, and if all have too much, less is better. And if one kind has too little and the other too much, each of them can get into the island of the other. So neither can push the other out, and they share. Cantrell, Cosner and Lou proved this in 2010 for an interval on which the food only goes up. It is not like this on every island. Averill, Lou and Munther found food for which small steps do not always lead to 1.

Where it does work, a rule of behaviour comes out of evolution, step by step, without any bird knowing about it.

## Why the lazy win

Let both kinds have no nose, and let the blue ones be alone, with density $$u$$. A few brown birds with wandering $$e$$ grow at the rate

$$
\sigma(e)=\max_\psi\frac{\int_\Omega(m-u)\,\psi^2\,dx-e\int_\Omega\lvert\nabla\psi\rvert^2\,dx}{\int_\Omega\psi^2\,dx}.
$$

For $$e=d$$ this is 0, and the maximum is at $$\psi=u$$, because the blue birds are in balance. If you make $$e$$ smaller, the fraction becomes larger for every $$\psi$$ that is not constant. So a kind that wanders less always gets in. Alan Hastings found this in 1983, and in 1998 Jack Dockery, Vivian Hutson, Konstantin Mischaikow and Mark Pernarowski proved that the slower kind takes the whole island.

## More birds than food

For one kind without a nose, the density in the end solves $$d\Delta u+u(m-u)=0$$. Divide by $$u$$ and integrate. This gives

$$
\int_\Omega u\,dx-\int_\Omega m\,dx=d\int_\Omega\frac{\lvert\nabla u\rvert^2}{u^2}\,dx>0 .
$$

{% include fig.liquid name="bi-total" alt="The number of birds against wandering, a hump that is six percent above the food" caption="All birds on the island with two hills, for one kind without a nose." %}

The birds with nose 1 are fewer, exactly as many as the food allows. They win anyway.

## Back to the ducks

{% include fig.liquid name="bi-ducks" alt="Ranges of the number of ducks, 10 to 23 around 16.5 and 8 to 13 around 11" caption="Harper’s first experiment, 29 trials with the same bread at both places and 24 with twice as much at one of them. The bars go from the smallest to the largest number, and brown is the prediction." %}

On average the theory is right. For the single duck it is not. In another series Harper wrote down who got the bread, and six of the 33 ducks took 59 percent of it.

The model leaves out more than that. In my equations the food stays where it is. If it moves with the seasons, a bird that only looks at the place where it is cannot always match it. Cantrell, Cosner and King-Yeung Lam showed in 2021 what it would have to know in addition.

## Who found this

Chris Cosner is a professor of mathematics at the University of Miami, where I studied. You can think of the birds as white ibises, the bird of the university. There is one [on my first page]({{ '/' | relative_url }}).

- D. G. C. Harper, [Competitive foraging in mallards: “ideal free” ducks](https://arielrubinstein.org/gtzoo/harper.pdf), 1982
- S. D. Fretwell and H. L. Lucas, _On territorial behavior and other factors influencing habitat distribution in birds_, 1970
- A. Hastings, _Can spatial variation alone lead to selection for dispersal?_, 1983
- J. Dockery, V. Hutson, K. Mischaikow and M. Pernarowski, [The evolution of slow dispersal rates: a reaction diffusion model](https://doi.org/10.1007/s002850050120), 1998
- Y. Lou, _On the effects of migration and spatial heterogeneity on single and multiple species_, 2006
- R. S. Cantrell, C. Cosner and Y. Lou, _Advection-mediated coexistence of competing species_, 2007
- R. S. Cantrell, C. Cosner and Y. Lou, [Evolution of dispersal and the ideal free distribution](https://doi.org/10.3934/mbe.2010.7.17), 2010
- I. Averill, Y. Lou and D. Munther, [On several conjectures from evolution of dispersal](https://doi.org/10.1080/17513758.2010.529169), 2012
- R. S. Cantrell, C. Cosner, Y. Lou and D. Ryan, _Evolutionary stability of ideal free dispersal strategies: a nonlocal dispersal model_, 2012
- C. Cosner, [Reaction-diffusion-advection models for the effects and evolution of dispersal](http://ims.ruc.edu.cn/upfile/file/20160529/survey-Cosner-6-24-2013.pdf), a survey from 2013
- R. S. Cantrell, C. Cosner and K.-Y. Lam, [Ideal free dispersal under general spatial heterogeneity and time periodicity](https://arxiv.org/abs/2007.01341), 2021

December 2026.

</div>
