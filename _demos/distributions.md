---
layout: academic
title: The distributions lab
description: Sixteen famous curves, each with real data that belongs to it, and the roads between them. Walk from a game of dice to the zeros of the zeta function, or bring your own numbers.
short: "Sixteen famous curves, each with real data that belongs to it."
lead: Sixteen famous curves, each with real data that belongs to it, and the roads between them. Walk from a game of dice to the zeros of the zeta function, or bring your own numbers.
topic: Probability · Sixteen real data sets
demo: distributions
order: 0.96
figure: distributions
color: blue
math: true
story: true
---

<section class="story" data-for="distributions-demo" aria-label="The story">
  <ol>
    <li data-do="click [data-view='map'];click [data-go='binomial'];click [data-set='0'];set a 0.3333">
      <h2>Twelve dice</h2>
      <p>In February 1894 the zoologist Raphael Weldon writes to Francis Galton about a very long game. Twelve dice have been thrown 26,306 times, and after each throw somebody has counted the fives and sixes. The bars below are his numbers. A fair die shows a five or a six one time in three, and the line is what fair dice should do. They seem to agree.</p>
    </li>
    <li data-do="click [data-view='map'];click [data-go='binomial'];click [data-set='0'];set a 0.3333">
      <h2>A doubt</h2>
      <p>Look closer. There are slightly too many fives and sixes. Is that luck? In 1900 Karl Pearson finds a way to ask. Take the differences between the bars and the line, square them, divide each by what you expected, and add them up. For these dice he can say that luck gets this far about once in ten thousand games. So the dice were not fair. In 2009 a machine repeated the whole game with other dice. Press its button to see how that went.</p>
    </li>
    <li data-do="click [data-view='map'];click [data-go='poisson']">
      <h2>Killed by a horse</h2>
      <p>Now throw many more dice, and give each a much smaller chance. You arrive at the Poisson curve, which is the one for rare accidents. From 1875 to 1894 the Prussian army wrote down who was killed by the kick of a horse. Ladislaus von Bortkiewicz put ten of its corps into a book in 1898. In 109 of 200 yearly reports nobody had died. In one there were four. No corps was cursed. This is what plain bad luck looks like.</p>
    </li>
    <li data-do="click [data-view='map'];click [data-go='exponential']">
      <h2>The wait in between</h2>
      <p>You can also look at the time between two accidents. If nothing plans them, short waits are the most common, and a long wait tells you nothing about how much longer it will be. For this I need more than 122 deaths, so here is something that happens by luck every ten minutes, all day, and is written down for ever. These are the waits between the blocks of Bitcoin in 2024.</p>
    </li>
    <li data-do="click [data-view='map'];click [data-go='normal'];click [data-set='1']">
      <h2>5,738 chests</h2>
      <p>Add six waits together, then many more, and the famous bell appears. In 1846 Adolphe Quetelet found it in the chests of 5,738 Scottish soldiers, and he believed that nature aims at one average man and misses. But his fit is not that good. More than a century later Stephen Stigler looked up the medical journal that the numbers came from. Quetelet had copied some of them wrongly. Press “Corrected”, and the curve fits.</p>
    </li>
    <li data-do="click [data-view='map'];click [data-go='t'];set a 3">
      <h2>The brewer’s cards</h2>
      <p>William Gosset works for Guinness in Dublin, where an experiment gives you a few numbers and not thousands. How sure can you be of an average of four? He writes the heights of 3,000 criminals on cards, shuffles them and deals hands of four. The bell, dashed here, would make him too sure. The right curve has thicker ends. Guinness lets him publish only under another name, so he signs the paper “Student”. These are his cards, and you can deal them again.</p>
    </li>
    <li data-do="click [data-view='map'];click [data-go='cauchy']">
      <h2>A peak at CERN</h2>
      <p>With hands of two cards the ends are so thick that the curve has no average at all. That is the Cauchy curve, and it looks like something that only a mathematician would want. But here it is again in 10,851 collisions at CERN, each of which sent out two muons. Put their energies and directions together and you get a mass. The peak is the Z boson. It lives for such a short time that its mass is not one sharp number, and quantum mechanics gives it this shape.</p>
    </li>
    <li data-do="click [data-view='map'];click [data-go='wigner']">
      <h2>Tea at Princeton</h2>
      <p>The last walk is a long one. In April 1972 Hugh Montgomery tells Freeman Dyson over tea what he has found about the zeros of Riemann’s zeta function, the numbers that control the primes. Dyson knows the formula already. Physicists use it for the energy levels of heavy atoms, which push each other away. The bars are the gaps between the first 100,000 zeros. Nobody threw any dice here. Everything about these numbers is fixed, and still they follow a curve.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="distributions-demo" data-base="{{ '/assets/profile/data/' | relative_url }}">
  <div class="demo-controls">
    <div class="demo-seg" role="group" aria-label="What to look at">
      <button type="button" class="is-on" aria-pressed="true" data-view="map">The map</button>
      <button type="button" aria-pressed="false" data-view="own">Your own numbers</button>
    </div>
    <span class="demo-caption" data-role="status" role="status">Loading the data</span>
  </div>
  <div data-panel="map">
    <div class="lab-bench">
      <div>
        <div class="lab-head"><h3 data-role="name">Binomial</h3><span class="lab-say" data-role="say"></span></div>
        <canvas data-role="chart" height="260" style="touch-action: pan-y; cursor: crosshair" role="img" aria-label="The real data as bars and the curve of the distribution as a line"></canvas>
        <p class="demo-caption"><span data-role="probe">Bars are the data, the line is the curve.</span> <span data-role="ghost"></span></p>
        <div class="demo-controls">
          <label><span data-role="a-name">p</span> <input type="range" min="0" max="1" step="0.0001" value="0.3333" data-role="a" /> <span class="v" data-role="a-out"></span></label>
          <label><span data-role="b-name"></span> <input type="range" min="0" max="1" step="0.01" value="0" data-role="b" /> <span class="v" data-role="b-out"></span></label>
          <div class="demo-seg"><button type="button" data-role="fit">Best fit</button><button type="button" data-role="again" hidden>Again</button></div>
        </div>
      </div>
      <div class="lab-side">
        <div class="demo-seg" role="group" aria-label="Which data" data-role="sets" hidden></div>
        <p data-role="about"></p>
        <div class="demo-readout" data-role="readout"></div>
      </div>
    </div>
    <div class="lab-map">
      <canvas data-role="map" height="390" style="touch-action: auto; cursor: default" aria-hidden="true"></canvas>
      <button type="button" aria-pressed="false" data-go="betabin">Beta-binomial</button>
      <button type="button" aria-pressed="false" data-go="binomial">Binomial</button>
      <button type="button" aria-pressed="false" data-go="poisson">Poisson</button>
      <button type="button" aria-pressed="false" data-go="negbin">Negative binomial</button>
      <button type="button" aria-pressed="false" data-go="lognormal">Log-normal</button>
      <button type="button" aria-pressed="false" data-go="normal">Normal</button>
      <button type="button" aria-pressed="false" data-go="uniform">Uniform</button>
      <button type="button" aria-pressed="false" data-go="exponential">Exponential</button>
      <button type="button" aria-pressed="false" data-go="weibull">Weibull</button>
      <button type="button" aria-pressed="false" data-go="wigner">Wigner</button>
      <button type="button" aria-pressed="false" data-go="t">Student’s t</button>
      <button type="button" aria-pressed="false" data-go="chisq">Chi-squared</button>
      <button type="button" aria-pressed="false" data-go="gamma">Gamma</button>
      <button type="button" aria-pressed="false" data-go="gumbel">Gumbel</button>
      <button type="button" aria-pressed="false" data-go="cauchy">Cauchy</button>
      <button type="button" aria-pressed="false" data-go="pareto">Pareto</button>
    </div>
    <p class="demo-caption">Click a curve to walk there. Each road says what turns one curve into the other.</p>
    <div class="lab-formulas">
