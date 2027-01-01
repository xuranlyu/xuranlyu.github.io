---
layout: academic
title: The tide of 6 June 1944
description: The date of D-Day depended on the sea. Two brass machines worked out the tide by adding cosines. Here is the sum, from real tidal constants.
short: "The tide on D-Day, from real tidal constants."
lead: The date of D-Day depended on the sea, and the sea was worked out in secret by two brass machines that add cosines.
topic: Fourier analysis · Real tidal constants
demo: tide
order: 0.92
figure: tide
color: blue
math: true
story: true
---

<section class="story" data-for="tide-demo" aria-label="The story">
  <ol>
    <li data-do="set n 1;set hour 4;set gap 60;off [data-role='moon']">
      <h2>Position Z</h2>
      <p>In October 1943 a letter marked “most urgent” reaches Arthur Doodson, who predicts tides at an observatory near Liverpool. It holds eleven pairs of numbers for a place called Position Z, and it asks how high the sea will stand there, hour by hour, from the first of April. The letter does not say where Position Z is. Doodson guesses that it is Normandy.</p>
    </li>
    <li data-do="set n 1;slide hour -36 48">
      <h2>A wheel for the Moon</h2>
      <p>The largest pair of numbers belongs to the Moon. It is a wheel that turns once in 12 hours and 25 minutes, and the height of the pin on it is the height of the sea. With this wheel alone there are two tides a day, and they are always the same size.</p>
    </li>
    <li data-do="set n 2;slide hour -36 48">
      <h2>A wheel for the Sun</h2>
      <p>The second wheel is the Sun’s. It turns once in exactly 12 hours, so the two fall in and out of step. Around a new moon and a full moon they pull together, and the tides are at their highest and lowest. On 6 June 1944 the Moon is full.</p>
    </li>
    <li data-do="set hour 4;slide n 2 40">
      <h2>Brass</h2>
      <p>More wheels follow, for the oval path of the Moon and for what happens to a wave in shallow water. Doodson has two machines that add them up with pulleys and a wire. They stand in two separate rooms and run seven days a week.</p>
    </li>
    <li data-do="set n 40;off [data-role='moon'];set gap 60">
      <h2>Stakes on the beach</h2>
      <p>Field Marshal Rommel has filled the beaches with obstacles, placed so that the rising tide hides them. Engineers have to blow them up while they are dry, in daylight, and the boats have to come in behind them on rising water. So the tide must be low around sunrise. The lower picture shows every morning of the summer. Only a few of them will do.</p>
    </li>
    <li data-do="set n 40;on [data-role='moon'];set gap 60">
      <h2>And a moon</h2>
      <p>The parachutists want moonlight the night before. That takes away every second group of days, and in June three days are left. The generals choose the 5th. Then the weather turns, and they wait one day.</p>
    </li>
    <li data-do="set n 40;on [data-role='moon'];slide hour -5 4.08">
      <h2>Five past six</h2>
      <p>At Ouistreham, where Sword beach ends, this page puts low water at 06:05, twelve minutes after sunrise. The first boats land at 07:25. By then the sea is coming in, and soon after eight it climbs more than two metres in an hour. The rest is up to the people in the boats.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="tide-demo" data-base="{{ '/assets/profile/data/' | relative_url }}">
  <div class="demo-controls">
    <label>Wheels <input aria-label="Number of wheels" type="range" min="1" max="40" step="1" value="1" data-role="n" /> <span class="v" data-role="n-out">1</span></label>
    <label>Time <input aria-label="Hours from the start of 6 June 1944" type="range" min="-36" max="48" step="0.01" value="4" style="width: min(38vw, 210px)" data-role="hour" /> <span class="v" style="white-space: nowrap" data-role="hour-out">6 June, 06:00</span></label>
    <div class="demo-seg"><button type="button" data-role="play">Turn the wheels</button></div>
  </div>
  <canvas data-role="sea" height="330" style="touch-action: pan-y" role="img" aria-label="Turning wheels, each carried by the one before, and the height of the sea that they add up to"></canvas>
  <p class="demo-caption">The sea at Ouistreham, on the clocks of the Allied troops. The solid line is what your wheels give, and the dotted line is all forty. The dark bands are the nights, and the red line is the landing on Sword beach.</p>
  <div class="demo-readout">
    <div><span class="k">height of the sea</span><span class="v" data-role="level">–</span></div>
    <div><span class="k">and it is</span><span class="v" data-role="rate">–</span></div>
    <div><span class="k">typical error with these wheels</span><span class="v" data-role="off">–</span></div>
  </div>
  <canvas data-role="mornings" height="210" style="margin-top: 1.8rem; touch-action: pan-y; cursor: default" role="img" aria-label="Time of low water against sunrise for each morning from May to July 1944"></canvas>
  <p class="demo-caption">One dot for each morning, the time of low water counted from sunrise. The row on top is the Moon.</p>
  <div class="demo-controls">
    <label>Low water within <input aria-label="Allowed minutes between low water and sunrise" type="range" min="15" max="120" step="5" value="60" data-role="gap" /> <span class="v" data-role="gap-out">60 min</span> of sunrise</label>
    <div class="demo-seg"><button type="button" data-role="moon" aria-pressed="false">and a full moon</button></div>
  </div>
  <div class="demo-readout demo-readout-wide">
    <div><span class="k">mornings that will do</span><span class="v" data-role="dates">–</span></div>
  </div>
  <p class="demo-caption" data-role="status" aria-live="polite">Loading the tidal constants.</p>
