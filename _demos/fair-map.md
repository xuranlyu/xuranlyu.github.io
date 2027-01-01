---
layout: academic
title: Every map is a martingale
description: A small Counter-Strike map that looks for its own walls until neither side has an advantage, and what a map can and cannot decide about the rounds that are played on it.
short: "A small Counter-Strike map that looks for its own walls until neither side has an advantage."
lead: I wanted to design a Counter-Strike map that is a martingale. But every map already is one, even the most unfair. So what is left for the designer? Two walls, as it turns out, and the places where it hurts.
topic: Probability · Counter-Strike
demo: fair-map
order: 1.86
figure: fairmap
color: clay
math: true
story: true
---

<section class="story" data-for="fair-demo" aria-label="The story">
  <ol>
    <li data-do="set la 8.875; set lb 7.25; click [data-side='0']">
      <h2>Ten people and a bomb</h2>
      <p>Five attackers, in brown, want to put a bomb on site A or on site B. Five defenders, in blue, want to stop them. All ten walk at the same speed and shoot equally well. The line under the map is the chance that blue wins, as things stand at this moment.</p>
    </li>
    <li data-do="set la 8.875; set lb 7.25; click [data-side='-1']">
      <h2>Where the line comes from</h2>
      <p>At each moment the page takes the round as it is and plays it to the end 600 times, always with new luck. The line is the share that blue wins. When a defender dies it falls, and when an attacker dies it rises. As long as nobody sees anybody it does not move at all.</p>
    </li>
    <li data-do="set la 0; set lb 0; click [data-side='0']">
      <h2>An unfair map</h2>
      <p>Take the two golden walls away. Now brown reaches site A before blue is ready, and blue wins only 44 rounds in 100. The line starts lower. But from there on it still goes up as much as it goes down, on average. Somebody who bets on it cannot make money, not even here.</p>
    </li>
    <li data-do="set lb 0; slide la 0 14; click [data-side='0']">
      <h2>Two walls</h2>
      <p>Each wall stands in a room that only brown walks through. The longer the wall, the longer the way around it, and the more time blue has to get ready. With the longest wall blue wins 55 rounds in 100 on site A. Somewhere in between there must be a fair one.</p>
    </li>
    <li data-do="set la 0; set lb 14; on [data-role=tune]">
      <h2>Let the map look for it</h2>
      <p>Start with two wrong walls. Play 20 rounds on each site. If blue has won too many, make that wall a little shorter, and otherwise a little longer. Do this again and again, with smaller and smaller steps. That it works is a theorem, and its proof is a martingale too.</p>
    </li>
    <li data-do="set la 8.875; set lb 7.25; click [data-side='-1']">
      <h2>Your turn</h2>
      <p>Turn the map with your finger, move the walls, choose the site. You can make the map as unfair as you like, for either side. You cannot make the line drift.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="fair-demo">
  <div class="demo-controls">
    <div class="demo-seg small-words" role="group" aria-label="Which site is attacked">
      <button type="button" data-side="-1" class="is-on" aria-pressed="true">Either site</button><button type="button" data-side="0" aria-pressed="false">Attack A</button><button type="button" data-side="1" aria-pressed="false">Attack B</button>
    </div>
    <div class="demo-seg small-words">
      <button type="button" data-role="next">Next round</button><button type="button" data-role="tune">Find the walls</button>
    </div>
  </div>
  <canvas data-role="map" class="fm-map" role="application" aria-label="The map from above, tilted. Brown attackers and blue defenders walk around. Drag or use the arrow keys to turn it."></canvas>
  <p class="demo-caption fm-caption" data-role="caption"></p>
  <canvas data-role="line" class="fm-line" role="img" aria-label="The chance that the defenders win, through the round"></canvas>
  <p class="demo-caption" data-role="note">The chance that blue wins. A brown dot is a dead attacker, a blue dot a dead defender. The faint lines are the rounds before this one.</p>
  <div class="demo-controls fm-walls">
    <label>Wall A <input type="range" min="0" max="14" step="0.125" value="8.875" data-role="la"> <span class="v" data-role="la-out">568</span></label>
    <label>Wall B <input type="range" min="0" max="14" step="0.125" value="7.25" data-role="lb"> <span class="v" data-role="lb-out">464</span></label>
  </div>
  <div class="demo-readout">
    <div><span class="k">blue wins if A is attacked</span><span class="v" data-role="pa">–</span></div>
    <div><span class="k">blue wins if B is attacked</span><span class="v" data-role="pb">–</span></div>
    <div><span class="k">suspense of a round, on average</span><span class="v" data-role="budget">–</span></div>
    <div><span class="k">suspense of this round</span><span class="v" data-role="spent">–</span></div>
  </div>