<div data-formula="betabin">

$$p(k)=\binom{n}{k}\int_0^1 p^k(1-p)^{n-k}\,\frac{p^{a-1}(1-p)^{b-1}}{B(a,b)}\,dp$$

</div>
<div data-formula="binomial">

$$p(k)=\binom{n}{k}p^k(1-p)^{n-k}$$

</div>
<div data-formula="poisson">

$$p(k)=e^{-\lambda}\frac{\lambda^k}{k!}$$

</div>
<div data-formula="negbin">

$$p(k)=\int_0^\infty e^{-\lambda}\frac{\lambda^k}{k!}\,g(\lambda)\,d\lambda,\quad g\ \text{a gamma density}$$

</div>
<div data-formula="lognormal">

$$f(x)=\frac{1}{x\,\sigma\sqrt{2\pi}}\,e^{-(\log x-\mu)^2/2\sigma^2},\quad x>0$$

</div>
<div data-formula="normal">

$$f(x)=\frac{1}{\sigma\sqrt{2\pi}}\,e^{-(x-\mu)^2/2\sigma^2}$$

</div>
<div data-formula="uniform">

$$f(x)=1,\quad 0\le x\le 1$$

</div>
<div data-formula="exponential">

$$f(x)=\frac1m\,e^{-x/m},\quad x\ge 0$$

