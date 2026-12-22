---
layout: academic
title: Xuran Lyu
nav_label: About
nav: true
nav_order: 1
permalink: /
night: true
---

<section class="profile" aria-labelledby="name">
  <figure class="portrait">
    <img src="{{ '/assets/profile/portrait.jpg' | relative_url }}" width="720" height="720" alt="Xuran Lyu by the Atlantic Ocean" fetchpriority="high">
    <figcaption>Atlantic Ocean, May 2023. Photo by Haichuan Liu (Gavin).</figcaption>
  </figure>
  <div class="bio">
    <h1 id="name">Xuran Lyu</h1>
    <p>I’m a master’s student in economics at <a href="https://econ.duke.edu/">Duke</a>. I study probability, analysis, and mathematical finance, and I’m working on pricing double-barrier options when very few simulated paths stay between the barriers.</p>
    <p>I’m a teaching assistant for Algorithmic Trading. Before Duke I studied mathematics, economics, and philosophy at the University of Miami.</p>
    <p>You can write to me at <a href="mailto:{{ site.data.socials.email }}">{{ site.data.socials.email }}</a>. My code is on <a href="https://github.com/{{ site.data.socials.github_username }}">GitHub</a>, and here is my <a href="{{ '/cv/' | relative_url }}">CV</a>.</p>
  </div>
</section>

<section class="work" aria-labelledby="selected">
  <h2 id="selected">Selected work</h2>
  <div class="gallery">
    <a href="{{ '/research/#double-barrier' | relative_url }}">
      <div class="art blue"><img src="{{ '/assets/profile/figures/barriers.svg' | relative_url }}" alt=""></div>
      <h3>Double-barrier options</h3>
      <p>Comparing Monte Carlo, spectral methods, and finite differences when few paths survive.</p>
    </a>
    <a href="{{ '/notes/' | relative_url }}">
      <div class="art green"><img src="{{ '/assets/profile/figures/kernel.svg' | relative_url }}" alt=""></div>
      <h3>Mathematics notes</h3>
      <p>Worked examples and proofs, from measurable spaces to stochastic differential equations.</p>
    </a>
    <a href="{{ '/demos/cantor-set/' | relative_url }}">
      <div class="art clay"><img src="{{ '/assets/profile/figures/cantor.svg' | relative_url }}" alt=""></div>
      <h3>The Cantor staircase</h3>
      <p>How can a continuous function climb from zero to one if its derivative vanishes almost everywhere?</p>
    </a>
  </div>
</section>

<section class="aside-row" aria-labelledby="miami">
  <h2 id="miami">Miami</h2>
  <div>
    <p>I graduated from the University of Miami in December 2024, with majors in mathematics, economics and philosophy.</p>
    <div class="photo-row">
      <img src="{{ '/assets/profile/graduation-portrait.jpg' | relative_url }}" width="880" height="1100" alt="Xuran Lyu in cap and gown, holding his University of Miami diploma" loading="lazy">
      <img src="{{ '/assets/profile/graduation-stage.jpg' | relative_url }}" width="880" height="1100" alt="Xuran Lyu on the stage at commencement, next to a member of the university in academic dress" loading="lazy">
      <img class="ibis" src="{{ '/assets/profile/ibis.jpg' | relative_url }}" width="660" height="825" alt="A white ibis with a long curved pink bill, next to a path on the lawn" loading="lazy">
    </div>
    <p class="meta">The third graduate is a white ibis on the campus in Coral Gables. The ibis is the mascot of the university. They say that it is <a href="https://welcome.miami.edu/about-um/traditions/index.html">the last to take shelter before a hurricane and the first to come back</a>. <a href="https://www.inaturalist.org/observations/393893257">Photo</a> by Luis Ángel Niño Barreat, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, cropped.</p>
  </div>
</section>

<section class="aside-row">
  <h2>Beyond math</h2>
  <div>
    <p>I’m a mathematical platonist. I think that mathematical structures exist whether or not anyone thinks of them, and that we discover them. <a href="{{ '/thoughts/found-not-made/' | relative_url }}">Here is what I mean, in five pictures.</a></p>
    {% include fig-raw.liquid name="pl-worlds" alt="Many small mathematical objects above, pictures of the physical world and a brain below, joined in a loop by three arrows" caption="Three worlds, after Roger Penrose. The blue objects are the ones that the demos on this site needed. The dots at the edge stand for what nobody has found yet." %}
    <p>I like horror films. I think horror is one of the most human kinds of art, because every place has grown its own. The old Chinese stories have fox spirits, wronged ghosts and courts for the dead. Elsewhere there are other gods, other rituals and other rules for what the dead may do. You learn a lot about people from what frightens them.</p>
    <a class="wood" href="{{ '/demos/woods/' | relative_url }}">
      <img src="{{ '/assets/profile/figures/woods-night.webp' | relative_url }}" width="1620" height="705" alt="A wood in the snow at night. Somebody is standing between the trees" loading="lazy">
      <span>A real wood in Massachusetts, drawn from the measured place of every tree. Go in.</span>
    </a>
    <p>I also read about Chinese intellectual history, and here are <a href="{{ '/thoughts/coffee/' | relative_url }}">some thoughts on coffee</a>.</p>
  </div>
</section>