</div>

<style>
  .fm-map { height: clamp(250px, 50vw, 520px); }
  .fm-line { height: 210px; margin-top: 1rem; }
  #fair-demo canvas.fm-line { cursor: default; touch-action: auto; }
  .fm-caption { min-height: 1.6em; }
  .fm-walls { margin: 1.4rem 0 0.5rem; justify-content: flex-start; gap: 0.75rem 2.6rem; }
  .fm-walls .v { min-width: 2.2em; }
  .explanation .rule { margin: 1.4rem 0; padding-left: 1.1rem; border-left: 3px solid var(--line); color: var(--ink); }
  .fm-turn { display: block; width: 100%; height: clamp(290px, 50vw, 430px); }
  .explanation figure.fm { margin: 1.9rem 0 2.3rem; }
  .explanation figure.fm figcaption { margin-top: 0.8rem; }
</style>

<div class="explanation" markdown="1">

## The line has no choice

Let $$\mathcal F_t$$ be everything that has happened in the round up to time $$t$$, and let $$W=1$$ if the defenders win and $$W=0$$ if they lose. The line is

$$
M_t=\mathbb P(W=1\mid\mathcal F_t)=\mathbb E[W\mid\mathcal F_t].
$$

A process $$(M_t)$$ is a martingale if three things hold. Each $$M_t$$ depends only on $$\mathcal F_t$$, each $$\mathbb E\lvert M_t\rvert$$ is finite, and

$$
\mathbb E[M_{t+1}\mid\mathcal F_t]=M_t .
$$

The first two are clear, because $$M_t$$ is a probability. The third is the tower property,

$$
\mathbb E\big[\,\mathbb E[W\mid\mathcal F_{t+1}]\,\big|\,\mathcal F_t\big]=\mathbb E[W\mid\mathcal F_t].
$$

There is no map in this proof. It works for Nuke, for a corridor with a machine gun at its end, and for tomorrow's weather.

Here is one step of it, with numbers. It is 7.5 seconds into a round on site A, nobody has died, and for the first time one attacker and one defender see each other.

{% include fig.liquid name="fm-branch" alt="One point splits into three. A defender kills, nobody dies, or an attacker kills" caption="What can happen in the next tenth of a second. Multiply each chance by the height that it leads to and add them up, and you are back at the height on the left. Twice in 10,000 cases both die at once. That is left out here." %}

{% include fig.liquid name="fm-paths" alt="Many lines that start near one half and end at zero or one, with a flat mean" caption="Rounds on the finished map, blue where the defenders win. The thick line is the mean of 1,800 rounds." %}

Every single line ends at 0 or at 1, and the mean does not move. If you stack up the rounds at each second, you can watch the crowd leave the middle.

<figure class="fm">
  <canvas id="fair-land" class="fm-turn" role="application" aria-label="A landscape of bars. At the start all of them are at one half, at the end at zero and one"></canvas>
  <figcaption>The first 45 seconds. A bar shows how many of the 1,800 rounds are at this height at this time. You can turn it.</figcaption>
</figure>

## What is left for the designer

The start. $$M_0$$ is the chance of the defenders before anybody has moved, and that is a number that belongs to the map. Let $$p_A$$ be this chance if the attackers go to A, and $$p_B$$ if they go to B. Each of the two walls changes one of them.

{% include fig.liquid name="fm-curves" alt="Two rising curves that cross one half" caption="The chance of the defenders against the length of the wall, from 40,000 rounds for every point. A player is 32 units wide." %}

The curves have small bumps, and at least some of them are not real. My clock ticks every tenth of a second, and it can matter on which tick somebody comes around the corner. With a clock four times as fine, a wall of 544 units on B gives 50.6% and not 52.9%.