</div>
<div data-formula="weibull">

$$P(X>x)=e^{-(x/\lambda)^k},\quad x\ge 0$$

</div>
<div data-formula="wigner">

$$f(s)=\frac{32}{\pi^2}\,s^2\,e^{-4s^2/\pi},\quad s\ge 0$$

</div>
<div data-formula="t">

$$f(x)=\frac{\Gamma(\frac{\nu+1}{2})}{\sqrt{\nu\pi}\,\Gamma(\frac{\nu}{2})}\Bigl(1+\frac{x^2}{\nu}\Bigr)^{-\frac{\nu+1}{2}}$$

</div>
<div data-formula="chisq">

$$f(x)=\frac{x^{\nu/2-1}e^{-x/2}}{2^{\nu/2}\,\Gamma(\nu/2)},\quad x>0$$

</div>
<div data-formula="gamma">

$$f(x)=\frac{x^{k-1}e^{-x/\theta}}{\Gamma(k)\,\theta^k},\quad x>0$$

</div>
<div data-formula="gumbel">

$$P(X\le x)=\exp\bigl(-e^{-(x-\mu)/\beta}\bigr)$$

</div>
<div data-formula="cauchy">

$$f(x)=\frac{1}{\pi}\,\frac{\gamma}{\gamma^2+(x-x_0)^2}$$

</div>
<div data-formula="pareto">

$$f(x)=\frac{\alpha\,x_0^{\alpha}}{x^{\alpha+1}},\quad x\ge x_0$$

</div>
    </div>
  </div>
  <div data-panel="own" hidden>
    <div class="lab-own">
      <div>
        <label class="lab-numbers">Paste your numbers here <textarea data-role="numbers" rows="6" spellcheck="false"></textarea></label>
        <p class="demo-caption"><span data-role="count"></span> They stay in this browser.</p>
        <div class="demo-seg small-words" role="group" aria-label="Examples" data-role="samples">
          <button type="button" data-sample="tide" class="is-on" aria-pressed="true">Sea levels</button>
          <button type="button" data-sample="fire" aria-pressed="false">Fires</button>
          <button type="button" data-sample="height" aria-pressed="false">Heights</button>
          <button type="button" data-sample="horse" aria-pressed="false">Horse kicks</button>
        </div>
        <ol class="lab-ranking" data-role="ranking" aria-label="Curves, best first"></ol>
      </div>
      <div>
        <canvas data-role="own" height="270" style="touch-action: pan-y; cursor: default" role="img" aria-label="Your numbers as bars with the chosen curve"></canvas>
        <div>
          <canvas data-role="qq" height="290" style="touch-action: pan-y; cursor: default" role="img" aria-label="Each number against the place where the chosen curve would put it"></canvas>
          <p class="demo-caption">If the curve is right, the dots follow the line. Look at the ends first.</p>
        </div>
      </div>
    </div>
  </div>
