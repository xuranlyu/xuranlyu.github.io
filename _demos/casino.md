---
layout: academic
title: A casino where most people win
description: Four hundred guests around a roulette wheel. The house keeps one chip in 37, and still most of them go home with a profit. How far can a casino take this, and who pays for it?
short: "The house keeps one chip in 37, and still most of the guests go home with a profit."
lead: My casino keeps one chip out of 37 and never cheats. Can it still send most of its guests home with a profit? It can. After 35 spins 62% of them are ahead, and every one of them has played a losing game.
topic: Probability · Roulette
demo: casino
order: 1.87
figure: casino
color: gold
math: true
story: true
---

<section class="story" data-for="casino-demo" aria-label="The story">
  <ol>
    <li data-do="click [data-zero='1']; click [data-wheel='0']; set close 35; click [data-bet='red']">
      <h2>Four hundred guests</h2>
      <p>Each guest walks in with 127 chips and has a wheel to himself. He puts one chip on red, 35 times, and then the casino closes. The towers are the chips that are left. Blue is ahead, brown is behind. The wheel in the middle belongs to the guest with the dark top.</p>
    </li>
    <li data-do="click [data-bet='red']; click [data-zero='0']">
      <h2>Take the zero away</h2>
      <p>Without the zero, red comes up in half of the spins, and nobody has an advantage. The golden line is the account of the house. It goes up and down around nothing. The house lives on one green pocket.</p>
    </li>
    <li data-do="click [data-zero='1']; set close 35; click [data-bet='one']">
      <h2>One number</h2>
      <p>Put the zero back, and let everybody bet his chip on 17. It comes once in 37 spins and pays 35 chips. On average a guest loses exactly what he lost on red. But look at the towers at closing time. Most of them are blue.</p>
    </li>
    <li data-do="set close 36; click [data-bet='one']">
      <h2>One spin too many</h2>
      <p>Now the casino closes one spin later. One hit brought in 35 chips, and it has to pay for 35 lost ones. That is no profit any more. Only 25.4% of the guests are ahead.</p>
    </li>
    <li data-do="set close 35; click [data-bet='double']">
      <h2>Always double</h2>
      <p>Back to red, with an old system. Double your stake after every loss, and start again with one chip after every win. With this 83.1% go home with a profit. Look for the ones who do not.</p>
    </li>
    <li data-do="set close 35; click [data-bet='red']; click [data-wheel='1']">
      <h2>All at one wheel</h2>
      <p>One wheel for everybody, and all of them on red. They win together and they lose together. The average has not changed at all, for them or for the house. But now the house has bad evenings, and many of them.</p>
    </li>
    <li data-do="click [data-wheel='0']; set close 35; click [data-bet='red']">
      <h2>Your casino</h2>
      <p>Choose the bet, the number of zeros and the closing time. You can make almost everybody a winner, or almost nobody. You cannot make them richer on average.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="casino-demo">
  <div class="demo-controls">
    <div class="demo-seg small-words" role="group" aria-label="What the guests bet on">
      <button type="button" data-bet="red" class="is-on" aria-pressed="true">Red</button><button type="button" data-bet="dozen" aria-pressed="false">1 to 12</button><button type="button" data-bet="one" aria-pressed="false">One number</button><button type="button" data-bet="double" aria-pressed="false">Doubling</button>
    </div>
    <div class="demo-seg small-words" role="group" aria-label="How many wheels there are">
      <button type="button" data-wheel="0" class="is-on" aria-pressed="true">A wheel each</button><button type="button" data-wheel="1" aria-pressed="false">All at one wheel</button>
    </div>
  </div>
  <canvas data-role="floor" class="cs-floor" role="application" aria-label="A roulette wheel in the middle of four hundred towers of chips, one for each guest. Drag or use the arrow keys to turn it."></canvas>
  <p class="demo-caption cs-caption" data-role="caption"></p>
  <canvas data-role="books" class="cs-books" role="img" aria-label="The account of the house through the evening, and how many evenings end"></canvas>
  <p class="demo-caption">What the house has won from all 400 guests, in chips. The faint lines are the evenings before this one. The bars on the right show how up to 2,000 other evenings end, and brown ones are losses for the house.</p>
  <div class="demo-controls cs-knobs">
    <div class="demo-seg small-words" role="group" aria-label="Zeros on the wheel">
      <button type="button" data-zero="0" aria-pressed="false">No zero</button><button type="button" data-zero="1" class="is-on" aria-pressed="true">0</button><button type="button" data-zero="2" aria-pressed="false">0, 00</button><button type="button" data-zero="3" aria-pressed="false">0, 00, 000</button>
    </div>
    <label>Closing time after <input type="range" min="5" max="105" step="1" value="35" data-role="close"> <span class="v"><span data-role="close-out">35</span> spins</span></label>
  </div>
  <div class="demo-readout">
    <div><span class="k">guests who are ahead</span><span class="v" data-role="ahead">–</span></div>
    <div><span class="k">the exact chance to be ahead</span><span class="v" data-role="exact">–</span></div>
    <div><span class="k">chips won by the house</span><span class="v" data-role="house">–</span></div>
    <div><span class="k">evenings lost by the house</span><span class="v" data-role="lost">–</span></div>
  </div>
