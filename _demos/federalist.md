---
layout: academic
title: The word that gave him away
description: Hamilton and Madison both claimed twelve of the Federalist papers. Count small words in the real text, turn them into odds, and settle it.
short: "Count small words in the disputed Federalist papers and turn them into odds."
lead: Hamilton and Madison both claimed the same twelve essays. The answer was in the smallest words.
topic: Likelihood ratios · Real text of 77 essays
demo: federalist
order: 0.93
figure: federalist
color: green
math: true
story: true
---

<section class="story" data-for="federalist-demo" aria-label="The story">
  <ol>
    <li data-do="click [data-pick='none'];on [data-word='the']">
      <h2>Publius</h2>
      <p>In 1787 and 1788 a series of 85 essays appears in New York to defend the new constitution. All of them are signed Publius. Behind the name are Alexander Hamilton, James Madison and John Jay, and for years they do not say who wrote what.</p>
    </li>
    <li data-do="click [data-pick='none'];on [data-word='the']">
      <h2>A slip of paper</h2>
      <p>On the day before his duel with Aaron Burr, in July 1804, Hamilton stops at the office of a friend and leaves a slip of paper there. It lists the author of every essay. The next day Burr shoots him. In 1818 Madison brings out a list of his own. Both men claim the same twelve essays.</p>
    </li>
    <li data-do="click [data-pick='none'];on [data-word='the'];on [data-word='a'];on [data-word='government'];on [data-word='constitution']">
      <h2>Look at the sentences</h2>
      <p>The two men write alike. In 1941 two statisticians, Frederick Mosteller and Frederick Williams, measured the length of every sentence. Hamilton’s have 34.55 words on average, and Madison’s have 34.59. The words you would think of first are no better. With these four, 20 of the 65 essays whose author is known land on the wrong side.</p>
    </li>
    <li data-do="click [data-pick='none'];on [data-word='upon']">
      <h2>Upon</h2>
      <p>Then somebody looks at a word that nobody thinks about. Hamilton writes “upon” about three times in every thousand words. Madison writes “on”. In all his fourteen essays “upon” comes up seven times. In the twelve disputed ones it comes up three times.</p>
    </li>
    <li data-do="click [data-pick='all']">
      <h2>Thirty small words</h2>
      <p>One word can be an accident. In 1963 Mosteller and David Wallace published thirty of them, words like by, there, whilst and enough, and showed how to add up what each one says. Every essay with a known author falls on the right side. All twelve disputed ones go to Madison.</p>
    </li>
    <li data-do="click [data-pick='all']">
      <h2>Number 55</h2>
      <p>The weakest case is No. 55. Here it is about 460 to 1 for Madison. Mosteller and Wallace did not trust odds like that, not even their own, and marked them down to 80 to 1. It is still enough. Whatever Hamilton was thinking about on the day before the duel, on that slip of paper he claimed too much.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="federalist-demo" data-base="{{ '/assets/profile/data/' | relative_url }}">
  <canvas data-role="court" height="450" style="touch-action: pan-y; cursor: pointer" role="img" aria-label="Odds for Hamilton or Madison for each essay, from the chosen words"></canvas>
  <p class="demo-caption">One dot for each essay. From one line to the next the odds grow by the same factor. The numbered dots are the disputed essays. Tap a dot to see its odds.</p>
  <div class="demo-controls" style="margin-bottom: 0.8rem"><div class="demo-seg"><button type="button" data-pick="all">All thirty words of 1963</button><button type="button" data-pick="none">None</button></div></div>
  <div class="demo-seg small-words" data-role="words" role="group" aria-label="The thirty words of 1963"></div>
  <p class="demo-caption" style="margin-bottom: 0.4rem">And four that are not on the list:</p>
  <div class="demo-seg small-words" data-role="plain" role="group" aria-label="Four other words"></div>
  <div class="demo-readout">
    <div><span class="k">known essays on the wrong side</span><span class="v" data-role="wrong">–</span></div>
    <div><span class="k">disputed essays that go to Madison</span><span class="v" data-role="madison">–</span></div>
    <div><span class="k" data-role="paper-name">weakest case for Madison</span><span class="v" data-role="paper">–</span></div>
  </div>
  <canvas data-role="habit" height="170" style="margin-top: 1.6rem; touch-action: pan-y; cursor: default" role="img" aria-label="How often each essay uses the word you pressed last"></canvas>
  <p class="demo-caption" data-role="habit-text"></p>
  <p class="demo-caption" data-role="status" aria-live="polite">Loading the word counts.</p>