Suppose that the attackers throw a coin. Then $$M_0=\frac12(p_A+p_B)$$, and there is a whole curve of maps with $$M_0=\frac12$$. On most of them one site is too easy and the other too hard. The line starts at one half and jumps as soon as you know where they are going. And why should they throw a coin? They will go where $$p$$ is smaller. So a fair map needs $$p_A=\frac12$$ and $$p_B=\frac12$$, two equations for two walls.

<figure class="fm">
  <canvas id="fair-surface" class="fm-turn" role="application" aria-label="A surface above the lengths of the two walls, with the curve of fair maps and one point on it"></canvas>
  <figcaption>The chance of the defenders above all pairs of walls. On the dark curve the map is fair on average. The golden point is the only place on it where both sites are fair.</figcaption>
</figure>

## How the walls find their length

I cannot see $$p_A$$. I can only play a round and see who wins. In 1951 Herbert Robbins and Sutton Monro found out that this is enough, in the sense of mean squares. With probability one it is not much harder, if you know about martingales. Let $$L_n$$ be the wall after $$n$$ steps, let $$W_{n+1}$$ be the result of a round on the map with this wall, and put

$$
L_{n+1}=L_n-a_n\big(W_{n+1}-\tfrac12\big).
$$

**Theorem.** _Suppose that $$p(L)<\frac12$$ for $$L<L^\ast$$ and $$p(L)>\frac12$$ for $$L>L^\ast$$, and that $$p$$ stays away from $$\frac12$$ outside every neighbourhood of $$L^\ast$$. If $$\sum a_n=\infty$$ and $$\sum a_n^2<\infty$$, then $$L_n\to L^\ast$$ with probability one._
{: .rule }

Look at the squared distance $$V_n=(L_n-L^\ast)^2$$. Whoever wins, $$(W-\frac12)^2=\frac14$$. So

$$
\mathbb E[V_{n+1}\mid\mathcal F_n]=V_n-2a_n\,(L_n-L^\ast)\big(p(L_n)-\tfrac12\big)+\tfrac14a_n^2 .
$$

The middle term never makes $$V$$ larger, because its two brackets have the same sign. Add what the last term can still do in the future, and

$$
V_n+\tfrac14\sum_{k\ge n}a_k^2
$$

is a supermartingale that is never negative. Such a process converges, and so $$V_n$$ converges. Could the limit be something else than 0? Then $$L_n$$ would stay away from $$L^\ast$$, and the two brackets together would stay above some $$c>0$$. But the middle terms can take away only a finite amount in total, and $$\sum a_n=\infty$$. So the limit is 0.

If the wall is not allowed to leave its room, nothing changes, because pushing it back only brings it closer to $$L^\ast$$. The page plays 20 rounds for each step and uses their mean, which makes the last term smaller.

{% include fig.liquid name="fm-tune" alt="Twenty noisy paths that start at both ends and settle at two heights" caption="Ten searches for each wall, with 1,500 steps each. Half of them start without a wall and half with the longest one." %}

Wall A ended at 575 units, give or take 8, and wall B at 463, give or take 35. The curve for B is almost flat where it crosses one half, and then it is hard to say where it crosses. I took a closer look around these values and chose 568 and 464. In 400,000 new rounds on each site the defenders won 49.94% of the attacks on A and 49.76% of those on B, with a standard error of 0.08%. The finer clock moves both by more than that, to 49.2% and 49.6%, give or take a quarter of a point.

## Every fair round has the same suspense

How exciting is a round? One way to measure it is to add up the squares of all the moves that the line makes.

**Theorem.** _On every map,_ $$\displaystyle\mathbb E\sum_{t}(M_{t+1}-M_t)^2=M_0(1-M_0).$$
{: .rule }

Two moves at different times are uncorrelated. If $$s<t$$, then the move at $$s$$ is known at time $$t$$, and the move at $$t$$ has mean 0 given what is known. So all mixed terms vanish in

$$
\mathbb E(M_T-M_0)^2=\mathbb E\Big(\sum_t(M_{t+1}-M_t)\Big)^2=\mathbb E\sum_t(M_{t+1}-M_t)^2 .
$$