</div>

<div class="explanation" markdown="1">

## A sum of cosines

The height of the sea at one place is written as

$$
h(t) = h_0 + \sum_{k} A_k \cos(\omega_k t - \varphi_k).
$$

The speeds $$\omega_k$$ come from astronomy and are the same everywhere on Earth. They are whole-number combinations of a few basic motions, which are the turning of the Earth, the month, the year, and the slow drift of the Moon’s path. The sizes $$A_k$$ and the delays $$\varphi_k$$ belong to the place. The depth of the sea and the shape of the coast decide them, and nobody can guess them, so they are measured.

{% include fig.liquid name="ti-wheels" alt="Four waves and the sum of all forty" caption="The four largest kinds of wave at Ouistreham around 6 June 1944, all on nearly the same scale. The dashed line adds these four, the brown one adds all forty." %}

| wheel                | turns once in | size at Ouistreham |
| :------------------- | ------------: | -----------------: |
| the Moon             |   12.42 hours |             2.61 m |
| the Sun              |   12.00 hours |             0.86 m |
| the Moon’s oval path |   12.66 hours |             0.49 m |
| shallow water        |    6.21 hours |             0.26 m |

## Not quite a Fourier series

A Fourier series has frequencies that are multiples of one number, and it repeats. These frequencies are not multiples of one number, so the tide never repeats exactly. It is an _almost periodic_ function. The coefficients still come from a projection, only the average now runs over all time:

$$
A_k e^{-i\varphi_k} = \lim_{T\to\infty} \frac{2}{T}\int_0^T h(t)\,e^{-i\omega_k t}\,dt.
$$

It works because waves with different frequencies are orthogonal for this average. In practice $$T$$ is some years of readings from a harbour, and the average becomes a least squares fit. With one wheel the typical error in these days is half a metre. With ten it is 14 cm, and with twenty 5 cm.

{% include fig.liquid name="ti-many" alt="The forty frequencies, and the error for each number of waves" caption="<span class='w'>Left</span><span class='n'>Above</span>, the forty waves. They sit in bunches near one, two, four and six turns a day. <span class='w'>Right</span><span class='n'>Below</span>, the error from 5 to 7 June if you keep only the largest ones." %}

## Do the three days come out?

My rule is simpler than the one of the planners. I ask only that low water falls within an hour of sunrise. In May and June that picks 7–9 May, 21 and 22 May, 5–7 June and 19–21 June. The American official history says that the planners looked at three groups of days around the first of June, which were 21–23 May, 5–7 June and 19–21 June. So the rule finds eight of their nine days. With 45 minutes instead of an hour it finds six. “Full moon” means here that at least nine tenths of the Moon are lit.

{% include fig.liquid name="ti-days" alt="The time of low water against sunrise for each day" caption="When low water comes, counted from sunrise. It gets later by about three quarters of an hour a day, so it passes through sunrise about every two weeks. The brown days obey my rule, and the squares mark the days that the planners looked at." %}

## What is not from 1944

The numbers in the letter are not printed in anything I could find. I use constants that were computed from modern readings of the gauge at Ouistreham. The sea level has changed since then, so take the heights as approximate. I left out ten small waves because my table of frequencies does not have them, and the largest of these is 3 cm. There is no weather in the sum. As a check I ran the same code for Honolulu, where the American tide service publishes its own predictions. For June 1944 the two differ by less than half a centimetre, typically.

At Omaha beach, which is further west, low water was at 05:23 according to a calculation published by _Sky & Telescope_. My 06:05 for Ouistreham fits with that, since the tide comes up the Channel from the west and reaches Cherbourg first.

{% include fig.liquid name="ti-ports" alt="The tide at three harbours on 6 June 1944" caption="The same computation for three harbours on the morning of the landing, in universal time. The clocks of the soldiers were two hours ahead. Low water reaches Cherbourg two hours before the others." %}

## Sources

The constants are from [TICON-4](https://www.seanoe.org/data/00980/109129/) (CC BY 4.0), by way of the [Tide Database](https://github.com/openwatersio/tide-database). The factors that follow the slow drift of the Moon’s path come from [UTide](https://github.com/wesleybowman/UTide), the times of the Sun and Moon from [PyEphem](https://rhodesmill.org/pyephem/), and the predictions for Honolulu from [NOAA](https://tidesandcurrents.noaa.gov/). The story follows Bruce Parker in [Physics Today](https://physicstoday.aip.org/features/the-tide-predictions-for-d-day), the [Tide and Time](https://tide-and-time.uk/node/11) exhibition in Liverpool, [Sky & Telescope](https://www.skyandtelescope.com/astronomy-news/astronomy-d-day-sun-moon-tides), the French [culture ministry](https://archeologie.culture.gouv.fr/epaves-debarquement/en/highly-complex-organisation) for the hour of the landing, and the army’s history of [Omaha Beachhead](https://ibiblio.org/hyperwar/USA/USA-A-Omaha/USA-A-Omaha-3.html).

</div>
