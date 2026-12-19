---
layout: academic
title: Xuran Lyu
nav_label: About
nav: true
nav_order: 1
permalink: /
---

<section class="profile" aria-labelledby="name">
  <div class="identity">
    <h1 id="name">Xuran Lyu</h1>
    <p class="affiliation">M.A. in Economics <span>·</span> <a href="https://econ.duke.edu/">Duke University</a></p>
  </div>
  <div class="portrait">
    <svg viewBox="0 0 440 380" fill="none" stroke="currentColor" aria-hidden="true">
      {% for i in (0..15) %}
        <ellipse cx="220" cy="190" rx="{{ i | times: 2 | plus: 169 }}" ry="{{ 159 | minus: i | minus: i }}" transform="rotate(-{{ i | times: 4 }} 220 190)"/>
      {% endfor %}
    </svg>
    <img src="{{ '/assets/img/prof_pic.svg' | relative_url }}" width="720" height="720" alt="Xuran Lyu by the ocean" fetchpriority="high">
  </div>
  <div class="bio">
    <p>I study probability, analysis, and mathematical finance. I’m working on pricing double-barrier options when very few simulated paths stay between the barriers.</p>
    <p>I’m a teaching assistant for Algorithmic Trading at Duke. I previously studied mathematics, economics, and philosophy at the University of Miami.</p>
  </div>
  <div class="contacts">
    {% include contact-links.liquid %}
    <a href="{{ '/cv/' | relative_url }}">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 12h8M8 16h6"/></svg>
      View CV
    </a>
  </div>
</section>

<section class="work ruled" aria-labelledby="selected">
  <h2 id="selected">Selected work</h2>
  <div class="gallery">
    <a href="{{ '/research/#double-barrier' | relative_url }}">
      <div class="art blue"><img src="{{ '/assets/profile/figures/barriers.svg' | relative_url }}" alt=""></div>
      <div class="eyebrow">Research</div>
      <h3>Double-barrier options</h3>
      <p>Comparing Monte Carlo, spectral methods, and finite differences when few paths survive.</p>
    </a>
    <a href="{{ '/notes/' | relative_url }}">
      <div class="art green"><img src="{{ '/assets/profile/figures/kernel.svg' | relative_url }}" alt=""></div>
      <div class="eyebrow">Notes</div>
      <h3>Mathematics notes</h3>
      <p>Worked examples and proofs, from measurable spaces to stochastic differential equations.</p>
    </a>
    <a href="{{ '/demos/cantor-set/' | relative_url }}">
      <div class="art clay"><img src="{{ '/assets/profile/figures/cantor.svg' | relative_url }}" alt=""></div>
      <div class="eyebrow">Interactive demo</div>
      <h3>The Cantor staircase</h3>
      <p>How can a continuous function climb from zero to one if its derivative vanishes almost everywhere?</p>
    </a>
  </div>
</section>

<section class="aside-row ruled">
  <h2>Beyond math</h2>
  <p>I’m interested in the philosophy of mathematics, especially the question of whether we invent mathematical structures or discover them. I also enjoy film and reading about Chinese intellectual history.</p>
</section>