</div>

<style>
  .cs-floor { height: clamp(290px, 54vw, 560px); }
  .cs-books { height: 220px; margin-top: 1rem; }
  #casino-demo canvas.cs-books, #casino-game canvas { cursor: default; touch-action: auto; }
  .cs-caption { min-height: 1.6em; }
  .cs-knobs { margin: 1.4rem 0 0.5rem; gap: 0.9rem 2rem; }
  .cs-line { height: 260px; }
  .explanation .rule { margin: 1.4rem 0; padding-left: 1.1rem; border-left: 3px solid var(--line); color: var(--ink); }
  .cs-turn { display: block; width: 100%; height: clamp(290px, 50vw, 440px); }
  .explanation figure.cs { margin: 1.9rem 0 2.3rem; }
  .explanation figure.cs figcaption { margin-top: 0.8rem; }
</style>

<div class="explanation" markdown="1">

## No system changes the average

A chip on $$k$$ of the 36 numbers wins with probability $$\frac k{37}$$. Then you get 36 chips for every $$k$$ that you put down, your own included. So one chip on red, on a dozen or on a single number is worth, on average,

$$
\frac{k}{37}\cdot\frac{36}{k}-1=-\frac1{37}.
$$

The $$k$$ cancels. Every place on the table is equally bad.

{% include fig.liquid name="cs-scales" alt="Three pairs of weights, each balanced at the same point a little to the left of zero" caption="One chip on red, on a dozen and on one number. The size of a weight is its probability. All three balance at the same point, 1/37 to the left of zero." %}

Now let somebody play a whole evening, and let him be clever. Let $$X_n$$ be his chips after $$n$$ spins, and $$H_n$$ his stake in spin $$n$$. He can choose it as he likes, from everything that he has seen up to then, the last hundred numbers, his losses, the weather. Call all this $$\mathcal F_{n-1}$$. I assume only that the wheel does not remember anything. Then his next stake loses $$\frac1{37}$$ of itself, on average, whatever he has seen,

$$
\mathbb E[X_n\mid\mathcal F_{n-1}]=X_{n-1}-\tfrac1{37}H_n .
$$

So $$X_n$$ is a supermartingale, and if you give the losses back,

$$
X_n+\tfrac1{37}\sum_{j=1}^{n}H_j
$$

is a martingale. Its mean at closing time is the same as at the start. He may also go home earlier, as long as he does not need to see the future for it.

**Theorem.** _However he plays, a guest loses on average $$\frac1{37}$$ of all the chips that he puts on the table._
{: .rule }

With 35 chips on red that is 0.95 of a chip, and with 35 chips on number 17 it is the same. The guests who double put 118 chips on the table and lose 3.2. There are no other cases. The house does not have to know what you do.

On [my Counter-Strike map](/demos/fair-map/) the designer wanted both sides to be equal, and he could not make the line drift. Here somebody has paid for the drift. It is the zero.

## What the house can still choose

The average says nothing about how many people win. After 35 spins on red, 43.6% of the guests are ahead. On one number it is 61.7%. For this you need a single hit, because it pays 35 and you have lost at most 34 other chips. The chance is

$$
1-\Big(\frac{36}{37}\Big)^{35}\approx 0.617 .
$$

{% include fig.liquid name="cs-ends" alt="Two rows of bars. On red a hill around zero, on one number a few high bars far apart" caption="How 35 spins end. Both have the same mean, a loss of 0.95 chips." %}

Of every 100 people with one number, 38 lose all of their 35 chips and 37 win exactly one. The others win more, and some much more. That is where the money goes.

