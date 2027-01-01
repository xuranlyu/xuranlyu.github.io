---
layout: academic
title: A ball inside the ball
description: Real readings of a 1929 earthquake, and the woman in Copenhagen who found the inner core of the Earth in them. Set the size of the core and see if the times fit.
short: "Find the inner core of the Earth in real readings of a 1929 earthquake."
lead: In 1929 eight stations recorded an earthquake that should have passed them by. One woman in Copenhagen wanted to know why.
topic: Inverse problems · Real 1929 readings
demo: quake
order: 0.91
figure: quake
color: clay
math: true
story: true
---

<section class="story" data-for="quake-demo" aria-label="The story">
  <ol>
    <li data-do="set radius 0;slide minutes 0 21">
      <h2>17 June 1929</h2>
      <p>At 10:17 in the morning an earthquake hits the country around Murchison in New Zealand. The waves do not stay there. They run down through the Earth, and twenty minutes later needles are moving in Europe, on the other side of the planet.</p>
    </li>
    <li data-do="set radius 0;set minutes 21">
      <h2>The shadow</h2>
      <p>Everybody knows what the Earth looks like inside. There is rock, and below 2,900 km there is a core of liquid. The liquid slows the waves down and bends them inward, as a lens does. So there is a ring around the planet where nothing should arrive. It starts 100° away from the earthquake and ends at 145°.</p>
    </li>
    <li data-do="set radius 0;set minutes 21">
      <h2>Eight needles move</h2>
      <p>But something does arrive. Baku has it, and so have Sverdlovsk, Tashkent, Samarkand, Ottawa, New York and two more. The usual excuse is that waves can creep around a corner, and that these must have crept. Most people leave it at that.</p>
    </li>
    <li data-do="set radius 0;set minutes 21">
      <h2>Oatmeal boxes</h2>
      <p>Inge Lehmann does not. She looks after Denmark’s seismographs, and she once called herself the only Danish seismologist. A young relative remembered finding her in the garden on a Sunday, at a big table covered with cardboard oatmeal boxes. In the boxes were cards, and on the cards were earthquakes and the times of their waves. She was asking what had to be down there for the times to come out right.</p>
    </li>
    <li data-do="slide radius 0 1220">
      <h2>A ball inside the ball</h2>
      <p>Put a smaller ball inside the core, one where the waves run faster. Some of them bounce off it, some are bent by it, and they come up in the middle of the shadow. Now find its size. If the ball is too small, the waves come too late. If it is too big, they come too early.</p>
    </li>
    <li data-do="set radius 1220">
      <h2>P′</h2>
      <p>Her paper comes out in 1936, and its whole title is P′. She puts the radius of the ball at 1,400 km. Harold Jeffreys, who had argued for the liquid core, needs three more years to be convinced. On this page the same earthquake gives 1,220 km, and so do the books today. Inge Lehmann lived to be 104. The last thing she wrote about her science ends by saying that the last word has probably not been said.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="quake-demo" data-base="{{ '/assets/profile/data/' | relative_url }}">
  <div class="demo-controls">
    <label style="white-space: nowrap">Inner core <input aria-label="Radius of the inner core in kilometres" type="range" min="0" max="2000" step="20" value="0" style="width: min(38vw, 210px)" data-role="radius" /> <span class="v" style="white-space: nowrap" data-role="radius-out">none</span></label>
    <label>Time <input aria-label="Minutes after the earthquake" type="range" min="0" max="21" step="0.1" value="21" data-role="minutes" /> <span class="v" data-role="minutes-out">21 min</span></label>
  </div>
  <canvas data-role="globe" height="440" style="touch-action: pan-y; cursor: default" role="img" aria-label="A cut through the Earth with the paths of the earthquake waves, without an inner core on the left and with the chosen one on the right"></canvas>
  <p class="demo-caption">The Earth cut in half. On the left the core is one ball of liquid, and on the right it has the inner core you choose. The large dots are the eight stations in the shadow.</p>
  <canvas data-role="times" height="270" style="touch-action: pan-y; cursor: default" role="img" aria-label="Arrival times of the core waves against distance, measured and computed"></canvas>
  <p class="demo-caption">When the waves arrived, in minutes and seconds, against the distance from the earthquake. The dots were read off seismographs in 1929. The lines are computed.</p>
  <canvas data-role="valley" height="130" style="touch-action: pan-y; cursor: default" role="img" aria-label="Average miss for every radius of the inner core"></canvas>
  <p class="demo-caption">How far the computed times are from the readings, on average, for every size of the inner core.</p>
  <div class="demo-readout">
    <div><span class="k">readings with no explanation</span><span class="v" data-role="lost">–</span></div>
    <div><span class="k">average miss of the others</span><span class="v" data-role="miss">–</span></div>
    <div><span class="k">nearest that a core wave comes up</span><span class="v" data-role="reach">–</span></div>
  </div>
  <p class="demo-caption" data-role="status" aria-live="polite">Loading the readings.</p>