At the end of the round $$M_T=W$$, and the variance of a variable that is 0 or 1 is $$M_0(1-M_0)$$.

A fair map has $$\frac14$$, and nothing can have more. Two long duels or one quick massacre, a big map or a small one, it is always $$\frac14$$. The designer cannot make more suspense. He can only decide where it goes.

<figure class="fm">
  <canvas id="fair-towers" class="fm-turn" role="application" aria-label="The map with towers. The highest ones stand where most of the suspense is spent"></canvas>
  <figcaption>For every death I took the square of the jump and put it on the place where the player died. The towers add up to 0.243, give or take 0.004, and on a fair map they should make 0.25.</figcaption>
</figure>

{% include fig.liquid name="fm-spend" alt="Bars for each second of the round" caption="The same thing in time, for each second of the round. The bars add up to 0.243." %}

Almost all of it is spent when somebody dies. While two people shoot at each other and nobody falls, that is news too, and the line moves. But it creeps, and the squares of small steps are tiny.

The highest tower stands where the lane to B turns towards the tunnel. This one corner, 128 units wide, takes 9% of all the suspense. That is something a designer can change.

## Where to put a pillar

Walls far away from the fight are the gentle way to change a map. Most of the time a designer moves the things that people hide behind, and asks how far it is from the entrance to the first of them.

Start with two people, an attacker who has just come in and a defender. If they stand and shoot, each kills the other at rate $$r$$, and both win half of the time. If the attacker runs, he shoots only $$\mu=0.35$$ times as well, as everywhere on this page. At the pillar he is hit only $$g=0.4$$ times as often, which is my guess. So at the pillar he wins with probability $$\frac1{1+g}\approx0.71$$. If somebody dies while he is still running, he is the winner with probability $$\frac{\mu}{1+\mu}\approx0.26$$ only. With $$v$$ for the speed, a run over the distance $$d$$ wins with probability

$$
R(d)=\frac{\mu}{1+\mu}+\Big(\frac1{1+g}-\frac{\mu}{1+\mu}\Big)\,e^{-(1+\mu)r d/v}.
$$

Running is worth it as long as $$R(d)>\frac12$$, and that means

$$
d<\frac{v}{(1+\mu)r}\,\ln\frac{\frac1{1+g}-\frac{\mu}{1+\mu}}{\frac12-\frac{\mu}{1+\mu}}\approx0.47\,\frac vr .
$$

{% include fig.liquid name="fm-run" alt="Three falling curves that cross one half at 51, 101 and 203 units" caption="The chance of the attacker who runs. The three curves are for a mean time to kill of half a second, one second and two seconds." %}

If it takes a second to kill somebody who stands still, the limit is 101 units. That is about three times the width of a player. A smoke makes $$r$$ smaller, and then the same pillar can stand further away.

Now with ten people. I took away the two boxes near the entrance of site A and put one pillar there, 128 units wide. In the demo above everybody stops and shoots. Here the attackers may also run for the pillar when they are seen, if it is not too far.

{% include fig.liquid name="fm-pillar" alt="Three curves for attackers who never run, who run up to 384 units, and who run up to 768 units" caption="How often the defenders win on A, from 8,000 rounds for every point. The attackers run for the pillar never, up to 384 units, or up to 768 units. The dashed line is the site without a pillar." %}

The pillar by itself changes almost nothing. What matters is how far people run for it. If it stands right in the entrance, the attackers gain a point or two. If it stands 192 units behind the entrance and they run for it from 768 units away, the defenders win 74% of the rounds. A pillar in a bad place is not useless, it is a trap.

<figure class="fm">
  <canvas id="fair-pillar" class="fm-turn" role="application" aria-label="Site A with a bar for each place of the pillar"></canvas>
  <figcaption>One pillar in each of 47 places on site A, when the attackers run up to 512 units for it. The higher the bar, the more often the defenders win, from 47% to 86%.</figcaption>
</figure>

The highest bar is next to the place where one of the defenders stands. There the pillar covers him, and the attackers run straight to it. Cover belongs to whoever is there first.

## Should the first duel be fair?

In every lane there is a place where the first attacker and the defender who watches it see each other for the first time. Shouldn't both of them have the same chance there?