{% include fig.liquid name="cs-ahead" alt="The share of guests who are ahead, a sawtooth for one number and a slowly falling zigzag for red" caption="The share of guests who are ahead after each spin. For one number it falls down at 36, at 72 and at 108, when one more hit is needed." %}

So the closing time is worth a lot, and it costs nothing. At spin 35 my casino is full of winners. One spin later it is not.

<figure class="cs">
  <canvas id="casino-land" class="cs-turn" role="application" aria-label="Ridges of bars that drift down from winning to losing"></canvas>
  <figcaption>One chip on one number, from spin 11 to spin 104. The height of a bar is the chance to have won or lost this much. Each ridge belongs to a number of hits, and all of them slide down by one chip per spin. You can turn it.</figcaption>
</figure>

How far can this go? Suppose that a guest has $$x$$ chips and goes home as soon as he is $$g$$ ahead. His chips never become negative, and on average they do not grow. So

$$
(x+g)\cdot\mathbb P(\text{he gets there})\le x .
$$

With 127 chips and one chip as the aim, the chance is at most $$\frac{127}{128}$$, or 99.22%. The bound holds for every game that is not in his favour, as long as he cannot borrow.

And you can almost reach it. He puts one chip on red and doubles after every loss. The first win pays for all the losses and one chip more. He has enough for seven bets, because $$1+2+4+\dots+64=127$$. So he fails only if he loses seven times in a row, and he gets his chip with probability

$$
1-\Big(\frac{19}{37}\Big)^7\approx 0.9906 .
$$

On a wheel without a zero it would be $$1-2^{-7}$$, and that is $$\frac{127}{128}$$ on the nose.

So this casino sends 99 of 100 guests home with a profit, and it still makes money. The hundredth loses 127 chips and pays for everybody. On average a guest loses 0.21 of a chip.

{% include fig.liquid name="cs-double" alt="Lines that climb slowly and fall off a cliff now and then" caption="Forty guests who double, over 105 spins. They climb by one chip with each win. The cliffs are seven losses in a row." %}

This way to bet is called the martingale, and it is much older than the theorem. If you ask the people who play it, most of them will tell you that it works.

## If you have to double your money

Somebody has 100 chips and needs 200, tonight. Before, he wanted almost nothing, and nearly always got it. This is harder.

Suppose that he puts one chip on red each time. A win has probability $$p=\frac{18}{37}$$, a loss $$q=\frac{19}{37}$$, and

$$
p\cdot\frac qp+q\cdot\frac pq=q+p=1 .
$$

So $$\big(\frac qp\big)^{X_n}$$ is a martingale. It starts at $$\big(\frac{19}{18}\big)^{100}$$ and ends at 1 if he is broke and at $$\big(\frac{19}{18}\big)^{200}$$ if he has his 200 chips. If $$P$$ is the chance that he gets there, then

$$
\Big(\frac{19}{18}\Big)^{100}=(1-P)+P\Big(\frac{19}{18}\Big)^{200},
\qquad\text{so}\qquad
P=\frac1{1+\big(\frac{19}{18}\big)^{100}} .
$$

That is one in 224. If he puts all his chips on red at once, he has 48.65%.

{% include fig.liquid name="cs-stake" alt="A rising curve from almost zero to almost one half" caption="The chance to turn 100 chips into 200, if you always bet the same number of chips on red." %}

A small stake feels careful. But it means many bets, and each of them pays the house. Lester Dubins and Leonard Savage proved in 1965 that in a game like this nobody can do better than the boldest player. He always bets everything, or as much as he needs to get to his aim.

Try it. The dark line is the best chance that you still have, if you play boldly from now on. After each bet it moves for two reasons. One is luck, and luck is a martingale. The other is your mistakes. A bet that is not bold enough throws a part of your chance away before the wheel has even turned. The brown line is the chance at the start minus all your mistakes. It can even fall below zero, because good luck gives you time for more of them.