</div>

<div class="explanation" markdown="1">

## From counts to odds

Let $$x_w$$ be the number of times that the word $$w$$ occurs in an essay. Bayes’ theorem turns the counts into odds between the two men:

$$
\frac{P(\text{Madison}\mid x)}{P(\text{Hamilton}\mid x)}
= \frac{P(\text{Madison})}{P(\text{Hamilton})}\;\prod_w \frac{P(x_w\mid \text{Madison})}{P(x_w\mid \text{Hamilton})}.
$$

Take logarithms and the product becomes a sum, so each word pushes the essay a bit to the left or to the right. That is all that happens when you press a button. The page starts from even odds.

{% include fig.liquid name="fe-push" alt="How each word moves the odds for essay No. 55" caption="No. 55, the closest case, word by word. The essay never uses “upon”, and that alone does most of the work." %}

## Words come in clumps

The simple model for $$x_w$$ is a Poisson variable, with a rate for each author times the length of the essay. But a word that has been used once tends to come back, so the counts vary more than that. Mosteller and Wallace took the negative binomial distribution, and I do the same. With mean $$\mu$$ and a number $$k$$ that says how clumped the word is,

$$
P(x) = \frac{\Gamma(x+k)}{\Gamma(k)\,x!}\left(\frac{k}{k+\mu}\right)^{k}\left(\frac{\mu}{k+\mu}\right)^{x},
\qquad \operatorname{Var}(x) = \mu + \frac{\mu^2}{k}.
$$

A Poisson model would not know this and would be too sure of itself.

{% include fig.liquid name="fe-clump" alt="How often the word his occurs in pieces of 200 words" caption="I cut Hamilton’s essays into 530 pieces of 200 words and counted the word “his”. Most pieces have none, but a piece about a king or a president has many. Poisson expects almost none with four or more, and there are 20." %}

## No essay is its own judge

If an essay helped to set the rates, it would be no surprise that it fits them. So each of the 65 essays with a known author is judged by rates from the other 64. There is one flaw left. Mosteller and Wallace picked the thirty words after looking at many texts by the two men, so to find none on the wrong side is a little flattering.

{% include fig.liquid name="fe-rates" alt="How often each man uses each word" caption="The thirty words and four common ones. On the dashed line both men use a word equally often. The words that do the work are far from the line, and most of them are rare." %}

## Don’t believe the trillions

With thirty words some of the odds are astronomical. They come from multiplying as if the words were independent, which they are not, and from allowing only two authors. The order of the essays and the side they fall on mean something. The number of zeros does not. In the 1963 paper the lowest odds for No. 55 are 240 to 1, and after a discount for everything that might be wrong with the model they become 80 to 1. A few scholars still think that the two men wrote some of these essays together, and this page cannot rule that out.

{% include fig.liquid name="fe-odds" alt="The odds for the twelve essays in 1963 and here" caption="The twelve disputed essays. The open circles are from 1963 and the brown dots are mine. The diamonds show what happens if the words are treated as Poisson. The answers are the same, only much too sure of themselves." %}

The text and the details of the fit are not the same as in 1963, but the results are close. For No. 55 the logarithm of the odds is 6.1 here and 5.8 there, and for No. 56 it is 8.7 in both.

## Sources

The text is [Project Gutenberg’s edition](https://www.gutenberg.org/ebooks/1404) of the Federalist papers. It prints Madison’s name over the disputed essays, so I marked those by hand. Leaving out the five by Jay and the three that Hamilton and Madison wrote together, there are 77. The method and the thirty words are from Mosteller and Wallace, [Inference in an authorship problem](https://gwern.net/doc/statistics/bayes/1963-mosteller.pdf) (1963). The story also follows the [Online Library of Liberty](https://oll.libertyfund.org/page/hamilton-the-federalist) for the slip of paper and the [Library of Congress](https://lcm.loc.gov/issue/may-june-2026/the-founders-footnotes/) for the edition of 1818.

</div>