I took everybody else off the map and let these two fight. On my map the rounds are fair, but these duels are not. The defender wins 57% at the corner of lane A, 58% in the middle and 73% at the tunnel to B.

For the middle that is a mistake, because there it really is one against one. For the two sites it is not. The attackers do not come alone.

Let $$i$$ attackers and $$j$$ defenders stand in the open. Each defender kills at rate $$r$$ and each attacker at rate 1. The next one to die is an attacker with probability $$\frac{rj}{rj+i}$$. So the chance $$h(i,j)$$ that the defenders win satisfies

$$
h(i,j)=\frac{rj\,h(i-1,j)+i\,h(i,j-1)}{rj+i},\qquad h(0,j)=1,\quad h(i,0)=0 .
$$

One against one this is $$h(1,1)=\frac r{1+r}$$, and that is what you can choose here.

<div class="demo-widget" id="fair-duels" markdown="0">
  <div class="demo-controls">
    <label>A defender wins a duel <input type="range" min="30" max="95" step="1" value="50" id="fair-skill"> <span class="v" id="fair-skill-out">50%</span></label>
    <span>Two hold against four <strong id="fair-two">8%</strong></span>
  </div>
  <canvas id="fair-numbers" class="fm-turn" role="application" aria-label="Twenty-five bars for one to five attackers against one to five defenders"></canvas>
  <p class="demo-caption">The chance that the defenders win, for one to five people on each side. The golden bar is four attackers against two defenders.</p>
</div>

With fair duels two defenders hold a site against four attackers in only 8% of the cases. For an even fight they have to win a single duel with 78.5%.

There is an old rule for this. Forget chance, and let $$x$$ attackers and $$y$$ defenders melt away as $$x'=-ry$$ and $$y'=-x$$. Then

$$
\frac{d}{dt}\big(ry^2-x^2\big)=2ry\,y'-2x\,x'=-2rxy+2rxy=0 .
$$

So the fight is even if $$ry^2=x^2$$. Against twice as many people you have to be not twice but four times as good, which is 80% in a duel. Frederick Lanchester published this in 1916, in a book on aeroplanes.

{% include fig.liquid name="fm-first" alt="Three places with the measured chance and the chance that is needed" caption="The first duel in each lane. For the sites, the golden point is what two defenders need against four. For the middle it is one against one." %}

My defenders stay below the golden points, and they can afford it, because the others come to help.

So you cannot have both, fair rounds and fair first duels everywhere. I tried it. At the first place of each lane I put a box that hides a part of the attacker, and let the map look for the right sizes. At the tunnel to B the box has to hide 61% of him. Then the defenders win only 22% of the attacks on B, even with the longest wall.

In the middle it works. There the box has to hide 24% of the attacker. Wall A stays as it is, and wall B grows from 464 to 608 units. Then blue wins 50.1% of the attacks on A, 50.0% of those on B and 50.0% of the duels in the middle, in 400,000 new rounds each and with a standard error of 0.08%.

## How often can you throw a round?

Everybody remembers a round that was as good as won. How often can that happen? Let $$\tau$$ be the first time when the line is at $$\lambda$$ or higher. If you stop there or at the end of the round, whichever comes first, the mean is still $$M_0$$. So

$$
M_0\ \ge\ \lambda\,\mathbb P(\text{the line ever gets to }\lambda).
$$

Every round that the defenders win gets to $$\lambda$$ at some point, because at the end the line is at 1. Take those away, and

$$
\mathbb P(\text{they had a chance of }\lambda\text{ and lost})\ \le\ \frac{M_0}{\lambda}-M_0=M_0\,\frac{1-\lambda}{\lambda}.
$$

On a fair map and for $$\lambda=0.9$$ this is $$\frac1{18}$$, and the same for the attackers. So in at most one round out of nine somebody loses after having had 90%. It does not matter which fair map you play on, or who plays. Jean Ville had this inequality in his thesis in 1939.

{% include fig.liquid name="fm-throw" alt="A falling curve and measured values below it" caption="How often the defenders lose a round after a chance this good. The brown curve is the bound for a fair map. The blue one is the mean over both sides in 1,800 rounds." %}