<div class="demo-widget" id="casino-game" markdown="0">
  <div class="demo-controls">
    <label>Your stake <input type="range" min="1" max="100" step="1" value="10" data-role="stake"> <span class="v" data-role="stake-out">10</span></label>
    <div class="demo-seg small-words">
      <button type="button" data-role="bet">Bet on red</button><button type="button" data-role="bold">Bold bet</button><button type="button" data-role="timid">One chip at a time</button><button type="button" data-role="fresh">New purse</button>
    </div>
  </div>
  <canvas data-role="line" class="cs-line" role="img" aria-label="Your best chance to get to 200 chips after each bet, and the chance at the start minus all your mistakes"></canvas>
  <p class="demo-caption cs-caption" data-role="say">100 chips. The aim is 200.</p>
  <div class="demo-readout">
    <div><span class="k">your chips</span><span class="v" data-role="purse">100</span></div>
    <div><span class="k">your best chance now</span><span class="v" data-role="best">–</span></div>
    <div><span class="k">thrown away by mistakes</span><span class="v" data-role="wasted">–</span></div>
    <div><span class="k">given by luck</span><span class="v" data-role="luck">–</span></div>
  </div>
</div>

This is the Doob decomposition, as a scoreboard. If $$Q$$ is the best chance, then

$$
Q(X_n)=Q(X_0)+\underbrace{\text{luck}_n}_{\text{a martingale}}-\underbrace{\text{mistakes}_n}_{\text{never goes down}} .
$$

You can lose without a single mistake, and you can win with many. Only the brown line says how well you have played. If you press the third button, you will see a guest who throws away 48.2% on average, one chip at a time.

## The strange curve of the boldest player

Let the aim be 1, and let $$Q(x)$$ be the chance of the boldest player who starts with $$x$$. If $$x\le\frac12$$, he bets all he has, and otherwise he bets what is missing. So

$$
Q(x)=\begin{cases}p\,Q(2x)&\text{for }x\le\frac12,\\[2pt] p+q\,Q(2x-1)&\text{for }x\ge\frac12.\end{cases}
$$

He doubles, or he drops the first binary digit. Take a random number $$U=0.\varepsilon_1\varepsilon_2\varepsilon_3\dots$$ in binary, with independent digits that are 0 with probability $$p$$ and 1 with probability $$q$$. Then $$\mathbb P(U\le x)$$ satisfies the same two equations, and so $$Q(x)=\mathbb P(U\le x)$$.

<figure class="cs">
  <canvas id="casino-surface" class="cs-turn" role="application" aria-label="A surface of crumpled curves that becomes a straight line in the middle"></canvas>
  <figcaption>The chance of the boldest player, for wheels on which red comes up in 8% to 92% of the spins. The golden curve is the real wheel. The dark ones are for 25% and 75%.</figcaption>
</figure>

If red has chance $$\frac12$$, this is the straight line $$Q(x)=x$$. For every other wheel something strange happens. By the law of large numbers, the binary digits of $$U$$ contain zeros with frequency $$p$$. But almost every number, in the sense of length, has as many zeros as ones. So $$U$$ lives on a set of length zero.

**Theorem.** _If $$p\ne\frac12$$, then $$Q$$ is continuous and strictly increasing, and its derivative is zero almost everywhere._
{: .rule }

It climbs from 0 to 1, and almost nowhere can you see it climb. It is a relative of [the Cantor staircase](/demos/cantor-set/), but without a single flat step.

For the real wheel you cannot see any of this, because $$\frac{18}{37}$$ is so close to $$\frac12$$. So look at what the zero costs him. He starts with $$x$$, and on average he ends with $$Q(x)$$. By the first theorem on this page the difference is $$\frac1{37}$$ of all that he puts on the table. If $$T_p(x)$$ is the mean of that, then

$$
x-Q(x)=\tfrac1{37}\,T_p(x).
$$

On a fair wheel you can write it down. The first bet is $$s(x)=\min(x,1-x)$$, the distance to the nearest whole number. He is still in the game after it with probability $$\frac12$$, and then he has $$2x$$ or $$2x-1$$. So

$$
T(x)=s(x)+\tfrac12s(2x)+\tfrac14s(4x)+\dots=\sum_{n\ge0}\frac{s(2^nx)}{2^n}.
$$

{% include fig.liquid name="cs-takagi" alt="A jagged mountain made of smaller and smaller tents, with a second curve almost on top of it" caption="All that the boldest player puts on the table, on average, against what he starts with. The blue curve is the fair wheel, built from tents. The golden one is the wheel with one zero." %}

This is the function that Teiji Takagi wrote down in 1903 as an example of something continuous that has no derivative at any point. And here it counts chips.

The golden curve lies almost on top of it. The largest difference is about 0.013. But $$T_p(x)=37\,(x-Q(x))$$, and $$Q$$ has derivative zero almost everywhere. So the golden curve does have a derivative almost everywhere, and it is always the same one, 37. It rises with slope 37 at almost every point, and still it goes from 0 back to 0. On a fair wheel there is no slope anywhere. All this is the work of one green pocket.

