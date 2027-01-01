---
layout: academic
title: How far can you see in a forest?
description: Stand in a real wood at night, with every trunk where it was measured. Somebody else is there too.
short: "Stand in a real wood at night, with every trunk where it was measured."
lead: Stand in a real wood at night. Every trunk is where it was measured, and somebody else is there too.
topic: Geometric probability · 45,803 real trees
demo: woods
order: 0.05
figure: woods
color: blue
math: true
story: true
---

<section class="story" data-for="woods-demo" aria-label="The story">
  <ol>
    <li>
      <h2>Massachusetts, 1928</h2>
      <p>In the summer of 1928 H. P. Lovecraft visits friends in Massachusetts, one of them in a small town called Athol. In the same months he writes <em>The Dunwich Horror</em>. It is about a village in north central Massachusetts that people keep away from without knowing why. The trees there, he says, seem too large.</p>
    </li>
    <li>
      <h2>Somebody measures them</h2>
      <p>The next town to the south is Petersham, where Harvard owns a wood. Between 2010 and 2014 people went through 35 hectares of it and measured every stem of at least one centimetre: where it stands, how thick it is and what it is. They did the swamp in winter, when it was frozen. There are 116,227 stems.</p>
    </li>
    <li>
      <h2>Stand in it</h2>
      <p>Below, every trunk of at least five centimetres is where they found it and as thick as they found it, on the real slope of the ground. The night, the snow and the fog are mine.</p>
    </li>
    <li>
      <h2>You are not alone</h2>
      <p>Somebody is standing between 20 and 60 metres from you. Look around. If you cannot find him, ask, and the page will tell you which tree he is behind.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="woods-demo" data-src="{{ '/assets/profile/data/woods.bin' | relative_url }}" data-trees="{{ '/assets/profile/data/woods-trees.webp' | relative_url }}" data-start="133.982 325.102 3.967 121.542 304.577">
  <div class="woods-view"><canvas data-role="view" tabindex="0" role="img" aria-label="The wood at night, seen from where you stand. Use the arrow keys to turn and walk."></canvas></div>
  <p class="woods-say" data-role="status" aria-live="polite">Loading the wood…</p>
  <div class="woods-tools">
    <button type="button" class="find" data-role="find">Where is he?</button>
    <button type="button" data-role="walk">Walk</button>
    <button type="button" data-role="turn">Turn around</button>
    <button type="button" data-role="move">Somewhere else</button>
    <label>Fog <input type="range" min="0" max="100" value="42" step="1" data-role="fog"> <output data-role="fogname"></output></label>
  </div>
  <div class="woods-low">
    <canvas data-role="map" role="img" aria-label="Map of all the trunks"></canvas>
    <dl>
      <dt>From here a straight line meets a trunk after</dt><dd data-role="mean">–</dd>
      <dt>Straight ahead</dt><dd class="long" data-role="ahead">–</dd>
    </dl>
  </div>
</div>