</div>

<div class="explanation" markdown="1">

## What a road is

Every line on the map is a real statement, and the picture between two curves is computed and not drawn. Take the road from the dice to the horses. With $$n$$ tries and a chance of $$\lambda/n$$ each,

$$\binom{n}{k}\Bigl(\frac{\lambda}{n}\Bigr)^k\Bigl(1-\frac{\lambda}{n}\Bigr)^{n-k}\;\longrightarrow\;e^{-\lambda}\frac{\lambda^k}{k!}\qquad(n\to\infty).$$

A corps has thousands of men, and each of them meets a horse every day. Nobody knows $$n$$ or $$p$$, and it does not matter, since only the product $$\lambda=np$$ is left. That is why one formula with one number can describe accidents, typing errors and radioactive atoms.

{% include fig.liquid name="di-road" alt="Binomial probabilities approaching the Poisson distribution" caption="Bars are the binomial distribution with λ = 0.61, the rate of the horse kicks. Dots are the Poisson distribution. With ten tries you can hardly tell them apart." %}

Some roads add things up and some take the largest. Some only change the ruler. On the road to the Pareto curve, a number $$X$$ becomes $$e^X$$, so sums turn into products and a decent tail turns into a wild one.

## Three curves in one formula

I did not expect this one. The uniform, the exponential and the Pareto curve are the same family with one parameter $$\xi$$:

$$f(x)=(1+\xi x)^{-1/\xi-1},\qquad x\ge 0,\quad 1+\xi x>0.$$

At $$\xi=-1$$ it is flat and stops at 1. At $$\xi=0$$ it is $$e^{-x}$$. Above zero it falls like a power of $$x$$, and the Danish fires are near $$\xi=0.73$$. When you walk from one to the other, only $$\xi$$ moves. This is the generalised Pareto family, and a theorem of Balkema, de Haan and Pickands says that it is what remains when you look only at values above a very high level, for most distributions that you meet.

{% include fig.liquid name="di-family" alt="Four members of the generalised Pareto family" caption="Four members of the family." %}

## When the average stops working

For the fires the tail index is $$\alpha\approx1.37$$. A Pareto variable has a mean only if $$\alpha>1$$ and a variance only if $$\alpha>2$$. So the average fire exists, but the average is ruled by a few giants. Of 2,167 fires, the 22 largest cost 18% of all the money.

The Cauchy curve is worse. The average of $$n$$ independent Cauchy variables has the same distribution as a single one, because its characteristic function is $$e^{-\lvert t\rvert}$$ and

$$\Bigl(e^{-\lvert t/n\rvert}\Bigr)^n=e^{-\lvert t\rvert}.$$

Measuring a thousand times is then no better than measuring once. The law of large numbers does not fail here by accident. It needs a mean, and there is none.

{% include fig.liquid name="di-mean" alt="Running averages of normal, Pareto and Cauchy values" caption="Running averages of up to 100,000 values, six runs each. The normal average settles at once. The Pareto one does so slowly and with jumps. The Cauchy average never settles, however long you wait." %}

## Why the zeros keep their distance

Take a large random matrix with complex entries that is equal to its conjugate transpose. The joint density of its eigenvalues contains the factor $$\prod_{i<j}(\lambda_i-\lambda_j)^2$$, so two eigenvalues that are close together are very unlikely. For matrices of size two you can compute the gap by hand, and with the mean set to one you get the curve on the map, which starts like $$s^2$$. For large matrices it is still very close.

Points that ignore each other have gaps below a tenth of the average 9.5% of the time. Among the 99,999 gaps between the zeros there are 79 of them, which is 0.08%, and the smallest gap is 0.022. Nobody has proved that the zeros follow this law. Montgomery’s theorem covers a part of it, under the Riemann hypothesis.

