---
layout: academic
title: 28,800 bath toys
description: In 1992 a container of bath toys fell into the Pacific. Let them go again on a map made from thousands of real drifting buoys and see where the sea takes them.
short: "In 1992 a container of bath toys fell into the Pacific. See where the sea takes them."
lead: In 1992 a container of plastic ducks fell into the Pacific. The paths of real buoys can tell us where they went, almost.
topic: Markov chains · Real ocean buoys
demo: ducks
order: 0.94
figure: ducks
color: blue
math: true
story: true
---

<section class="story" data-for="ducks-demo" aria-label="The story">
  <ol>
    <li data-do="click [data-start='spill'];set steps 0">
      <h2>Overboard</h2>
      <p>On 10 January 1992 a storm in the North Pacific washes twelve containers off the ship Ever Laurel. One of them comes open. It holds 28,800 plastic toys for the bath, which are ducks, beavers, frogs and turtles, and all of them float.</p>
    </li>
    <li data-do="click [data-start='spill'];slide steps 0 62">
      <h2>Sitka</h2>
      <p>In November somebody who combs the beach near Sitka in Alaska finds ten of them. For Curtis Ebbesmeyer and James Ingraham, who study how the sea moves, the accident is a gift. Nobody would be allowed to throw 28,800 floats into the ocean for science.</p>
    </li>
    <li data-do="click [data-start='spill'];set steps 62">
      <h2>Ask the buoys</h2>
      <p>This map is made of real buoys that send their position home by satellite. For every patch of sea it knows where the buoys that were there had gone five days later. Repeat that 62 times and ten months have passed. There is not one toy at Sitka. The real ones were faster. The buoys are built to hang on a sea anchor 15 metres down, and a duck sits on top of the water and catches the wind.</p>
    </li>
    <li data-do="click [data-start='spill'];slide steps 62 219">
      <h2>The first to arrive</h2>
      <p>Wait a little longer. After two years 7% of the toys on the map have been near Sitka, and after three years 19%. The water splits when it reaches America. Some goes north to Alaska, and the rest turns south.</p>
    </li>
    <li data-do="click [data-start='spill'];slide steps 219 730">
      <h2>The middle of the wheel</h2>
      <p>The currents of the North Pacific go round in a wheel, and the middle is slow. Whatever gets there stays for a long time. Ten years after the spill half of the toys on the map are there. The place is better known as the Great Pacific Garbage Patch.</p>
    </li>
    <li data-do="click [data-start='even'];slide steps 0 730">
      <h2>Start anywhere</h2>
      <p>Now forget the ship and scatter the toys evenly over all the oceans. They go to the same few places. The five circles cover a ninth of the sea, and after ten years they hold two fifths of the toys. A garbage patch does not care where the garbage came from.</p>
    </li>
    <li data-do="click [data-start='spill'];set steps 730">
      <h2>Still out there</h2>
      <p>By August 1993 about 400 of the toys had been found. That leaves more than 28,000. Tap the map to drop yours.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="ducks-demo" data-base="{{ '/assets/profile/data/' | relative_url }}">
  <div class="demo-controls">
    <div class="demo-seg" role="group" aria-label="Where the toys start">
      <button type="button" class="is-on" aria-pressed="true" data-start="spill">The spill of 1992</button>
      <button type="button" aria-pressed="false" data-start="even">All over the sea</button>
    </div>
    <label>Time <input aria-label="Time since the start, in steps of five days" type="range" min="0" max="730" step="1" value="0" data-role="steps" /> <span class="v" data-role="steps-out">0 days</span></label>
    <div class="demo-seg"><button type="button" data-role="play">Let it drift</button></div>
  </div>
  <canvas data-role="map" height="330" style="touch-action: pan-y" role="img" aria-label="Map of the oceans with the number of toys in each patch of sea"></canvas>
  <p class="demo-caption">The stronger the colour, the more toys. The scale goes from a tenth of a toy to 300 toys in a patch of about 12,000 km². Tap the sea to let them go somewhere else.</p>
  <div class="demo-readout">
    <div><span class="k">have been within 300 km of Sitka</span><span class="v" data-role="visited">–</span></div>
    <div><span class="k">are in one of the five garbage patches</span><span class="v" data-role="inside">–</span></div>
  </div>
  <p class="demo-caption" data-role="status" aria-live="polite">Loading the buoys.</p>
</div>

<div class="explanation" markdown="1">

## A map that is a matrix

The sea is cut into 26,483 cells, hexagons of about 12,000 km². Take all the buoys that were ever in cell $$i$$, look where each one is five days later, and call $$P_{ij}$$ the share that is in cell $$j$$. This uses about 39 million positions. If $$\mu_n(i)$$ is the share of toys in cell $$i$$ after $$n$$ steps, then

$$
\mu_{n+1}(j) = \sum_i \mu_n(i)\,P_{ij},
$$

or $$\mu_n = \mu_0 P^n$$ in matrix form.

{% include fig.liquid name="du-row" alt="Where buoys from one cell are five days later" caption="One row of the matrix. A buoy was seen 3,170 times in the marked cell, off the east coast of the United States. Five days later it was still there 27% of the time. The rest is spread over 29 other cells." %}

The toys form a Markov chain. The next step depends on where a toy is and not on how it got there. Your browser does this multiplication 730 times for ten years.

## Why the start is forgotten

I kept only cells that can all be reached from one another, and a buoy can also stay where it is. For a finite chain like that there is exactly one distribution with $$\pi = \pi P$$, and $$\mu_0 P^n \to \pi$$ from every start $$\mu_0$$.

But the theorem does not say how long it takes. After ten years 99% of the toys from the spill are still in the Pacific. A set $$A$$ like that is called _almost invariant_, since hardly anything leaves it in one step. The five patches belong to this part of the story. They appear within a few years, long before the oceans have mixed with each other.

{% include fig.liquid name="du-forget" alt="Share of the toys in the Pacific and in the patch over a thousand years" caption="The same chain, run for a thousand years. The patch between Hawaii and California takes in more than half of the toys within two years and holds about that many for decades. The Pacific as a whole leaks so slowly that half of the toys are still in it after almost 300 years." %}

## What the map gets wrong

It was too slow for the real toys, and the anchor is only one reason. The chain has no seasons and no storms, and it does not know what year it is. Nothing ever washes up on a beach for good. In a few narrow seas, for example between Australia and New Guinea, and near the Arctic ice, the toys pile up in single cells. There are fewer buoys there, and one that ran aground would look like still water, so I would not believe those spots. I used only cells with at least 100 observations. To make the file small enough for a web page, I rounded the chances and dropped those under 0.4%, which moves about 2% of the toys to other cells.

{% include fig.liquid name="du-few" alt="How many observations there are in each cell" caption="How many observations each cell has, darker for more. The brown cells have fewer than 100 and are not used." %}

## Sources

The table comes from the package [DriftMLP](https://github.com/MikeOMa/DriftMLP) by Michael O’Malley and his coauthors ([paper](https://arxiv.org/abs/2002.07774)), who built it from the buoys of NOAA’s [Global Drifter Program](https://www.aoml.noaa.gov/phod/gdp/). The coastline is from [Natural Earth](https://www.naturalearthdata.com/). The story follows [Scientific American](https://www.scientificamerican.com/blog/guest-blog/how-does-a-floating-plastic-duckie-end-up-where-it-does/) and [Wikipedia](https://en.wikipedia.org/wiki/Friendly_Floatees_spill).

</div>