<style>
  #woods-demo { padding: 0; overflow: hidden; }
  #woods-demo > :not(.woods-view) { margin-inline: 1.9rem; }
  .woods-view { position: relative; overflow: hidden; background: #16274d; }
  .demo-widget:not(.simulation) .woods-view canvas { width: 100%; height: clamp(21rem, 47vw, 34rem); cursor: grab; touch-action: pan-y; }
  .demo-widget:not(.simulation) .woods-view canvas:active { cursor: grabbing; }
  .woods-view canvas:focus-visible { outline: 3px solid #9fc3d3; outline-offset: -3px; }
  .woods-view::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: url("{{ '/assets/profile/grain.webp' | relative_url }}"), radial-gradient(120% 95% at 50% 48%, transparent 45%, rgb(3 8 22 / 62%)); }
  .woods-say { min-height: 3.2em; margin: 1.1rem 0 0.9rem; font-size: 1.05rem; color: var(--ink); }
  .woods-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem; }
  .woods-tools button { min-height: 2.6rem; padding: 0.4rem 1rem; border: 1px solid var(--line); border-radius: 0.4rem; background: transparent; color: var(--text); font-weight: 520; cursor: pointer; user-select: none; -webkit-user-select: none; touch-action: manipulation; }
  .woods-tools button:hover { border-color: var(--accent); color: var(--accent); }
  .woods-tools .find { background: var(--accent); border-color: var(--accent); color: var(--page); }
  .woods-tools .find:hover { color: var(--page); filter: brightness(1.08); }
  .woods-tools label { display: flex; flex: 1 1 15rem; align-items: center; gap: 0.7rem; }
  .woods-tools input { flex: 1; min-width: 6rem; }
  .woods-tools output { min-width: 7.4em; color: var(--muted); font-size: 0.92rem; font-variant-numeric: tabular-nums; }
  .woods-low { display: grid; grid-template-columns: minmax(0, 22rem) minmax(0, 1fr); gap: 1.6rem; align-items: center; margin-block: 1.4rem 1.9rem; }
  .demo-widget:not(.simulation) .woods-low canvas { height: auto; aspect-ratio: 7 / 5; border-radius: 0.3rem; background: var(--page); cursor: crosshair; touch-action: manipulation; }
  .woods-low dl { margin: 0; }
  .woods-low dt { color: var(--muted); font-size: 0.92rem; }
  .woods-low dd { margin: 0.1rem 0 1rem; color: var(--ink); font-size: 1.25rem; font-variant-numeric: tabular-nums; }
  .woods-low dd.long { min-height: 2.9em; font-size: 1.05rem; }
  .woods-low p { margin: 0; color: var(--muted); font-size: 0.86rem; }
  .woods-three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }
  .woods-three img, .woods-photo { width: 100%; height: auto; border-radius: 0.3rem; }
  .woods-three.photos img { aspect-ratio: 3 / 2; object-fit: cover; }
  @media (max-width: 640px) { .woods-low { grid-template-columns: 1fr; gap: 1rem; } #woods-demo > :not(.woods-view) { margin-inline: 1.05rem; } }
</style>

<div class="explanation" markdown="1">

## One straight line

{% include fig.liquid name="wo-fan" alt="Map of the trunks around one spot, with everything shaded that can be seen from it" caption="The place where you start, from above. The shaded part is what you can see from there. Every trunk throws a shadow away from you. The dots are larger than the trunks." %}

Look along a straight line. A trunk of thickness $$d$$ is in the way if its centre is less than $$d/2$$ from the line. So a line of length $$r$$ is clear if no trunk of that thickness has its centre in a strip of length $$r$$ and width $$d$$.

{% include fig.liquid name="wo-strip" alt="A line with a strip around it. One trunk has its centre in the strip and blocks the line" caption="Only the centres matter. The brown trunk has its centre in the strip, so it blocks the line." %}

Suppose for a moment that the trees stand completely at random, $$\lambda$$ of them per square metre, each one without any regard for the others. This is a Poisson process. The number of trunks in the way is then a Poisson variable with mean $$\lambda\,\bar d\,r$$, where $$\bar d$$ is the average thickness, and

$$
\mathbb P(\text{the line is clear up to }r)=e^{-\lambda\bar d\,r}.
$$

On average the line ends after $$1/(\lambda\bar d)$$. This wood has 0.131 trunks per square metre and they are 17.6 cm thick on average, which gives **43 metres**. The formula does not care about anything else. A few thick trees hide as much as many thin ones, if you get the same total when you put them side by side. Here that total is a wall eight kilometres long.

## The real wood

Real trees do not stand at random. They need light, they drop their seeds close by, and somebody once cleared a field. So I went to random places in the real map and looked in random directions, 400,000 times.

{% include fig.liquid name="wo-curve" alt="Share of lines that are still clear against the distance, in the real wood and by the formula" caption="How many lines are still clear after a given distance. Half of them are gone after 32 metres. The formula says 30." %}

The mean is 47 metres. For a formula that knows two numbers about a wood with 45,803 trees, this is very good. The error also has a sign, and there is a reason for it. The wood is thicker in some places than in others. If $$M$$ is the local value of $$\lambda\bar d$$, you average $$e^{-Mr}$$ over all places, and because the exponential function is convex,

$$
\mathbb E\,e^{-Mr}\ \ge\ e^{-r\,\mathbb E M}.
$$

So a patchy wood lets you see further than an even one with the same trees.

{% include fig.liquid name="wo-map" alt="Map of the plot, coloured by how far you can see on average from each place" caption="How far you see on average from each place. The dot is where you start." %}

The light patch is the swamp. Do not trust it. It has few trunks, but it is full of shrubs that are thinner than five centimetres, almost seven times as many as on average, and I left those out.

## Fog is a wood too

Now put fog between the trees. It consists of small drops, say a hundred in each cubic centimetre with a radius of a hundredth of a millimetre. A ray of light goes through until it meets a drop. That is the same problem, with one more dimension. Instead of trunks per square metre times thickness you need drops per cubic metre times the area that each of them blocks,

$$
\beta=n\cdot 2\pi\rho^2=10^8\cdot 2\pi\cdot 10^{-10}\approx 0.063\ \text{per metre}.
$$

The 2 is there because a small drop takes away twice as much light as its shadow, half of it by diffraction. So light gets 16 metres on average. The contrast of a dark figure against the fog falls like $$e^{-\beta r}$$. By convention you stop seeing it when 2% is left, at $$r=\ln 50/\beta\approx 62$$ metres. That is where the slider starts.

{::nomarkdown}

<figure class="fig">
  <div class="woods-three">
    {% for k in (0..2) %}<img src="{{ '/assets/profile/figures/woods-fog-' | append: k | append: '.webp' | relative_url }}" width="640" height="800" alt="{% if k == 0 %}The same place in thick fog, a man is hardly there{% elsif k == 1 %}The same place in thin fog{% else %}The same place without fog{% endif %}" loading="lazy">{% endfor %}
  </div>
  <figcaption>The same place with a fog of 30 metres, with a fog of 90 metres, and with none. He is 24 metres away in all three.</figcaption>
</figure>
{:/}

You can turn this around and read distances off a photograph.

{::nomarkdown}

<figure class="fig">
  <img class="woods-photo" src="{{ '/assets/profile/figures/winter/fog-trees.jpg' | relative_url }}" width="960" height="640" alt="Dark trees in fog. The ones further away are paler" loading="lazy">
  <figcaption>A forest on an early morning in December. Photograph by <a href="https://commons.wikimedia.org/wiki/File:Foggy_forest.jpg">Nithya sai.c</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</figcaption>
</figure>
{:/}

I measured how dark the trunks are against the fog beside them. The first tree has 82% of the full contrast, the ones in the second row on the left have 48%, and the faint ones between them have 28%. If all the bark is equally dark, then $$\ln(0.82/0.28)\approx 1.1$$. So from the first tree to the faint ones there is about as much fog as light gets through on average.

## Why is the night dark?

{% include fig.liquid name="wo-horizon" alt="Six strips, one for each distance, with a bar in every direction that a trunk blocks" caption="All the way round from the place where you start. A direction is filled in if there is a trunk within the distance on the left. On the right is the share of the horizon that is gone." %}

If the wood went on for ever, every line would end at a trunk, and you would see nothing but bark. Now look up. If the stars went on for ever, every line would end on a star. A star looks smaller from further away, but its surface does not look darker, so the whole sky would be as bright as the surface of the Sun. It is not. This is called Olbers’s paradox.

The first way out that works comes from a writer of horror stories. In 1848, a year before he died, Edgar Allan Poe published [_Eureka_](https://www.gutenberg.org/ebooks/32037), a long and strange book about the universe. If the stars are endless, he writes, the sky can only be dark if the background is so far away “that no ray from it has yet been able to reach us at all.” In the next sentences he says that this may be so, and that there is no reason at all to believe it.

He was right, and he did not believe it. There is about one star in a billion cubic light years. With the size of the Sun, the formula gives $$1/(n\pi R^2)$$, close to $$10^{23}$$ light years, before a line meets one. But the universe is about 14 billion years old. The light has only had time to come from the edge of a much smaller wood. In Petersham that would be a wood that ends after a hundredth of a nanometre. You would not see a tree.

## The dead

Are the trees too large? The thickest is a hemlock of 93.5 cm. There is something else that Lovecraft would have liked. The list has 1,075 chestnuts, and none is thicker than 17 cm. A fungus that was first seen in New York in 1904 killed almost every big chestnut in the country. It does not get into the roots. So the roots are still alive, and [they keep sending up new stems](https://harvardforest1.fas.harvard.edu/publications/pdfs/Paillet_JBiogeography_2002.pdf), and the fungus finds them and kills them again.

{::nomarkdown}

<figure class="fig">
  <div class="woods-three photos">
    <img src="{{ '/assets/profile/figures/winter/sninsky-kamen.jpg' | relative_url }}" width="960" height="640" alt="Frozen trees on a slope, white with rime" loading="lazy">
    <img src="{{ '/assets/profile/figures/winter/after-the-storm.jpg' | relative_url }}" width="960" height="640" alt="Snow-covered branches fading into white fog" loading="lazy">
    <img src="{{ '/assets/profile/figures/winter/foggy-evening.jpg' | relative_url }}" width="960" height="608" alt="A dark blue valley with snow and a band of mist in front of the mountains" loading="lazy">
  </div>
  <figcaption>Three real winters. Rime on the trees at Sninský kameň in Slovakia, by <a href="https://commons.wikimedia.org/wiki/File:Sninsk%C3%BD_kame%C5%88_(v_zime)_001.jpg">Milan Bališin</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. After a snow storm, by <a href="https://commons.wikimedia.org/wiki/File:Winter_forest_after_snow_storm_(45643768335).jpg">Tom Ek</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>. A foggy evening, by <a href="https://commons.wikimedia.org/wiki/File:Forest_and_mountains_on_a_foggy_winter_evening.jpg">Dreamy Pixel</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. They are cropped.</figcaption>
</figure>
{:/}

The trees are from the [Harvard Forest Data Archive](https://harvardforest1.fas.harvard.edu/exist/apps/datasets/showData.html?id=HF253), data set HF253 by David Orwig, David Foster and Aaron Ellison. I used the census of 2014, including the dead trees that are still standing. The places were estimated by hand, to about ten centimetres. The branches are drawn, and the needles of the hemlocks hide more than the trunks alone. I got the look from [Silent Field](https://www.youtube.com/@SilentFieldSK), who goes out at night to record wind and snow in the Carpathians. December 2026.

</div>
