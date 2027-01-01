---
layout: academic
title: Your browser against Bitcoin
description: Mining is guessing. Let your browser guess on the real first block of Bitcoin, and follow the real difficulty from 2009 to today.
short: "Let your browser guess on the real first block of Bitcoin."
lead: Bitcoin mining is guessing a number. Here your browser really does it, on the very first block, and then finds out what it is up against.
topic: Poisson processes · Real block headers
demo: mining
order: 0.95
figure: mining
color: clay
math: true
story: true
---

<section class="story" data-for="mining-demo" aria-label="The story">
  <ol>
    <li data-do="click [data-view='guess'];click [data-role='satoshi']">
      <h2>A headline</h2>
      <p>On 3 January 2009 somebody who signs as Satoshi Nakamoto makes the first block of Bitcoin. Hidden in it is a headline from that day’s Times, about the Chancellor and a second bailout for the banks. The top of the block is below, 80 bytes long. The last four bytes, in colour, are a number that Satoshi had to guess.</p>
    </li>
    <li data-do="click [data-view='guess'];set zeros 20;on [data-role='mine']">
      <h2>Guess</h2>
      <p>The rule is simple. Put the 80 bytes through a function called SHA-256, twice. If the result starts with enough zeros, you have a block. If not, change the number and try again. Nobody knows a better way. Your browser is doing it now, on Satoshi’s own block, and it is happy with 20 zero bits, which is one guess in a million. Satoshi needed 32.</p>
    </li>
    <li data-do="click [data-view='guess'];set zeros 13;on [data-role='mine']">
      <h2>No memory</h2>
      <p>Now ask for less, so that it goes faster. Each time the browser finds a number, the picture keeps how many guesses it took. Most finds come early and a few take very long. The thin upright line is the search that is running. However far it has gone, it is no closer than when it started.</p>
    </li>
    <li data-do="click [data-view='years'];slide period 0 34">
      <h2>Four times as hard</h2>
      <p>At first anybody’s computer will do. In May 2010 Laszlo Hanyecz shows how to mine with a graphics card, and Satoshi asks him not to make too much of it. Less than two weeks later he pays 10,000 bitcoins for two pizzas. By July so many people have joined that blocks come every two and a half minutes. The program wants ten. On 16 July it makes the guessing four times as hard in one step, which is the most it may do.</p>
    </li>
    <li data-do="click [data-view='years'];slide period 34 341">
      <h2>The summer the miners left</h2>
      <p>For years the line only seems to go up. Then, in the spring of 2021, China shuts its mines down, and by most estimates more than half of all the guessing in the world is done there. The machines are unplugged, but the guessing is as hard as before. Blocks now take almost 14 minutes. On 1 July one of them takes more than two hours.</p>
    </li>
    <li data-do="click [data-view='years'];set period 342">
      <h2>Nobody decides</h2>
      <p>On 3 July 2021 the guessing gets 28% easier, the largest fall there has ever been, and the blocks are back at about ten and a half minutes. There was no meeting and no vote. Every computer in the network looks at the clock after 2,016 blocks and does the same division.</p>
    </li>
    <li data-do="click [data-view='years'];slide period 342 486">
      <h2>Still a lottery</h2>
      <p>This is where it stands today. Look at how long your browser would need for one block. And yet in July 2024 somebody with a small machine at home found block 853,742. Even by the most generous report of its speed, a machine like that finds a block once in 3,700 years. It had not been saving up. Every guess has the same chance, and that one was right.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="mining-demo" data-base="{{ '/assets/profile/data/' | relative_url }}">
  <div class="demo-controls">
    <div class="demo-seg" role="group" aria-label="What to look at">
      <button type="button" class="is-on" aria-pressed="true" data-view="guess">Guess it yourself</button>
      <button type="button" aria-pressed="false" data-view="years">Since 2009</button>
    </div>
  </div>
  <div data-panel="guess">
    <div class="demo-controls">
      <div class="demo-seg"><button type="button" aria-pressed="false" data-role="mine">Mine</button><button type="button" data-role="satoshi">Satoshi’s number</button></div>
      <label>Zero bits <input aria-label="Zero bits that the hash must start with" type="range" min="8" max="28" step="1" value="16" data-role="zeros" /> <span class="v" data-role="zeros-out">16</span></label>
    </div>
    <p class="demo-caption" style="margin: 0 0 0.3rem">The top of the first block, in hexadecimal.</p>
    <p class="demo-digits" style="margin: 0" data-role="header"></p>
    <p class="demo-caption" style="margin: 1rem 0 0.3rem" data-role="hash-name">Its hash.</p>
    <p class="demo-digits" style="margin: 0 0 1.4rem" data-role="hash"></p>
    <canvas data-role="tries" height="190" style="touch-action: pan-y; cursor: default" role="img" aria-label="How many guesses each find took, with the exponential curve"></canvas>
    <p class="demo-caption">How many guesses your browser needed for each find. The curve is what the mathematics says.</p>
    <div class="demo-readout">
      <div><span class="k">guesses so far</span><span class="v" data-role="total">0</span></div>
      <div><span class="k">speed of this browser</span><span class="v" data-role="speed">–</span></div>
      <div><span class="k">found</span><span class="v" data-role="found">0</span></div>
      <div><span class="k">guesses for each, on average</span><span class="v" data-role="mean">–</span></div>
    </div>
  </div>
  <div data-panel="years" hidden>
    <div class="demo-controls">
      <label>Date <input aria-label="Two-week period in the history of Bitcoin" type="range" min="0" max="486" step="1" value="0" style="width: min(38vw, 300px)" data-role="period" /> <span class="v" style="white-space: nowrap" data-role="date-out">3 Jan 2009</span></label>
    </div>
    <canvas data-role="years" height="190" style="touch-action: pan-y; cursor: default" role="img" aria-label="Difficulty of Bitcoin mining from 2009 to 2026 on a logarithmic scale"></canvas>
    <p class="demo-caption">The difficulty, compared with the first block. Each line is a thousand times the one below it.</p>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 0 2rem">
      <div>
        <canvas data-role="zoom" height="180" style="touch-action: pan-y; cursor: default" role="img" aria-label="Difficulty in the two years around the chosen date on an ordinary scale"></canvas>
        <p class="demo-caption">Two years around the date, on an ordinary scale.</p>
      </div>
      <div>
        <canvas data-role="waits" height="180" style="touch-action: pan-y; cursor: default" role="img" aria-label="Waiting times between real blocks in the chosen period, with the exponential law"></canvas>
        <p class="demo-caption">Real waits between the 2,016 blocks from that date on. The marks are the exponential law with the same mean.</p>
      </div>
    </div>
    <div class="demo-readout">
      <div><span class="k">guesses for one block</span><span class="v" data-role="need">–</span></div>
      <div><span class="k">the whole network needs</span><span class="v" data-role="wait">–</span></div>
      <div><span class="k">longest wait</span><span class="v" data-role="longest">–</span></div>
      <div><span class="k">this browser alone would need</span><span class="v" data-role="yours">–</span></div>
    </div>
  </div>
  <p class="demo-caption" data-role="status" aria-live="polite">Loading the history of the difficulty.</p>
