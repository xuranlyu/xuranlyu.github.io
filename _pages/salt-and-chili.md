---
layout: academic
title: Salt access and the taste for chili
permalink: /research/salt-and-chili/
description: Did access to salt shape where China came to eat chili? A research note, an interactive map and a pilot notebook on the Qing salt monopoly and the spread of chili.
math: true
---

<style>
  .article-figure { margin-top: 1.6rem; }
  .article-figure + p { margin-top: 1.4rem; }
  .article-figure img { border: 1px solid var(--line); border-radius: 6px; background: #fff; }
  .map-frame { width: 100%; height: 640px; border: 1px solid var(--line); border-radius: 8px; background: #fff; margin-top: 1.4rem; }
  .downloads { margin-top: 1rem; padding-left: 1.1rem; }
  .downloads li + li { margin-top: 0.35rem; }
  .pilot-table { margin: 1.2rem 0 1.4rem; border-collapse: collapse; font-size: 0.95rem; }
  .pilot-table th, .pilot-table td { padding: 0.25rem 0.9rem 0.25rem 0; text-align: left; border-bottom: 1px solid var(--line); }
  .ref-group { font-size: 1rem; margin: 1.4rem 0 0.5rem; }
  .ref-list { padding-left: 1.1rem; font-size: 0.92rem; line-height: 1.5; }
  .ref-list li + li { margin-top: 0.45rem; }
  .ref-links { white-space: nowrap; }
</style>

<header class="page-head">
  <p class="eyebrow">Research note · Version 3 · December 2026</p>
  <h1>Salt access and the taste for chili</h1>
  <p>Chili reached China through its coasts, yet the cuisines that made it famous are inland. I ask whether access to salt, which the Qing state controlled through a monopoly, pushed inland households to season their food with chili instead, and whether that habit lasted. The project has not yet established any such effect; this page sets out what it would take.</p>
  <p class="actions">
    <a class="primary" href="{{ '/assets/pdf/salt-and-chili-note-v3.pdf' | relative_url }}">Read the note (PDF) <span>↗</span></a>
    <a class="text-link" href="#map">Explore the map <span>↓</span></a>
    <a class="text-link" href="{{ '/assets/salt-chili/notebook.html' | relative_url }}">Pilot notebook <span>↗</span></a>
    <a class="text-link" href="{{ '/assets/salt-chili/river-network-notebook.html' | relative_url }}">River-network notebook <span>↗</span></a>
    <a class="text-link" href="{{ '/thoughts/salt-and-chili/' | relative_url }}">The essay version <span>→</span></a>
    <a class="text-link" href="#references">References <span>↓</span></a>
  </p>
</header>

<section class="aside-row ruled" id="prologue">
  <h2>Three peppers</h2>
  <div>
    <p>Butter chicken and mapo tofu are both red and both “hot”, yet they are not hot in the same way. Part of the difference is the chili. Classic recipes for butter chicken call for Kashmiri chili powder, ground from cultivars that give a bright red colour with low pungency: it is there for colour more than heat. The rest of the difference is a second plant. Mapo tofu is finished with Sichuan pepper (花椒, in many places sold as 麻椒), which is not a chili at all. Chinese writes 椒 for three unrelated plants: chili, Sichuan pepper and black pepper.</p>
    <p>They work on different senses. Chili’s capsaicin opens TRPV1, an ion channel in pain-sensing neurons that also opens at painful temperatures: to the nerve, chili is heat. Black pepper’s piperine opens the same channel. Sichuan pepper’s hydroxy-α-sanshool works another way: it excites sensory neurons by blocking two-pore potassium channels, and people match the tingle it leaves on the lips to a vibration of about 50 Hz. The 麻辣 of mapo tofu is two senses at once, not one sense twice.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/three_peppers.png' | relative_url }}" alt="Three columns. Chili (Capsicum, nightshade family): capsaicin opens TRPV1, felt as burning heat. Sichuan pepper (Zanthoxylum, citrus family): hydroxy-alpha-sanshool blocks two-pore potassium channels and excites touch nerves, felt as tingling matched to about 50 Hz. Black pepper (Piper nigrum, pepper family): piperine opens TRPV1 like capsaicin. A bracket under chili and Sichuan pepper reads: 麻辣 in mapo tofu, two different senses at once.">
      <figcaption>Three plants called 椒: a drawing of each spice, its main pungent compound (structures from PubChem), what it acts on and what it feels like. Sources: Caterina et al. (1997), Bautista et al. (2008), McNamara et al. (2005), Hagura et al. (2013). A schematic, not data.</figcaption>
    </figure>
    <p>Chili came last. It was domesticated in Mexico and, after European contact, spread round the world in under two centuries, hardier than black pepper and more pungent. Wherever it arrived it took over some of the jobs of older seasonings, and Chinese texts say so in as many words: a Kangxi-era Shanyin gazetteer says chili “can stand in for 椒”, and the <em>Huajing</em> of 1688 says that ground chili was used in winter in place of black pepper. Yu Weijie argues that chili displaced Sichuan pepper and <em>zhuyu</em> (食茱萸) as the main pungent spices, except that Sichuan kept Sichuan pepper beside it, and the two became 麻辣.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/three_jobs_of_a_chili.png' | relative_url }}" alt="Three cards under the heading Three jobs a chili can do. Give heat, in place of older 椒: the 1671 Shanyin gazetteer, the 1688 Huajing, and Sichuan keeping 花椒 beside chili. Give colour: Kashmiri chili, low in pungency and bright red, the chili of classic butter chicken. Stand in for salt?: the 1718 Yuqing gazetteer says the Tu and Miao use it in place of salt; this is the hypothesis of the note.">
      <figcaption>Three jobs a chili can do. The first two are documented; the third is the hypothesis this project examines.</figcaption>
    </figure>
    <p>The third job is the one this project is about. Heat and colour are jobs chili can do wherever it grows. Standing in for salt, if it happened on any scale, should have depended on where salt was dear, and in Qing China where salt was dear was decided partly by law.</p>
  </div>
</section>

<section class="aside-row ruled" id="idea">
  <h2>The idea</h2>
  <div>
    <p>Two Guizhou gazetteers, for Yuqing county (an edition dated 1718) and Sizhou prefecture (a 1722 edition), carry the same sentence: the local Tu and Miao people use chili “in place of salt” (海椒，俗名辣火。土苗用以代鹽。). I have checked the Yuqing entry against a facsimile of the original page, where it closes a list of medicinal plants. The sentence shows that people did this, not why, and the year dates the edition, not the practice. Guizhou had no salt source of its own. Chili had been recorded earlier, in the east and north, as a garden plant and as a stand-in for pepper; these are the first texts I know of that say it replaced salt.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/early_chili_records.png' | relative_url }}" alt="Timeline of early chili records in China, 1591 to 1722, one row per place. Records begin in Zhejiang and Shandong; the 1671 Shanyin record is boxed as a pepper substitute; the Yuqing 1718 and Sizhou 1722 records in Guizhou are ringed as used in place of salt, with a note that they share one sentence.">
      <figcaption>Early records of chili in China, by edition year and place. Ringed: the two Guizhou texts that say chili was used in place of salt; boxed: the Shanyin text that says it can replace pepper. Only the Yuqing entry has been checked against the original.</figcaption>
    </figure>

    <p>Under the Qing salt monopoly every county was legally assigned to one salt district, and only that district’s licensed merchants could sell salt there. Assigned supply routes therefore changed abruptly at district borders. If chili and salt substitute in taste, places where salt was harder or dearer to get should have turned to chili earlier. Liang Pinghan has made a version of this argument for Sichuan and Hunan; what is missing is evidence where access to salt varies for reasons other than climate, migration and war.</p>

  </div>
</section>

<section class="aside-row ruled" id="adds">
  <h2>What this adds</h2>
  <div>
    <p>Nothing here is yet evidence that salt shaped taste. What the project adds is narrower:</p>
    <ol class="downloads">
      <li>It separates the salt territory a county was assigned in law, the salt that actually reached it, and what local writers recorded about seasoning. Any study that uses Qing salt borders as a source of variation, including recent work on trafficking and secret societies, needs to show that the border changed something on the ground.</li>
      <li>It gives a simple reason why such borders can fail exactly where they should matter most: with a crossing cost \(e\), the price jump at a border is at most \(\min(\Delta, e)\), and smuggling pays best where the forced extra cost \(\Delta\) is large. Version 3 proves this for a straight border and on a transport network, and computes \(\Delta\) on the 1820 river network.</li>
      <li>It turns the salt hypothesis into predictions about timing: a kink, and possibly a jump ahead, in when chili is first recorded at a salt border.</li>
      <li>It sets out the county-by-edition data needed to test any of this.</li>
    </ol>
  </div>
</section>

<section class="aside-row ruled" id="first-stage">
  <h2>Law is not delivery</h2>
  <div>
    <p>A legal salt district is not a price. The border I first planned to use, between the Huai and Guangdong salt territories in southern Hunan, shows why. In law, Hengzhou, Yongzhou and Baoqing prefectures had to buy Huai salt from the Jiangsu coast. But memorials of 1818 and 1824, quoted by Huang Guoxin (2005), report that Huai salt existed there in name only and did not actually arrive.</p>
    <p>So the first job is a first stage: showing that a legal border changed the price households actually paid. I now start on the Jiangxi part of the same border, where Wan’an county (Huai) faces Xingguo and Gan counties (Guangdong), and I collect dated assignments, deliveries and prices before any chili data. Southern Hunan becomes a check: if chili use jumps there as much as in Jiangxi, the jump is not about salt prices.</p>
    <p>The river-network calculation below adds a caveat. On the Jiangxi segment the forced extra cost is small, so even if the border held there, it may not have moved prices much.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/estimand_first_stage.png' | relative_url }}" alt="Three schematic panels: the jump in delivered salt price at a border (the first stage), the jump in documented chili use (the reduced form), and a case where the legal border does not move the price and so predicts no jump in chili use.">
      <figcaption>The two border estimands (schematic, no data): the first stage is the jump in delivered salt price; the reduced form is the jump in documented chili use. Where the legal border did not move the price, as reported for southern Hunan, the design predicts no jump.</figcaption>
    </figure>

  </div>
</section>

<section class="aside-row ruled" id="mechanism">
  <h2>The mechanism</h2>
  <div>
    <p>A household seasons its food with salt \(s\) and chili \(c\), combined as \(F(s,c) = \left(\alpha s^{\rho} + (1-\alpha) c^{\rho}\right)^{1/\rho}\), and needs a minimum of salt for sodium. Minimising cost gives</p>
    <p>\[ \frac{c}{s} = \left(\frac{1-\alpha}{\alpha}\cdot \frac{p_s}{p_c}\right)^{\sigma}, \qquad \sigma = \frac{1}{1-\rho}, \]</p>
    <p>so the chili-to-salt ratio rises with the relative price of salt. A fixed cost of taking up a new crop governs timing, and a decaying taste stock governs how long a price gap is remembered.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/model_border_mechanism.png' | relative_url }}" alt="Two panels with illustrative parameters. Left: official salt price rises with distance from the Huai salt fields, then drops at the district border and falls towards the Guangdong salt fields. Right: the chili share of seasoning follows the same jump.">
      <figcaption>The mechanism with illustrative parameters, not data, in the case where each side actually receives its assigned salt.</figcaption>
    </figure>
  </div>
</section>

<section class="aside-row ruled" id="transport">
  <h2>Salt as a transport problem</h2>
  <div>
    <p>Optimal transport says where a legal border should matter most. Under free trade every county would buy from the cheapest source, and the delivered price would be the \(c\)-transform \(\psi(y) = \min_k \big(p_k + c(x_k, y)\big)\) of the field prices, which is also the dual potential of the Kantorovich problem. The legal assignment charges the price of the assigned route instead, so a county pays a forced extra cost \(\Delta(y) \ge 0\) that is zero wherever the law and the market agree.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/ot_toy_flows.png' | relative_url }}" alt="Three square panels of a toy geography. Left: free trade, with salt flowing from a northern and a southern source and a curved boundary between their market areas. Middle: assigned territories, with flows stopping at a dashed legal border further south. Right: a heat map of the forced extra cost, positive only in the band between the two boundaries.">
      <figcaption>A toy geography (illustrative): free-trade market areas, assigned territories with a no-flux border, and the forced extra cost between them.</figcaption>
    </figure>
    <p>Written as Beckmann’s flow problem, a legal border is a no-flux condition \(\sigma \cdot n = 0\). Smuggling relaxes it: salt can cross at a cost \(e\). Version 2 of the note derived the consequence only formally. Version 3 proves it. Treat the two banks of a straight border as two copies of the border line, joined by a crossing that costs \(e(z)\) at each point \(z\). The cost of the cheapest smuggling route is then a metric \(d_e\), and the Kantorovich–Rubinstein duality theorem gives</p>
    <p>\[ W_e(\mu,\nu) = \max_{u} \int u \, d(\nu-\mu), \]</p>
    <p>where the maximum is over prices \(u\) that are \(\kappa\)-Lipschitz on each bank and satisfy \(|u(z_+) - u(z_-)| \le e(z)\) at every border point.</p>
    <p>So the price may jump at the border, but by no more than the cost of crossing. The smuggling price also lies between the free-trade price and the legal price, so the jump is at most \(\min(\Delta, e)\). The same holds on any transport network, up to the cost of one step. Where the law forced salt furthest, smuggling paid best: the borders that should matter most may matter least.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/ot_price_transect.png' | relative_url }}" alt="Left: delivered salt price along a line between two salt sources; the assigned price jumps at the legal border, but the price with smuggling jumps only by the crossing cost. Right: the border price jump equals the minimum of the forced extra cost and the crossing cost, for three crossing costs.">
      <figcaption>Smuggling caps the price jump at the crossing cost (illustrative).</figcaption>
    </figure>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/forced_distance_proxy.png' | relative_url }}" alt="Map of southern Hunan and Jiangxi with county seats on the nominal Huai side coloured by forced distance, and a strip plot: medians 709 km in Yongzhou, 576 in Baoqing, 473 in Hengzhou and 336 in Ji'an.">
      <figcaption>Version 2’s first look: straight-line forced distance for county seats on the nominal Huai side (equal field prices assumed; a ranking to check, not a measurement).</figcaption>
    </figure>
    <h3>On the 1820 river network</h3>
    <p>Straight lines ignore rivers, and Qing salt moved by water. Version 3 computes \(\Delta\) on a 5 km grid over Hunan, Jiangxi, Guangdong and the Yangtze corridor, using the 1820 river and lake layers of CHGIS. A step overland costs its length in kilometres; a step along a river costs a fifth of that (a third and a tenth as checks). River systems are kept apart, so boats cannot jump the Nanling divide; the only waterway joining the Yangtze and Pearl systems in the layer is the Ling Canal, and closing it changes nothing below. Huai salt enters at Yizheng, Guangdong salt at Guangzhou, at equal field prices.</p>
    <p>With water at a fifth of the land cost, Guangdong salt is the cheaper source for 55 of the 59 Huai-side county seats in Hunan and for 12 of the 51 in Jiangxi. Median \(\Delta\) is 146 land-km equivalents in Yongzhou, 95 in Baoqing, 74 in Hengzhou and 20 in Ji’an. The straight-line ranking survives (rank correlation 0.74 to 0.77 across the three water costs), but Ji’an’s \(\Delta\) nearly vanishes once rivers count: the Gan River brings Huai salt to it cheaply.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/river_route_forced_cost.png' | relative_url }}" alt="Left: map of Hunan and Jiangxi shaded by forced extra cost at water cost one fifth, highest in Yongzhou and southern Baoqing, low in Ji'an and northern Jiangxi, with 1820 rivers, the Huai–Yue legal border and Guangzhou marked. Right: forced extra cost for each county seat in ten Huai-side prefectures for three water costs, with medians.">
      <figcaption>Forced extra cost \(\Delta\) on the 1820 river network. (a) The Huai side of Hunan and Jiangxi, water at a fifth of the land cost. (b) Each county seat in the Huai-side prefectures with any forced cost, for water at a third, a fifth and a tenth. Rivers, lakes and boundaries: CHGIS (2016); Yue prefectures: Huang (2005).</figcaption>
    </figure>
    <p>Then the smuggling price for crossing costs from 0 to 400. For small \(e\) the price jump at the border is about \(e\); once \(e\) passes \(\Delta\) it stops growing. No border edge exceeded the proposition’s bound, for any water cost or crossing cost. That is a check on the code, not on history. The levels of \(\Delta\) are not price predictions: costs are symmetric, field prices equal, and quotas ignored. The ranking of segments and the shape of the curve are what the calculation supports.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/border_jump_vs_crossing_cost.png' | relative_url }}" alt="Left: median price jump across 980 border edges against crossing cost, for three water costs; each rises along the line jump equals e, then levels off at 202, 120 and 64. Right: each border edge's jump against the bound at water cost one fifth and e equal to 100; every point lies on or below the diagonal.">
      <figcaption>Price jump at the Huai–Yue border under smuggling. (a) Median over 980 border edges against the crossing cost, for three water costs. (b) Each edge against the bound of the proposition, at water cost one fifth and \(e = 100\).</figcaption>
    </figure>

  </div>
</section>

<section class="aside-row ruled" id="diffusion">
  <h2>Chili as a spreading front</h2>
  <div>
    <p>Gazetteers record when chili first appears, so the natural model is a front. In the Fisher–KPP equation \(\partial_t u = D\Delta u + r(x)\,u(1-u)\) the share \(u\) of households using chili spreads at speed \(2\sqrt{Dr}\), and the salt model says \(r\) rises with the delivered salt price. At a salt border the arrival time should kink; in simulations the front even jumps ahead, so the earliest records near a border should sit just inside the dear side.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/kpp_1d_fronts.png' | relative_url }}" alt="Three panels from a one-dimensional simulation: profiles of the chili share moving right and speeding up after a border; front position against time with slopes near 1 and 2; arrival time against distance, which kinks and briefly runs backwards at the border.">
      <figcaption>Simulated fronts crossing a border where the adoption rate jumps (illustrative units).</figcaption>
    </figure>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/kpp_2d_isochrones.png' | relative_url }}" alt="Two-dimensional simulation: a map of the adoption rate with a curved border, and an arrival-time map whose isochrones stretch along the high-rate side once the front crosses.">
      <figcaption>The same in two dimensions, with a curved border.</figcaption>
    </figure>
  </div>
</section>

<section class="aside-row ruled" id="time">
  <h2>The time dimension</h2>
  <div>
    <p>Liang Pinghan’s table of Sichuan salt output and population gives a short time series: salt per person peaks at 27.5 <em>jin</em> a year in 1731 and falls to 10.8 by 1850, the period in which he dates Sichuan’s turn to chili. The 1853 cut-off of Huai salt to the middle Yangtze is a natural event study, if the price spike can first be shown to differ with access to replacement salt.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/sichuan_salt_time_series.png' | relative_url }}" alt="Left: Sichuan salt output per person at eight dates from 1132 to 1877, peaking at 27.5 jin in 1731 and falling to 10.8 in 1850, with 1853 marked. Right: salt output and population on a log scale, population growing much faster after 1731.">
      <figcaption>Sichuan salt output per person, from Liang (c. 2014), Table 1. Production, not consumption.</figcaption>
    </figure>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/event_study_1853_design.png' | relative_url }}" alt="Illustrative curves: a salt price spike after 1852, smaller near replacement salt, and event-time coefficients for first documented chili use that are zero before 1853 and positive after.">
      <figcaption>What the 1853 event study would need to show (illustrative curves, no data).</figcaption>
    </figure>
    <p>Gazetteers give intervals, not dates. A county’s first documented use lies between the last edition that does not mention chili as food and the first that does, so adoption has to be modelled as interval-censored data.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/interval_censoring.png' | relative_url }}" alt="Hypothetical counties on a timeline: open circles for gazetteer editions with no culinary mention of chili, filled circles for editions with one, and a shaded band between them containing the first documented use; one county is left-censored and one right-censored.">
      <figcaption>How gazetteer editions bracket the date of first documented use (hypothetical counties).</figcaption>
    </figure>

  </div>
</section>

<section class="ruled" id="map">
  <h2>Map</h2>
  <p class="meta">Provincial chili heat in 1970s–80s cookbooks, Qing salt districts on 1820 boundaries, the nominal Huai–Guangdong salt territories, and early records of chili. Drag the slider to watch the records appear. <a class="text-link" href="{{ '/assets/salt-chili/map.html' | relative_url }}">Open full screen <span>↗</span></a></p>
  <iframe class="map-frame" src="{{ '/assets/salt-chili/map.html' | relative_url }}" title="Interactive map of Qing salt districts and the spread of chili in China" loading="lazy"></iframe>
  <figure class="article-figure">
    <img src="{{ '/assets/salt-chili/img/qing_salt_chili_map.png' | relative_url }}" alt="Static map. Left: China in 1820 with circles for twelve provinces sized by chili heat, largest in Sichuan and Hunan, coloured by how the capital got its salt, plus early chili records and the Guizhou texts of 1718 and 1722. Right: southern Hunan and Jiangxi with the nominal Huai salt territory to the north and the Guangdong salt territory to the south, separated by a dashed border.">
    <figcaption>Static version. Boundaries: CHGIS Version 6 © Fairbank Center for Chinese Studies and the Institute for Chinese Historical Geography at Fudan University, December 2016 (1820 layers, rendered as images only). Salt territories: Huang Guoxin (2005).</figcaption>
  </figure>
</section>

<section class="aside-row ruled" id="pilot">
  <h2>Pilot evidence</h2>
  <div>
    <p>As a first look I combined Lan Yong’s (2001) provincial index of chili heat in 1970s–80s cookbooks with the Qing salt district that supplied each provincial capital. Inland provinces that imported their salt have a higher median chili index (13.6) than coastal sea-salt provinces (8.3).</p>
    <p>Chili heat also rises with distance to the supplying salt district, but only because of four coastal provinces whose distance is zero by construction. Among the eight with a positive distance the rank correlation is 0.19.</p>
    <table class="pilot-table">
      <thead><tr><th>Provinces included</th><th>n</th><th>Spearman ρ</th></tr></thead>
      <tbody>
        <tr><td>All twelve</td><td>12</td><td>0.637</td></tr>
        <tr><td>Without Sichuan</td><td>11</td><td>0.675</td></tr>
        <tr><td>Without Hunan and Hubei</td><td>10</td><td>0.513</td></tr>
        <tr><td>Positive distance only</td><td>8</td><td>0.190</td></tr>
        <tr><td>Positive distance, without Sichuan</td><td>7</td><td>0.321</td></tr>
      </tbody>
    </table>
    <p>This is description, not evidence of an effect. Twelve provinces cannot separate salt from climate: being far from the salt districts means being inland, and Lan explains the spicy zone by damp, sunless winters. Sichuan also breaks the pattern, with its own salt wells and the hottest food.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/pilot_salt_chili.png' | relative_url }}" alt="Two panels. Left: chili heat index for 12 provinces, highest in Sichuan and Hunan, grouped by Qing salt supply. Right: chili heat against distance to the supplying salt district, with the four zero-distance coastal provinces shaded; the rank correlation is 0.64 for all twelve and 0.19 for the eight with positive distance.">
      <figcaption>Province-level pilot data, descriptive and without controls. Chili index from Lan (2001), Table 14; salt districts from Fan Jinmin, Liu (1990) and Qing statutes.</figcaption>
    </figure>
  </div>
</section>

<section class="aside-row ruled" id="next">
  <h2>Next steps</h2>
  <div>
    <p>First, reconstruct the dated salt assignments of Wan’an, Xingguo and Gan counties and their neighbours, and find same-period salt prices and evidence of actual deliveries on both sides. If no price difference can be shown, the price story stops there. Second, inventory the gazetteer editions on both sides, including editions that never mention chili, and trace copied passages, starting with the Yuqing and Sizhou entries. If the border cannot carry a comparison, the gap between legal salt territory, actual deliveries and what local writers recorded is itself worth documenting.</p>
    <p>The project began as a question raised with Professor <a href="https://people.miami.edu/profile/0e200e11fe01f4c48fe8c6f5370c5e23">Luis Locay</a> at the University of Miami. Comments are welcome.</p>
    <ul class="downloads">
      <li><a class="text-link" href="{{ '/assets/pdf/salt-and-chili-note-v3.pdf' | relative_url }}">Research note, version 3 (PDF)</a></li>
      <li><a class="text-link" href="{{ '/assets/salt-chili/river-network-notebook.html' | relative_url }}">River-network notebook</a> · <a class="text-link" href="https://github.com/xuranlyu/xuranlyu.github.io/blob/main/assets/salt-chili/river-network.ipynb">.ipynb, on GitHub</a></li>
      <li><a class="text-link" href="https://github.com/xuranlyu/xuranlyu.github.io/blob/main/assets/salt-chili/salt-chili-pilot.ipynb">Pilot notebook (.ipynb, on GitHub)</a></li>
      <li><a class="text-link" href="{{ '/assets/salt-chili/data/pilot_province_panel.csv' | relative_url }}" download>Province data (CSV)</a> · <a class="text-link" href="{{ '/assets/salt-chili/data/pilot_sensitivity.csv' | relative_url }}" download>Rank correlations (CSV)</a> · <a class="text-link" href="{{ '/assets/salt-chili/data/early_chili_records.csv' | relative_url }}" download>Early records (CSV)</a> · <a class="text-link" href="{{ '/assets/salt-chili/data/huai_yue_border_prefectures.csv' | relative_url }}" download>Border prefectures (CSV)</a> · <a class="text-link" href="{{ '/assets/salt-chili/data/huai_yue_forced_distance_proxy.csv' | relative_url }}" download>Forced distance (CSV)</a> · <a class="text-link" href="{{ '/assets/salt-chili/data/liang_sichuan_salt_per_capita.csv' | relative_url }}" download>Sichuan salt series (CSV)</a> · <a class="text-link" href="{{ '/assets/salt-chili/data/river_route_delta_by_county.csv' | relative_url }}" download>River-route Δ by county (CSV)</a> · <a class="text-link" href="{{ '/assets/salt-chili/data/border_jump_vs_crossing_cost.csv' | relative_url }}" download>Border jump vs crossing cost (CSV)</a></li>
    </ul>
  </div>
</section>

<section class="aside-row ruled" id="references">
  <h2>References</h2>
  <div>
    <p>Every work the research note cites. I don’t post copies of other people’s papers here; where a free, legal copy exists, the entry links to it. Free working-paper versions can differ from the published article.</p>
    <h3 class="ref-group">Chili in China</h3>
    <ul class="ref-list">
      <li>Anonymous (2025). 文化丨贵州辣食文化溯源 [Tracing Guizhou's spicy food culture]. <em>The Paper</em> (澎湃号·政务), 23 November 2025. <span class="ref-links"><a class="text-link" href="https://www.thepaper.cn/newsDetail_forward_32026406">article</a></span></li>
      <li>Billing, J. and P. W. Sherman (1998). Antimicrobial functions of spices: Why some like it hot. <em>Quarterly Review of Biology</em> 73(1), 3–49. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1086/420058">DOI</a></span></li>
      <li>Cao Yu 曹雨 (2019). <em>中国食辣史</em> [A history of chili eating in China]. Beijing United Publishing. Quoted via the author's articles and interviews in <em>The Paper</em>.</li>
      <li>Cheng Jie 程杰 (2020). 我国辣椒起源与早期传播考：起源山东，来自朝鲜半岛 [The origin and early spread of chili in China]. <em>The Paper</em> (澎湃新闻). <span class="ref-links"><a class="text-link" href="https://www.thepaper.cn/newsDetail_forward_8383960">article</a></span></li>
      <li>Dott, B. R. (2020). <em>The Chile Pepper in China: A Cultural Biography</em>. Columbia University Press. <span class="ref-links"><a class="text-link" href="https://doi.org/10.7312/dott19532">DOI</a></span></li>
      <li>Lan Yong 蓝勇 (2001). 中国饮食辛辣口味的地理分布及其成因研究 [The reasons and distribution of pungent flavour districts in China's dietetics]. <em>地理研究</em> 20(2), 229–237. <span class="ref-links"><a class="text-link" href="https://www.dlyj.ac.cn/CN/10.11821/yj2001020014">journal page (free)</a></span></li>
      <li>Li, Q., Y. Cui, R. Jin, et al. (2017). Enjoyment of spicy flavor enhances central salty-taste perception and reduces salt intake and blood pressure. <em>Hypertension</em> 70(6), 1291–1299. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1161/hypertensionaha.117.09950">DOI</a> · <a class="text-link" href="https://www.ahajournals.org/doi/pdf/10.1161/HYPERTENSIONAHA.117.09950">free at the publisher</a></span></li>
      <li>Liang Pinghan 梁平汉 (c. 2014). 中国烹饪创新背后的经济动力：以川菜发展历程为例 [The economics of culinary innovation in China: The case of Sichuan cuisine]. Manuscript listed as accepted by <em>经济资料译丛</em>, Xiamen University. <span class="ref-links"><a class="text-link" href="https://jzyc.xmu.edu.cn/info/1012/1123.htm">manuscript page</a></span></li>
      <li>Ma, C., Z. Song, X. Yan and G. Zhao (2018). Accounting for tastes: Do low-income populations have a higher preference for spicy foods? <em>Journal of Chinese Sociology</em> 5, 17. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1186/s40711-018-0089-2">DOI</a> · <a class="text-link" href="https://journalofchinesesociology.springeropen.com/track/pdf/10.1186/s40711-018-0089-2">free at the publisher</a></span></li>
      <li>Yan Zhe 闫哲 (2024). 谁人首载辣椒？——高濂《遵生八笺》“番椒”考 [Who first recorded chili?]. <em>The Paper</em>. <span class="ref-links"><a class="text-link" href="https://www.thepaper.cn/newsDetail_forward_27299138">article</a></span></li>
      <li>Yu Weijie 俞为洁 (2019). 无心插柳：论辣椒在中国的选择性传播 [On the selective spread of chili in China]. <em>美食研究</em> 2019(1), 1–6.</li>
      <li>《餘慶縣志》 [Gazetteer of Yuqing county], compiled by Jiang Shen 蔣深; Kangxi-era edition, dated Kangxi 57 (1718) by The Paper (2025). Juan 7, “Fengtu zhi”, image 21 of 38. <span class="ref-links"><a class="text-link" href="https://www.shidianguji.com/book/NA03130/chapter/1m6l9ggqxmybj">facsimile (Shidianguji)</a></span></li>
    </ul>
    <h3 class="ref-group">Salt in Qing China</h3>
    <ul class="ref-list">
      <li>CHGIS, Version 6 (2016). © Fairbank Center for Chinese Studies and the Institute for Chinese Historical Geography at Fudan University, December 2016. 1820 layers, Harvard Dataverse. <span class="ref-links"><a class="text-link" href="https://doi.org/10.7910/DVN/ST5KKM">Dataverse</a></span></li>
      <li>Chiang, T.-C. (1983). The salt trade in Ch'ing China. <em>Modern Asian Studies</em> 17(2), 197–219. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1017/s0026749x00015602">DOI</a></span></li>
      <li>Fan Jinmin 范金民. 明代徽州盐商盛于两淮的时间与原因 [When and why Huizhou salt merchants rose in Lianghuai]. <span class="ref-links"><a class="text-link" href="https://www.aisixiang.com/data/117025.html">reprint</a></span></li>
      <li>Fang Zhiyuan 方志远. 明清湘鄂赣地区的“淮界”与私盐 [The Huai salt territory and illicit salt in Hunan, Hubei and Jiangxi]. <span class="ref-links"><a class="text-link" href="https://www.sinoss.net/uploadfile/2010/1130/4751.pdf">PDF</a></span></li>
      <li>Huang Guoxin 黄国信 (2005). 清代“淮粤之争”中的边界 [The boundary in the Qing Huai–Yue salt dispute]. <em>历史人类学学刊</em> 3(1), 31–76.</li>
      <li>Liu, T.-J. (1990). Feature of imperfect competition of the Ming–Ch'ing salt market. In Y.-S. Lee and T.-J. Liu (eds.), <em>China's Market Economy in Transition</em>, 259–327. Taipei: Institute of Economics, Academia Sinica.</li>
      <li>Miao, M., L. Zhang and Y. Zhao (2023). Trafficking, violence, and revolution: Evidence from the salt charter system in Qing China. Working paper.</li>
      <li>Wang, R. (2023). The social cost of state monopoly: China's salt monopoly system and the rise of secret societies, 1640–1910. SSRN working paper. <span class="ref-links"><a class="text-link" href="https://doi.org/10.2139/ssrn.4445257">SSRN (free)</a></span></li>
    </ul>
    <h3 class="ref-group">Economics and empirical design</h3>
    <ul class="ref-list">
      <li>Atkin, D. (2016). The caloric costs of culture: Evidence from Indian migrants. <em>American Economic Review</em> 106(4), 1144–1181. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1257/aer.20140297">DOI</a> · <a class="text-link" href="https://doi.org/10.2139/ssrn.2306113">free working-paper version (SSRN, 2013)</a></span></li>
      <li>Becker, G. S. and K. M. Murphy (1988). A theory of rational addiction. <em>Journal of Political Economy</em> 96(4), 675–700. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1086/261558">DOI</a></span></li>
      <li>Bronnenberg, B. J., J.-P. H. Dubé and M. Gentzkow (2012). The evolution of brand preferences: Evidence from consumer migration. <em>American Economic Review</em> 102(6), 2472–2508. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1257/aer.102.6.2472">DOI</a></span></li>
      <li>Chen, S. and J. K.-s. Kung (2016). Of maize and men: The effect of a New World crop on population and economic growth in China. <em>Journal of Economic Growth</em> 21(1), 71–99. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1007/s10887-016-9125-8">DOI</a> · <a class="text-link" href="https://doi.org/10.2139/ssrn.2102295">free working-paper version (SSRN, 2012)</a></span></li>
      <li>Dell, M. (2010). The persistent effects of Peru's mining <em>mita</em>. <em>Econometrica</em> 78(6), 1863–1903. <span class="ref-links"><a class="text-link" href="https://doi.org/10.3982/ECTA8121">DOI</a> · <a class="text-link" href="https://doi.org/10.2139/ssrn.1596425">free working-paper version (SSRN, 2010)</a></span></li>
      <li>Jia, R. (2014). Weather shocks, sweet potatoes and peasant revolts in historical China. <em>Economic Journal</em> 124(575), 92–118. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1111/ecoj.12037">DOI</a> · <a class="text-link" href="https://hicn.org/wp-content/uploads/2012/06/wp93.pdf">free working-paper version (HiCN)</a></span></li>
      <li>Keele, L. J. and R. Titiunik (2015). Geographic boundaries as regression discontinuities. <em>Political Analysis</em> 23(1), 127–155. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1093/pan/mpu014">DOI</a> · <a class="text-link" href="https://www.cambridge.org/core/services/aop-cambridge-core/content/view/2A59F3077F49AD2B908B531F6E458430/S1047198700011645a.pdf/div-class-title-geographic-boundaries-as-regression-discontinuities-div.pdf">free at the publisher</a></span></li>
      <li>Nunn, N. and N. Qian (2010). The Columbian exchange: A history of disease, food, and ideas. <em>Journal of Economic Perspectives</em> 24(2), 163–188. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1257/jep.24.2.163">DOI</a> · <a class="text-link" href="https://www.aeaweb.org/articles/pdf/doi/10.1257/jep.24.2.163">free at the publisher</a></span></li>
    </ul>
    <h3 class="ref-group">Peppers and the senses</h3>
    <ul class="ref-list">
      <li>Bautista, D. M., Y. M. Sigal, A. D. Milstein, et al. (2008). Pungent agents from Szechuan peppers excite sensory neurons by inhibiting two-pore potassium channels. <em>Nature Neuroscience</em> 11(7), 772–779. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1038/nn.2143">DOI</a> · <a class="text-link" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3072296/">free author manuscript (PubMed Central)</a></span></li>
      <li>Caterina, M. J., M. A. Schumacher, M. Tominaga, et al. (1997). The capsaicin receptor: a heat-activated ion channel in the pain pathway. <em>Nature</em> 389, 816–824. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1038/39807">DOI</a></span></li>
      <li>Hagura, N., H. Barber and P. Haggard (2013). Food vibrations: Asian spice sets lips trembling. <em>Proceedings of the Royal Society B</em> 280, 20131680. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1098/rspb.2013.1680">DOI</a> · <a class="text-link" href="https://royalsocietypublishing.org/doi/pdf/10.1098/rspb.2013.1680">free at the publisher</a></span></li>
      <li>Halikowski Smith, S. (2015). In the shadow of a pepper-centric historiography: Understanding the global diffusion of capsicums in the sixteenth and seventeenth centuries. <em>Journal of Ethnopharmacology</em> 167, 64–77. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1016/j.jep.2014.10.048">DOI</a></span></li>
      <li>Kraft, K. H., C. H. Brown, G. P. Nabhan, et al. (2014). Multiple lines of evidence for the origin of domesticated chili pepper, <em>Capsicum annuum</em>, in Mexico. <em>Proceedings of the National Academy of Sciences</em> 111(17), 6165–6170. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1073/pnas.1308933111">DOI</a> · <a class="text-link" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4035960/">free in PubMed Central</a></span></li>
      <li>McNamara, F. N., A. Randall and M. J. Gunthorpe (2005). Effects of piperine, the pungent component of black pepper, at the human vanilloid receptor (TRPV1). <em>British Journal of Pharmacology</em> 144(6), 781–790. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1038/sj.bjp.0706040">DOI</a> · <a class="text-link" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1576058/">free in PubMed Central</a></span></li>
      <li>Mir, J. I., D. B. Singh, G. Malik, et al. (2023). Capsaicinoid content, pungency and antioxidant potential of Himalayan hot pepper. <em>Indian Journal of Horticulture</em> 80(2), 143–149. <span class="ref-links"><a class="text-link" href="https://journal.iahs.org.in/index.php/ijh/article/download/434/276">article (free)</a></span></li>
    </ul>
    <h3 class="ref-group">Optimal transport and diffusion</h3>
    <ul class="ref-list">
      <li>Ammerman, A. J. and L. L. Cavalli-Sforza (1971). Measuring the rate of spread of early farming in Europe. <em>Man</em> 6(4), 674–688. <span class="ref-links"><a class="text-link" href="https://doi.org/10.2307/2799190">DOI</a></span></li>
      <li>Aronson, D. G. and H. F. Weinberger (1978). Multidimensional nonlinear diffusion arising in population genetics. <em>Advances in Mathematics</em> 30(1), 33–76. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1016/0001-8708(78)90130-5">DOI</a> · <a class="text-link" href="https://doi.org/10.1016/0001-8708(78)90130-5">free at the publisher</a></span></li>
      <li>Beckmann, M. (1952). A continuous model of transportation. <em>Econometrica</em> 20(4), 643–660. <span class="ref-links"><a class="text-link" href="https://doi.org/10.2307/1907646">DOI</a></span></li>
      <li>Fisher, R. A. (1937). The wave of advance of advantageous genes. <em>Annals of Eugenics</em> 7(4), 355–369. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1111/j.1469-1809.1937.tb02153.x">DOI</a> · <a class="text-link" href="https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/j.1469-1809.1937.tb02153.x">free at the publisher</a></span></li>
      <li>Galichon, A. (2016). <em>Optimal Transport Methods in Economics</em>. Princeton University Press. <span class="ref-links"><a class="text-link" href="https://doi.org/10.23943/princeton/9780691172767.001.0001">DOI</a> · <a class="text-link" href="https://doi.org/10.2139/ssrn.2699381">free draft (SSRN, 2015)</a></span></li>
      <li>Kolmogorov, A., I. Petrovsky and N. Piskunov (1937). Étude de l'équation de la diffusion avec croissance de la quantité de matière et son application à un problème biologique. <em>Bulletin de l'Université d'État à Moscou, Série internationale, Section A</em> 1(6), 1–25.</li>
      <li>Santambrogio, F. (2015). <em>Optimal Transport for Applied Mathematicians</em>. Birkhäuser. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1007/978-3-319-20828-2">DOI</a></span></li>
      <li>Villani, C. (2009). <em>Optimal Transport: Old and New</em>. Springer. <span class="ref-links"><a class="text-link" href="https://doi.org/10.1007/978-3-540-71050-9">DOI</a></span></li>
    </ul>
  </div>
</section>