</div>

<div class="explanation" markdown="1">

## One number per ray

If the speed $$v$$ of a wave depends only on the depth, Snell’s law says that one number stays the same along the whole ray:

$$
p = \frac{r \sin\theta}{v(r)},
$$

where $$\theta$$ is the angle between the ray and the vertical. So a ray is fixed by $$p$$, and both the place where it comes up and the time it takes are integrals. With $$u = r/v$$, and $$r_p$$ the lowest point of the ray,

$$
\Delta(p) = 2\int_{r_p}^{R} \frac{p}{\sqrt{u^2 - p^2}}\,\frac{dr}{r},
$$

$$
T(p) = 2\int_{r_p}^{R} \frac{u^2}{\sqrt{u^2 - p^2}}\,\frac{dr}{r}.
$$

The page cuts the Earth into about 150 thin shells. Inside a shell it treats $$u$$ as a power of $$r$$, and then both integrals are elementary. This runs again each time you move the slider. I checked it against a standard program for travel times, and the two agree to a tenth of a second.

{% include fig.liquid name="qu-snell" alt="Rays in the rock and the angle that they make on the way down" caption="Seven rays through the rock, computed for the real Earth. <span class='w'>Right</span><span class='n'>Below</span>, the angle between a ray and the vertical on its way down. Deeper rock is faster, so the angle grows, and where it reaches 90 degrees the ray turns." %}

## Where the shadow comes from

At the edge of the core the speed drops from 13.7 to 8.0 km/s, so a ray that enters is bent toward the centre. As $$p$$ gets smaller, the point where the ray comes up first moves toward the earthquake and then turns back. The function $$\Delta(p)$$ has a minimum at 145°. No ray through a liquid core comes up closer than that, and near the minimum many rays come up almost together.

{% include fig.liquid name="qu-fold" alt="Rays through a liquid core and the place where each comes up" caption="Rays through a core that is liquid all the way in. They leave a shadow, and at its edge they crowd together. The valley in the curve is the reason for both." %}

## Why the waves did not creep

The excuse was not a silly one. Waves do creep along the edge of the core, and thirteen readings between 99° and 122° are of that kind. The page leaves them out. But a creeping wave comes early. Going by the one that reached Irkutsk, it would have been in Sverdlovsk after 16 minutes and 15 seconds, and the wave recorded there took 18 minutes and 59 seconds. That is almost three minutes later. It fits a wave that went through the core.

{% include fig.liquid name="qu-creep" alt="Travel times of the creeping waves and of the waves in the shadow" caption="Readings from 1929. A wave that creeps along the core would continue the lower line. The ones that Lehmann saw in the shadow came minutes later." %}

## How sure is the size?

There are 60 readings of core waves, and eight of them lie in the shadow. The valley above is wide, because the needles of 1929 were read to a few seconds at best. I fitted the radius with a score that does not let single bad readings decide, and got 1,220 km. When the stations are drawn again at random, nine fits in ten land between 1,120 and 1,320 km. The value in use today is about 1,220 km too, so the agreement to the last digit is luck.

{% include fig.liquid name="qu-again" alt="Misfit for each radius, and the radius for stations drawn at random" caption="Above, how badly each radius fits. Below, the best radius when the 60 readings are drawn again with repeats, 2,000 times." %}

I also had help that Lehmann did not have. The speeds in the rock and in the liquid, and the way the speed changes inside the inner core, come from a modern model of the Earth. The place of the earthquake was worked out again long after 1929. Here only the size of the ball is left open. She had to find all of it at once.

## Sources

The readings are from the On-line Bulletin of the [International Seismological Centre](https://www.isc.ac.uk/iscbulletin/), event 908150, which goes back to the International Seismological Summary for 1929. The Earth model is ak135, and the check on the travel times was made with [ObsPy](https://docs.obspy.org/packages/obspy.taup.html). The story follows the [American Physical Society](https://www.aps.org/apsnews/2023/08/seismologist-lehmann-earth-inner-core), the [American Museum of Natural History](https://www.amnh.org/learn-teach/curriculum-collections/earth-inside-and-out/inge-lehmann-discoverer-of-the-earth-s-inner-core), [EARTH magazine](https://www.earthmagazine.org/article/march-29-1936-notes-earths-inner-core/) and [Geological Digressions](https://www.geological-digressions.com/inge-lehmann-1888-1993/).

</div>