</div>

<div class="explanation" markdown="1">

## Why there is nothing to do but guess

SHA-256 turns any text into a number below $$2^{256}$$. It is a fixed recipe, but nobody can tell the results from numbers that were drawn at random. A block counts if its number is at most a target $$T$$, so each guess wins with probability

$$
p = \frac{T+1}{2^{256}}, \qquad P(\text{no block after } n \text{ guesses}) = (1-p)^n \approx e^{-pn}.
$$

This is easy to test on real blocks. If the hash of a block is spread evenly below its target, then hash divided by target is uniform on $$[0,1]$$. I computed it for the first 927,360 blocks. Each tenth of the interval holds between 9.95% and 10.03% of them.

{% include fig.liquid name="mi-flat" alt="Hash divided by target for all blocks" caption="All 927,360 blocks in a hundred bins. The shaded band is as wide as chance alone would make the line." %}

## The search has no memory

The number of guesses is geometric, and when $$p$$ is tiny it is as good as exponential. For an exponential variable $$X$$,

$$
P(X > s+t \mid X > s) = P(X > t).
$$

Having failed for an hour tells you nothing about the next minute. With many miners the blocks form a Poisson process, and waiting times with a mean of ten minutes should pass an hour with probability $$e^{-6}$$, about once in 400 blocks. In 2024 the mean was 9.86 minutes. That gives 121 such waits in the year, and there were 132.