The rounds stay below the bound because the line jumps. When somebody dies it goes from 0.8 to 0.95 at once, and then the bound gives away a little.

## What the scoreboard says

Now play many rounds, and let $$D_n$$ be the rounds won by the defenders minus the rounds lost. The rounds are not independent. Whoever loses can buy less in the next one, and a team that has just won four in a row plays differently. So let $$q_{n+1}$$ be the chance of the defenders in round $$n+1$$, given everything up to now, the score, the money and the mood. Then

$$
\mathbb E[D_{n+1}\mid\mathcal F_n]=D_n+(2q_{n+1}-1).
$$

**Theorem.** _If the score is a martingale, then the rounds are fair coins, and independent._
{: .rule }

A martingale needs $$q_{n+1}=\frac12$$ after every possible past. The chance of any sequence of $$n$$ results is the product of its conditional chances, and so it is $$2^{-n}$$. That is what independent fair coins do.

There is nothing in between. As soon as money matters, no map can make the score a martingale, not even one with two fair sites. What is always a martingale is

$$
D_n-\sum_{k=1}^{n}(2q_k-1).
$$

Before you can read the score, you have to subtract the map, the money and the mood.

The mean is easier. At the big tournaments of 2026 the defenders won 58.1% of the rounds on Nuke, 57.2% on Mirage, 50.9% on Dust2 and 48.5% on Anubis. If the first half is like the other rounds, then a team that defends first on Nuke should win $$12\cdot0.581\approx7$$ rounds in it. This does not need independence, because expectations always add up. What the streaks change is the spread.

{% include fig.liquid name="fm-half" alt="Two distributions with the same mean, one wider than the other" caption="Rounds won by the defenders in a half on Nuke. Both have the mean 6.97. For the wide one I let neighbouring rounds have a correlation of 0.3, which is a guess. The standard deviation goes from 1.7 to 2.3." %}

So 7 to 5 on Nuke is what you expect from two equal teams, and with streaks it tells you even less.

## Does it matter who defends first?

After 12 rounds the teams change sides. Let $$X$$ be the rounds that the defenders win in the first half and $$Y$$ those in the second, and imagine that all 24 are played. The team that defends first wins if $$X>Y$$, and the other one if $$Y>X$$. So between equal teams the match is fair if $$(X,Y)$$ and $$(Y,X)$$ have the same distribution. Inside a half the rounds may depend on each other as much as they like. The second half only has to be a copy of the first.

The money is, because everybody starts again with nothing. The mood is not. Some people want the hard side first. They attack without pressure, because nobody expects anything from them, and later they get nervous on the easy side, because now they have to win. Say that the defenders win with probability $$p-a$$ in the first half, because the attackers are relaxed, and with $$p-b$$ in the second, because now the defenders are tense. Then the team that attacks first is ahead by

$$
12\big(1-(p-a)\big)+12(p-b)-12(p-a)-12\big(1-(p-b)\big)=24(a-b)
$$

rounds on average, on every map. If $$a=b$$, being relaxed and being tense cancel, and nobody can see them in the results. They hide in the statistics of the map, because then the 58.1% is $$p-a$$ and not $$p$$.

The mood can also follow the score. Suppose that the team that leads at half-time wins every later round with 5 points more, or with 5 points less because it gets careless. On a fair map both teams are equally likely to lead, and the match stays fair. On Nuke the team that defends first is usually the one that leads.

{% include fig.liquid name="fm-order" alt="Two curves that cross at one half for a fair map" caption="The chance that the team that defends first wins the match, if the score at half-time changes the mood. Only on a fair map does it make no difference." %}

This is what a fair map is good for. Changing sides already makes up for the map, as long as nobody has feelings.

And in reality? Between 2015 and 2020 the team that defended first won 23,221 of 45,752 professional maps, that is 50.8%, give or take 0.5.

{% include fig.liquid name="fm-start" alt="Nine maps with error bars, all between 49 and 53 percent" caption="Nine maps of CS:GO. To the right, defending is easier. Above 50%, the team that defended first won more often. The bars are 95% intervals." %}

