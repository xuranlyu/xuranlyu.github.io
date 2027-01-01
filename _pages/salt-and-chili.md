---
layout: academic
title: Salt access and the taste for chili
permalink: /research/salt-and-chili/
description: Work in progress on whether expensive salt in Qing China is part of the reason inland provinces eat so much chili.
math: true
---

<style>
  .paper { max-width: 44rem; padding-block: clamp(1.8rem, 4vw, 3rem) var(--section); }
  .paper h1 { font-size: clamp(1.9rem, 4vw, 2.3rem); }
  .paper h2 { font-size: 1.4rem; margin-top: 2.6rem; }
  .paper h2 + p { margin-top: 0.7rem; }
  .paper figure { margin: 1.7rem 0 1.9rem; }
  .paper figure img, .paper figure video { display: block; width: 100%; height: auto; background: #fff; }
  .paper figcaption { margin-top: 0.6rem; }
  .paper iframe { width: 100%; height: 600px; border: 1px solid var(--line); background: #fff; margin-top: 1rem; }
  .paper ul { padding-left: 1.1rem; margin-top: 0.7rem; }
  .paper li + li { margin-top: 0.4rem; }
</style>

<article class="paper">

<h1>Salt access and the taste for chili</h1>
<p class="meta">Xuran Lyu. Work in progress, December 2026.</p>

<p>Chili came to China by sea, but the provinces best known for eating it, like Sichuan, Hunan and Guizhou, are inland. One possible reason is salt. Under the Qing salt monopoly every county was assigned to a salt district and could legally buy only from that district’s merchants, so some inland counties got their salt from very far away. I want to know whether people there turned to chili because salt was expensive or hard to get.</p>

<p>The project started from a question I discussed with Professor <a href="https://people.miami.edu/profile/0e200e11fe01f4c48fe8c6f5370c5e23">Luis Locay</a> at the University of Miami. I don’t have an answer yet. This page is what I have found so far. There is also a longer working paper with the proofs; please <a href="mailto:{{ site.data.socials.email }}?subject=Salt%20and%20chili%20working%20paper">email me</a> if you would like a copy.</p>

<h2>Chili in place of salt</h2>

<p>The most direct evidence I have is one sentence. The gazetteers of Yuqing county (1718) and Sizhou prefecture (1722), both in Guizhou, say that the Tu and Miao people use chili in place of salt (海椒，俗名辣火。土苗用以代鹽。). The same official, Jiang Shen, compiled both books, so I count them as one source. Guizhou had no salt of its own. The sentence doesn’t say why people did this, or since when.</p>

<figure>
  <img src="{{ '/assets/salt-chili/img/early_chili_records.png' | relative_url }}" alt="Timeline of early chili records in China from 1591 to 1722, one row per place. The first records are from Zhejiang and Shandong. The last two, Yuqing 1718 and Sizhou 1722 in Guizhou, are ringed because they say chili was used in place of salt.">
  <figcaption>Early records of chili in China, by year of the edition. Most of these I know only from secondary sources.</figcaption>
</figure>

<h2>Who actually got the salt</h2>

<p>My first plan was to compare counties on two sides of a salt district border, since the legal supplier changes there and the weather hardly does. The border between the Huai and Guangdong districts in southern Hunan looked like the right place. It wasn’t. Memorials of 1818 and 1824, quoted by Huang Guoxin (2005), report that the Huai salt assigned to Hengzhou, Yongzhou and Baoqing never really arrived.</p>

<p>Smuggling makes this a general problem. Suppose the legal route costs \(\Delta\) more than the cheapest one, and carrying salt illegally across the border costs \(e\). Then the price gap at the border can’t be larger than \(\min(\Delta, e)\). A border that forces a long detour may just produce more smuggling, with little difference in price.</p>

<figure>
  <video controls loop muted playsinline preload="metadata" poster="{{ '/assets/salt-chili/img/salt_border_cliff.jpg' | relative_url }}" aria-label="A price landscape with a red cliff along the legal border. As the cost of smuggling falls from 50 to 0, the cliff shrinks from 49 to 0 and smuggled salt supplies more of the Huai side.">
    <source src="{{ '/assets/salt-chili/img/salt_border_cliff.mp4' | relative_url }}" type="video/mp4">
  </video>
  <figcaption>The same idea in a made-up landscape. Height is the price of salt, and the red cliff is the price gap at the border. When smuggling gets cheaper, the cliff shrinks.</figcaption>
</figure>

<p>To see how large \(\Delta\) could have been, I computed the cost of moving salt over the 1820 river network, counting a kilometer by river as a fifth of a kilometer by land. Guangdong salt comes out cheaper for 55 of the 59 county seats in Hunan that were assigned Huai salt. The median \(\Delta\) is 146 km in Yongzhou but only 20 km in Ji’an, in Jiangxi, because the Gan River brings Huai salt there cheaply. This assumes salt cost the same at both sources, so I trust the ranking more than the numbers.</p>

<figure>
  <img src="{{ '/assets/salt-chili/img/salt_border_relief.png' | relative_url }}" alt="Relief model of southern Hunan, Jiangxi and Guangdong with a red wall along the legal salt border. A white column stands on each of 30 county seats assigned Huai salt. The columns are tall in the southwest, up to 161 km at Jianghua, and short in Ji'an, 3 km at Yongfeng.">
  <figcaption>The white columns are 30 county seats near the border that were assigned Huai salt, and their height is \(\Delta\). The land is real elevation drawn ten times too tall, and the rivers are today’s. Terrain: Mapzen, AWS Terrain Tiles. Rivers: Natural Earth. Boundaries: CHGIS (2016), Huang (2005).</figcaption>
</figure>

<figure>
  <img src="{{ '/assets/salt-chili/img/river_route_forced_cost.png' | relative_url }}" alt="Left: map of Hunan and Jiangxi shaded by the extra cost of the legal salt route, highest in Yongzhou and southern Baoqing and low in Ji'an and northern Jiangxi. Right: the extra cost for each county seat in ten prefectures, with a river kilometer counted as a third, a fifth and a tenth of a land kilometer.">
  <figcaption>Extra cost of the legal route, in land kilometers. The right panel repeats it with a river kilometer counted as a third and a tenth. Rivers and boundaries from CHGIS (2016), salt districts from Huang (2005).</figcaption>
</figure>

<h2>Provinces</h2>

<p>Lan Yong (2001) scored how much chili goes into the recipes of twelve provincial cookbooks from the 1970s and 80s. The four inland provinces that brought in their salt have a median score of 13.6. The seven coastal ones, which used sea salt, have 8.3.</p>

<p>I wouldn’t read much into this. With twelve provinces there is no way to separate salt from weather, and Lan’s own explanation is damp winters with little sun. Sichuan has by far the hottest food, and it had its own salt wells.</p>

<figure>
  <img src="{{ '/assets/salt-chili/img/pilot_salt_chili.png' | relative_url }}" alt="Left: chili score for twelve provinces, highest in Sichuan and Hunan. Right: chili score against distance to the supplying salt district; the rank correlation is 0.64 for all twelve provinces and 0.19 for the eight with a positive distance.">
  <figcaption>Chili scores from Lan (2001), Table 14, against how each provincial capital got its salt.</figcaption>
</figure>

<h2>Map</h2>

<p>Move the slider to see the early records appear. It is easier to use <a href="{{ '/assets/salt-chili/map.html' | relative_url }}">in its own window</a>.</p>

<iframe src="{{ '/assets/salt-chili/map.html' | relative_url }}" title="Map of Qing salt districts and early records of chili in China" loading="lazy"></iframe>

<h2>What I need next</h2>

<p>Salt prices by county. I’m starting in Jiangxi, with Wan’an on the Huai side and Xingguo and Gan on the Guangdong side, to check whether the border changed what people paid. If it didn’t, salt prices can’t explain a difference in chili there. After that I need every surviving gazetteer for the same counties, including the ones that never mention chili.</p>

<p>If you know of salt price records for southern Jiangxi, please write to me.</p>

<h2>Data and code</h2>

<p>The <a href="{{ '/assets/salt-chili/notebook.html' | relative_url }}">provincial notebook</a>, the <a href="{{ '/assets/salt-chili/river-network-notebook.html' | relative_url }}">river network notebook</a> and the <a href="https://github.com/xuranlyu/xuranlyu.github.io/tree/main/assets/salt-chili/data">data files</a>.</p>

<p>Correction: the river notebook gives a rank correlation of 0.74 to 0.77 between the river costs and straight-line distances. I had matched counties by name only, which mixed in counties of the same name elsewhere. Matched correctly it is 0.95 to 0.98.</p>

<h2>Sources</h2>

<ul>
  <li>CHGIS, Version 6 (2016). 1820 layers. © Fairbank Center for Chinese Studies and the Institute for Chinese Historical Geography at Fudan University. <a href="https://doi.org/10.7910/DVN/ST5KKM">Harvard Dataverse</a>.</li>
  <li>Huang Guoxin 黄国信 (2005). 清代“淮粤之争”中的边界. <em>历史人类学学刊</em> 3(1), 31–76.</li>
  <li>Lan Yong 蓝勇 (2001). 中国饮食辛辣口味的地理分布及其成因研究. <em><a href="https://www.dlyj.ac.cn/CN/10.11821/yj2001020014">地理研究</a></em> 20(2), 229–237.</li>
  <li>Liang Pinghan 梁平汉 (c. 2014). <a href="https://jzyc.xmu.edu.cn/info/1012/1123.htm">中国烹饪创新背后的经济动力：以川菜发展历程为例</a>. Manuscript. He makes a version of the salt argument for Sichuan and Hunan.</li>
  <li>《餘慶縣志》 (1718), compiled by Jiang Shen 蔣深, juan 7. <a href="https://www.shidianguji.com/book/NA03130/chapter/1m6l9ggqxmybj">Facsimile</a>.</li>
  <li>《思州府志》 (1722), compiled by Jiang Shen 蔣深, juan 4.</li>
</ul>

</article>