{% include fig.liquid name="di-gaps" alt="Zeros of zeta next to random points, and the density of small gaps" caption='Above, zeros number 50,001 and following, and as many random points on the same stretch. Below, the density of small gaps. The zeros keep even more distance than the matrices do. <a href="https://www.ams.org/journals/mcom/1987-48-177/S0025-5718-1987-0866115-0/">Odlyzko</a> found that the two get closer for zeros much further up.' %}

## Where the curves do not fit

I kept the misfits. The peak at CERN is 4.9 GeV wide, but the Z itself is only 2.5 GeV wide, because the detector blurs every mass by about 1.6 GeV. The shoulder on its left comes from muons that lost energy to light, and from pairs that never were a Z. There are 39 counties with more than a million people, and the log-normal curve expects 24. And for the waits between blocks I left out 214 of 53,472, since they are negative. The miners set their own clocks. Student’s heights are whole inches, so his hands of four often give the same average, and some bars come out too high.

{% include fig.liquid name="di-blur" alt="The mass of muon pairs and the true width of the Z" caption="The peak from CERN. The dashed curve has the same area and the true width of the Z." %}

Pearson’s test also gets harder to please when there is more data. With 200 reports about horses almost any decent curve passes. With fifty thousand waits, even the wrong clocks of the miners would be enough to fail. That is why I give the largest gap between the data and the curve instead when there are many numbers.

## Your own numbers

The second tab fits up to ten curves by maximum likelihood and sorts them by Akaike’s criterion, $$2k-2\log L$$, where $$k$$ is the number of parameters. The list shows how much worse each curve is than the best one. A difference below 2 means very little, and one above 10 means a lot. Whole numbers such as counts get their own four candidates. None of this tells you that the best curve is true, only that the others are worse. The plot of dots shows you where it goes wrong, and with money it is usually at the ends.

{% include fig.liquid name="di-fit" alt="Six curves fitted to the Danish fires" caption="The Danish fires, as an example. <span class='w'>Left</span><span class='n'>Above</span>, Akaike’s number minus the smallest one. <span class='w'>Right</span><span class='n'>Below</span>, the plot of dots for the best two. The log-normal curve does not believe in the giants, and the Pareto curve expects even larger ones." %}

## Sources

Weldon’s dice, the horse kicks, the word “may” and the families in Saxony are in the R package [vcd](https://search.r-project.org/CRAN/refmans/vcd/html/WeldonDice.html), the soldiers in [HistData](https://rdrr.io/cran/HistData/man/ChestSizes.html), the fires in evir, and the sea levels in [ismev](https://rdrr.io/cran/ismev/man/portpirie.html). I took them from [Rdatasets](https://github.com/vincentarelbundock/Rdatasets), and also Student’s criminals and the counties of the census of 2010. The game of 2009 is by [Zacariah Labby](https://gwern.net/doc/statistics/probability/2009-labby.pdf). The wind is from [Haslett and Raftery](https://search.r-project.org/CRAN/refmans/gstat/html/wind.html). The collisions are [open data from CMS](https://opendata.cern.ch/record/5208), and the true width of the Z is from the [Particle Data Group](https://pdglive.lbl.gov/Particle.action?node=S044). The blocks are the ones I checked for the [mining page]({{ '/demos/mining/' | relative_url }}). I computed the zeros with the Riemann–Siegel formula and checked that none is missing up to height 74,920.

The story follows the pages on [Bortkiewicz](https://www.york.ac.uk/depts/maths/histstat/bortkiewicz.pdf) at York and on [Quetelet’s numbers](https://ideas.repec.org/a/taf/amstat/v74y2020i3p301-306.html) by Eugene Gallagher, [Erich Lehmann](https://statistics.berkeley.edu/sites/default/files/tech-reports/541.pdf) on Student, and the [Institute for Advanced Study](https://www.ias.edu/about/publications/ias-letter/articles/2013-spring/primes-random-matrices) on the tea.

</div>
