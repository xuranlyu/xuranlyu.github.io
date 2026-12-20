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
</style>

<header class="page-head">
  <p class="eyebrow">Research note · Version 2 · December 2026</p>
  <h1>Salt access and the taste for chili</h1>
  <p>Chili reached China through its coasts, yet the cuisines that made it famous are inland. I ask whether access to salt, which the Qing state controlled through a monopoly, pushed inland households to season their food with chili instead, and whether that habit lasted. The project has not yet established any such effect; this page sets out what it would take.</p>
  <p class="actions">
    <a class="primary" href="{{ '/assets/pdf/salt-and-chili-note-v2.pdf' | relative_url }}">Read the note (PDF) <span>↗</span></a>
    <a class="text-link" href="#map">Explore the map <span>↓</span></a>
    <a class="text-link" href="{{ '/assets/salt-chili/notebook.html' | relative_url }}">Pilot notebook <span>↗</span></a>
    <a class="text-link" href="{{ '/thoughts/salt-and-chili/' | relative_url }}">The essay version <span>→</span></a>
  </p>
</header>

<section class="aside-row ruled" id="idea">
  <h2>The idea</h2>
  <div>
    <p>Two Guizhou gazetteers, for Yuqing county (an edition dated 1718) and Sizhou prefecture (a 1722 edition), carry the same sentence: the local Tu and Miao people use chili “in place of salt” (海椒，俗名辣火。土苗用以代鹽。). I have checked the Yuqing entry against a facsimile of the original page, where it closes a list of medicinal plants. The sentence shows that people did this, not why, and the year dates the edition, not the practice. Guizhou had no salt source of its own. Chili had been recorded earlier, in the east and north, as a garden plant and as a stand-in for pepper; these are the first texts I know of that say it replaced salt.</p>
    <p>Under the Qing salt monopoly every county was legally assigned to one salt district, and only that district’s licensed merchants could sell salt there. Assigned supply routes therefore changed abruptly at district borders. If chili and salt substitute in taste, places where salt was harder or dearer to get should have turned to chili earlier. Liang Pinghan has made a version of this argument for Sichuan and Hunan; what is missing is evidence where access to salt varies for reasons other than climate, migration and war.</p>
  </div>
</section>

<section class="aside-row ruled" id="adds">
  <h2>What this adds</h2>
  <div>
    <p>Nothing here is yet evidence that salt shaped taste. What the project adds is narrower:</p>
    <ol class="downloads">
      <li>It separates the salt territory a county was assigned in law, the salt that actually reached it, and what local writers recorded about seasoning. Any study that uses Qing salt borders as a source of variation, including recent work on trafficking and secret societies, needs to show that the border changed something on the ground.</li>
      <li>It gives a simple reason why such borders can fail exactly where they should matter most: with a crossing cost \(e\), the price jump at a border is at most \(\min(\Delta, e)\), and smuggling pays best where the forced extra cost \(\Delta\) is large.</li>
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
    <p>Written as Beckmann’s flow problem, a legal border is a no-flux condition \(\sigma \cdot n = 0\). If smuggling lets salt cross at a cost \(e\), a formal duality calculation shows the price can jump at the border by at most \(e\), so the first stage is at most \(\min(\Delta, e)\). Where the law forced salt furthest, smuggling paid best: the borders that should matter most may matter least. A straight-line proxy puts southern Hunan’s forced distance well above Ji’an’s, which fits the reports that Huai salt never arrived there.</p>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/ot_price_transect.png' | relative_url }}" alt="Left: delivered salt price along a line between two salt sources; the assigned price jumps at the legal border, but the price with smuggling jumps only by the crossing cost. Right: the border price jump equals the minimum of the forced extra cost and the crossing cost, for three crossing costs.">
      <figcaption>Smuggling caps the price jump at the crossing cost (illustrative).</figcaption>
    </figure>
    <figure class="article-figure">
      <img src="{{ '/assets/salt-chili/img/forced_distance_proxy.png' | relative_url }}" alt="Map of southern Hunan and Jiangxi with county seats on the nominal Huai side coloured by forced distance, and a strip plot: medians 709 km in Yongzhou, 576 in Baoqing, 473 in Hengzhou and 336 in Ji'an.">
      <figcaption>Straight-line forced distance for county seats on the nominal Huai side (equal field prices assumed; a ranking to check, not a measurement).</figcaption>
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
    <p>The project began as a question raised with Professor Luis Locay at the University of Miami. Comments are welcome.</p>
    <ul class="downloads">
      <li><a class="text-link" href="{{ '/assets/pdf/salt-and-chili-note-v2.pdf' | relative_url }}">Research note, version 2 (PDF)</a></li>
      <li><a class="text-link" href="https://github.com/xuranlyu/xuranlyu.github.io/blob/main/assets/salt-chili/salt-chili-pilot.ipynb">Pilot notebook (.ipynb, on GitHub)</a></li>
      <li><a class="text-link" href="{{ '/assets/salt-chili/data/pilot_province_panel.csv' | relative_url }}" download>Province data (CSV)</a> · <a class="text-link" href="{{ '/assets/salt-chili/data/pilot_sensitivity.csv' | relative_url }}" download>Rank correlations (CSV)</a> · <a class="text-link" href="{{ '/assets/salt-chili/data/early_chili_records.csv' | relative_url }}" download>Early records (CSV)</a> · <a class="text-link" href="{{ '/assets/salt-chili/data/huai_yue_border_prefectures.csv' | relative_url }}" download>Border prefectures (CSV)</a> · <a class="text-link" href="{{ '/assets/salt-chili/data/huai_yue_forced_distance_proxy.csv' | relative_url }}" download>Forced distance (CSV)</a> · <a class="text-link" href="{{ '/assets/salt-chili/data/liang_sichuan_salt_per_capita.csv' | relative_url }}" download>Sichuan salt series (CSV)</a></li>
    </ul>
  </div>
</section>