## Ask the winners

Think of the timid guests again, one chip on red until they have 200 or nothing. One in 224 makes it. Find the ones who did, and ask them how often red came up.

A guest who gets from 100 to 200 has won exactly 100 bets more than he has lost. Imagine a wheel on which red and not red are swapped, so that red has 19 pockets. On that wheel his whole evening, spin by spin, is $$\big(\frac{19}{18}\big)^{100}\approx223$$ times as likely. This factor is the same for every way to win. So among the winners it cancels.

**Theorem.** _The evenings of the winners look exactly like the evenings of the winners on the swapped wheel._
{: .rule }

And on the swapped wheel nearly everybody wins, 99.6% of them. So the winners tell you about an ordinary evening at a wheel that is good to you. They saw red in about 51.4% of 3,667 spins. They are not lying, and they are not mistaken. You have asked the wrong people.

{% include fig.liquid name="cs-winners" alt="Brown lines that fall from 100 to 0 and blue lines that rise from 100 to 200" caption="One chip on red each time. Brown are twelve guests as they come, blue are twelve of those who made it. Both kinds sit at the same wheel." %}

In finance the same thing is a change of measure. You leave the paths as they are and only weigh them differently, and a losing game turns into a winning one.

## The house needs strangers

Up to now everybody had his own wheel. For the averages this makes no difference, because averages add up, whether things are independent or not. In 35 spins with 400 guests on red the house wins 378 chips on average, in both cases.

The spread is another matter. With 400 independent guests the standard deviation is $$\sqrt{400\cdot35}\approx118$$ chips, and the house loses money on one evening in 1,491. With everybody on red at the same wheel, the results are not added but multiplied by 400. The standard deviation is 20 times as large, 2,366 chips, and the house loses on 43.6% of all evenings, as often as a single guest wins.

{% include fig.liquid name="cs-house" alt="One tall bar just above zero, and a wide hill of low bars" caption="What the house wins in an evening from 400 guests on red, in steps of 800 chips. The mean is the same." %}

So the zero alone does not make the house safe. It also needs people who have nothing to do with each other.

And winners have a price. If everybody has his own wheel but plays one number, the house wins the same 378 chips on average, and more than half of the guests are happy. But then the house loses on 29.7% of the evenings. It pays for them with its own luck.

## A real casino

In 2025 the casinos of Nevada won 407.7 million dollars at roulette, and the state reports a win percentage of 19.00.

{% include fig.liquid name="cs-nevada" alt="Bars for five games. Roulette is at 19 percent" caption="The win percentage of table games in Nevada, 2025. The golden part is what a wheel with two zeros takes from each bet." %}

But a wheel with two zeros keeps only $$\frac2{38}$$ of every bet, about 5.3%, and one with three zeros $$\frac3{39}$$, about 7.7%. So the 19% cannot be a share of the bets. As far as I know, it is counted from the chips that people buy at the table. The theorem fills the gap. If the house keeps 19 out of 100 dollars and only 5.3% of each bet, then those 100 dollars went over the table 3.6 times, and with three zeros 2.5 times. People win a bit, lose a bit, and bet it again. The zero is small, but it is asked many times.

## What is not in it

Nobody in my casino is tired or drunk, and nobody tries to win back what he has lost. Nobody plays with the rent. They all stand up when the casino closes. Real people can stay until they have lost what they came with.

The chips are not worth anything either. If you want to double real money, the best plan on this page fails more than half of the time.

## Sources

- L. E. Dubins and L. J. Savage, _How to Gamble If You Must_, 1965
- K. Siegrist, [How to gamble if you must](https://hannig.cloudapps.unc.edu/STOR054/handouts/Casino.pdf), on timid and bold play
- P. C. Allaart and K. Kawamura, [The Takagi function: a survey](https://arxiv.org/abs/1110.1691), 2011
- J. C. Lagarias, [The Takagi function and its properties](https://arxiv.org/abs/1112.4205), 2011
- D. Williams, _Probability with Martingales_, 1991
- Nevada Gaming Control Board, [Monthly Revenue Report, December 2025](https://www.gaming.nv.gov/siteassets/content/about/gaming-revenue/december-2025-monthly-revenue-report.pdf). The numbers are for all twelve months of 2025.

All other numbers come from exact formulas, and I checked the most important ones by letting 200,000 guests play.

December 2026.

</div>