Teams that had the hard side first won 50.5%, give or take 0.5. So there may be something in it, but it is small, and it need not be the mood. Nobody throws a coin for the sides. A team that has chosen the map plays it well and often starts on the hard side, because the other team takes the easy one.

There is a better experiment. Rounds 1 and 13 are both always played, and with the same money. If the defenders win both equally often, then being relaxed and being tense cancel.

## What I made up

The clock is the one of the game. A round takes 1:55, the bomb 40 seconds, planting 3.2 and defusing 5 with a kit, and everybody runs 215 units per second, as with an AK-47. The shooting is my own invention. Whoever sees an enemy stops and shoots at the nearest one, and the chance to hit in the next tenth of a second falls with the distance. It rises with the time you have stood still, for both sides by the same formula.

Those numbers matter. I kept the two walls and changed one number of the model at a time, by 25 to 33%.

| Blue wins                             |  on A |  on B |
| :------------------------------------ | ----: | ----: |
| As I built it                         | 49.9% | 49.8% |
| Holding an angle helps less           | 44.6% | 44.7% |
| Holding an angle helps more           | 54.9% | 54.4% |
| Everybody shoots worse                | 44.7% | 45.3% |
| Everybody shoots better               | 54.6% | 53.6% |
| Shots lose force sooner with distance | 44.0% | 47.7% |
| Shots lose force later with distance  | 54.9% | 51.3% |

With less firepower in the duels brown gets the better of it, with more of it blue does. So a map is not fair in itself. It is fair for ten particular people. If they play differently, the walls have to move. One thing I can compare with reality. In real matches between top teams the side that gets the first kill wins 70 to 75% of the rounds. On my map it is 59 to 62%. So one death counts for too little here, and that is the next thing to repair.

There are no smokes and no flashes in my model, no money and no nerves. My map is fair for one round at a time, and not more.

The next step is to build it in Hammer, the editor for Counter-Strike maps. All lengths here are already in its units. Then ten real people have to play it, many times.

## Does Valve think about all this?

Valve looks at the numbers. In January 2015 it put the win rates of seven maps on its blog, for each skill group and each part of a half.

{% include fig.liquid name="fm-valve" alt="Seven rising lines from round one to rounds four to fifteen" caption="How often the defenders won on seven maps, in the highest skill groups of CS:GO, January 2015. From left to right, the first round, rounds 2 and 3, and the rest of the half." %}

You can see the money in it. In the first round nobody can buy much, and the attackers are ahead on every map. Later it turns around, on Nuke from 47% to 63%. You can also see who plays. In the lowest skill groups the defenders won 57% of the later rounds on Nuke, not 63%.

And Valve turns the same screws. When it rebuilt Mirage in 2013, it made the defenders behind a box on site A a bit more exposed, and wanted to keep the timings. I have not found anything that says that Valve solves equations or simulates rounds for this. It does not have to. Every day real people play the simulation.

## Sources

- H. Robbins and S. Monro, [A stochastic approximation method](https://doi.org/10.1214/aoms/1177729586), 1951
- F. W. Lanchester, _Aircraft in Warfare_, 1916
- J. Ville, _Étude critique de la notion de collectif_, 1939
- D. Williams, _Probability with Martingales_, 1991
- A. Parker, C. Duong, J. Lee and others, [An analysis of Counter-Strike: Global Offensive pro matches](https://bailey2k.github.io/). The counts for 2015 to 2020 are from there, and the data from HLTV.
- [Beyond side advantage](https://sbcnews.co.uk/features/2021/08/09/beyond-side-advantage-the-value-of-picking-a-map-in-csgo/), 2021, on who picks the map and who starts where
- The win rates of January 2015 are Valve’s, from [a copy by Vaughn Royko](https://vaughnroyko.com/csgosided/), and the changes to Mirage from [The Mirage Process](https://www.steamanalyst.com/updates/the-mirage-process), 2013.
- The share of rounds after a first kill is from [a study of matches between top teams](https://arcjournals.org/pdfs/ijspe/v11-i2/5.pdf), 2024 to 2025.
- The numbers for the tournaments of 2026 are from HLTV, as [reported on 22 December](https://sport.ua/news/936544-mirage-i-dust2-dominirovali-na-krupnyh-turnirah-v-2026-godu).

December 2026.

</div>