{% include fig.liquid name="mi-wait" alt="Chance of waiting longer, from a fresh start and after twenty minutes" caption="Waiting times in 2024. The blue line starts at a new block. The brown one looks only at the 6,944 times when nothing had happened for twenty minutes, and starts counting there. They are the same line. The dots are the exponential curve with a mean of 9.86 minutes." %}

## The rule that no one runs

After every 2,016 blocks each computer in the network sets the new difficulty by itself:

$$
D_{\text{new}} = D_{\text{old}}\cdot\frac{\text{two weeks}}{\text{time the last 2,016 blocks took}},
$$

but never by more than a factor of 4 up or down. I ran the rule on the 459 changes up to December 2025, using only the times written in the blocks, and got every new target exactly. There is a small slip in it from 2009. The program measures from the first block to the last, and that is 2,015 waits and not 2,016. It is still there, since everybody would have to change it on the same day.

The rule also reacts to nothing. The time for 2,015 exponential waits has a relative standard deviation of $$1/\sqrt{2015}$$, or 2.2%, even if no miner comes or goes. Since 2016 a third of all the changes have been smaller than that.

{% include fig.liquid name="mi-rule" alt="Changes of the difficulty since 2016 and what luck alone would do" caption="The 265 changes since 2016. If no miner ever came or <span class='w'>left</span><span class='n'>above</span>, they would follow the narrow curve. The centre is to the right of zero because the machines kept getting better." %}

## What the guessing is for

Each block contains the hash of the one before it, so to change an old block you have to guess all the later ones again, faster than everybody else guesses new ones. Suppose you have a share $$q < \tfrac12$$ of the guessing power, the others have $$1-q$$, and you are $$z$$ blocks behind. That is a random walk, and it is the gambler’s ruin problem. The chance that you ever catch up is

$$
\left(\frac{q}{1-q}\right)^{z}.
$$

This is near the end of Satoshi’s paper of 2008. With 10% of the power and six blocks to make up, it is about two in a million.

{% include fig.liquid name="mi-ruin" alt="Random walks that fall behind, and the chance of catching up" caption="<span class='w'>Left</span><span class='n'>Above</span>, sixteen simulated attackers with 10% of the power who start six blocks behind. <span class='w'>Right</span><span class='n'>Below</span>, the formula for 10%, 20%, 30% and 40%." %}

## What it costs

A guess that fails is thrown away, and up to December 2025 about $$8\cdot 10^{28}$$ guesses were made. In 2025 a study at Cambridge put the electricity for this at 138 TWh a year, about 0.5% of what the world uses. The rule makes sure that better machines do not help. If everybody guesses twice as fast, the guessing becomes twice as hard. You can think that this is a fair price for a ledger that nobody owns, or a terrible waste. The mathematics is the same.

{% include fig.liquid name="mi-work" alt="All guesses made since 2009" caption="All the guesses since 2009, added up from the difficulty of each period." %}

## What is real here

Your browser computes real SHA-256 hashes of the real first block, and it stops at an easier target than Bitcoin does. It is not connected to the network and cannot earn anything. The times in the blocks are set by the miners’ own clocks, and some are a few minutes off. Sometimes a block even claims to be older than the one before it. The bars for single waits end in December 2025, where my copy of the blocks ends. The difficulty goes on until 12 December 2026.

## Sources

The block headers come from a [public archive](https://github.com/nip-333/btc-archive). I checked every one of the 927,360 hashes and the links between them, so it does not matter who keeps the copy. The difficulties after that are from [mempool.space](https://mempool.space/). The paper is [Bitcoin: A Peer-to-Peer Electronic Cash System](https://bitcoin.org/bitcoin.pdf). The story follows [CoinDesk](https://www.nasdaq.com/articles/the-genesis-block%3A-the-first-bitcoin-block) on the first block, [Hashrate Index](https://hashrateindex.com/blog/bitcoin-pizza-day-gpu-mining/) on the graphics card and the pizzas, [The Block](https://www.theblock.co/post/110425/bitcoin-largest-difficulty-drop-ever) and [Decrypt](https://decrypt.co/75162/bitcoin-mining-records-largest-difficulty-drop-ever-heres-what-miners-say) on 2021, and [ForkLog](https://forklog.com/en/news/solo-miner-strikes-bitcoin-block-earning-212000) on the miner at home. The electricity is from the [Cambridge Centre for Alternative Finance](https://www.jbs.cam.ac.uk/2025/cambridge-study-sustainable-energy-rising-in-bitcoin-mining/).

</div>
