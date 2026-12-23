---
layout: academic
title: Notes on epistemology
permalink: /notes/epistemology/
description: What do you have when you know something, and not only believe it? Eleven short notes with pictures, from a clock that stands still to three children with mud on their faces, a truth that nobody can know, and some happy fish.
math: true
---

<style>
  .essay { max-width: 46rem; padding-bottom: var(--section); }
  .essay h2 { font-size: clamp(1.45rem, 2.2vw, 1.7rem); margin-top: 2.8rem; }
  .essay h2 + p { margin-top: 0.9rem; }
  .essay h2 .no { margin-right: 0.55rem; color: var(--muted); font-variant-numeric: lining-nums; }
  .essay ul, .essay ol { margin-block: 0.7rem 1rem; }
  .essay li + li { margin-top: 0.35rem; }
  .essay .law { margin: 1.3rem 0; padding-left: 1.1rem; border-left: 3px solid var(--line); color: var(--ink); }
  .essay mjx-container[display="true"] { overflow-x: auto; overflow-y: hidden; max-width: 100%; padding-block: 0.2rem; }
  .ep-lab { margin-block: 1.8rem 2rem; padding-block: 1.2rem; border-block: 1px solid var(--line); }
  .ep-lab svg { display: block; width: 100%; overflow: visible; font-family: var(--sans); }
  .ep-lab svg text { fill: var(--muted); font-size: 12.5px; }
  .ep-lab .row { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.1rem; }
  .ep-lab button { padding: 0.35rem 0.75rem; border: 1px solid var(--line); border-radius: 0.4rem; background: transparent; color: var(--text); cursor: pointer; }
  .ep-lab button[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); }
  .ep-lab button:disabled { opacity: 0.45; cursor: default; }
  .ep-lab .note { margin: 0.8rem 0 0; min-height: 3.4em; color: var(--muted); font-size: 0.94em; }
  #clock-lab .plot { cursor: ew-resize; touch-action: pan-y; }
  #clock-lab .grid { stroke: var(--line); stroke-width: 1; }
  #clock-lab .truth { stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 5 4; }
  #clock-lab .fn { fill: none; stroke: var(--accent); stroke-width: 2.4; }
  #clock-lab .near { fill: none; stroke: var(--clay); stroke-width: 7; stroke-linecap: round; opacity: 0.4; }
  #clock-lab .at { stroke: var(--clay); stroke-width: 1.3; stroke-dasharray: 3 3; }
  #clock-lab circle[r="6"] { fill: var(--clay); }
  #clock-lab dl { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0; margin: 1rem 0 0; font-size: 0.97em; }
  #clock-lab dt, #clock-lab dd { margin: 0; padding-block: 0.42rem; border-top: 1px solid var(--line); font-weight: 400; color: var(--text); }
  #clock-lab dd { padding-left: 1rem; text-align: right; font-weight: 600; }
  #clock-lab dd.yes { color: var(--accent); }
  #clock-lab dd.no { color: var(--clay); }
  #clock-lab .believe { margin: 1.1rem 0 0; color: var(--ink); }
  #mud-lab .kid { cursor: pointer; }
  #mud-lab .kid:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
</style>

<header class="page-head">
  <h1>Notes on epistemology</h1>
  <p>What do you have when you know something, and not only believe it? Eleven short notes, with a picture wherever I could find one.</p>
</header>

<article class="essay ruled" markdown="1">

## <span class="no">1</span>The road to Larissa

In Plato’s _Meno_ Socrates talks about the road to Larissa. If somebody knows this road, he can take you there. But somebody who has never been there, and only happens to have the right opinion about it, takes you there just as well. So what is better about knowing?

Socrates answers with a joke. True opinions are like the statues of Daedalus, which are so alive that they run away if you do not tie them down. Knowledge is a true opinion that is tied down, by reasons.

In textbooks this has become a list. You know that $$p$$ if

1. $$p$$ is true,
2. you believe that $$p$$, and
3. you have good reasons to believe it.

{% include fig.liquid name="ep-three" alt="Four cases and three conditions. Only knowledge has all three" caption="If one of the three is missing, it is not knowledge. Are the three enough?" %}

## <span class="no">2</span>A clock that stands still

Bertrand Russell had a picture for this. You look at the clock on the wall. It says three, and it is three. What you do not know is that the clock has stopped. Your belief is true. You also have a good reason for it, because this clock has always been right. And still you do not know what time it is.

The Buddhist philosopher Dharmottara had a story like that around the year 770. On a hot day you see water, you walk there, and you find water. But what you saw was a mirage. The water was under a rock. In 1963 Edmund Gettier published three pages with two more cases of this kind, and after that hardly anybody believed in the list.

Here is the clock. Pull the brown line to the time at which you look.

<div class="ep-lab" id="clock-lab" markdown="0">
  <div class="row" role="group" aria-label="Which clock">
    <button type="button" data-kind="good" aria-pressed="false">It works</button><button type="button" data-kind="still" aria-pressed="true">It has stopped</button><button type="button" data-kind="slow" aria-pressed="false">It is slow</button><button type="button" data-kind="back" aria-pressed="false">It runs backwards</button>
  </div>
  <svg class="plot" role="img" aria-label="What the clock says against what time it is, with the diagonal on which both agree, and two clock faces"></svg>
  <p class="believe">You believe: <span data-is="belief"></span></p>
  <dl>
    <dt>Is it true?</dt><dd data-is="true"></dd>
    <dt>Do you have a good reason?</dt><dd data-is="reason"></dd>
    <dt>If it were not so, would you notice?</dt><dd data-is="notice"></dd>
    <dt>Half an hour earlier or later, would you have been right too?</dt><dd data-is="safe"></dd>
  </dl>
  <p class="note"></p>
</div>

The stopped clock crosses the dashed line once in twelve hours, and Gettier’s cases live at such crossings. The belief and the truth meet there, but nothing holds them together.

The last two questions are two ways to say what is missing. Robert Nozick asked in 1981 for the first one, which is called **sensitivity**. If it were not so, you would not believe it. Ernest Sosa asked in 1999 for something like the second, **safety**. You could not easily have been wrong. The clock that runs backwards shows that they are not the same. Look at it at six. It passes the first test and fails the second. (I count every belief that you could easily have got from this clock, not only the belief that it is six.)

Linda Zagzebski showed in 1994 why it is so hard to mend the list. As long as good reasons can go together with a mistake, you can take such a case and add some luck, and the belief is true again by accident. Timothy Williamson says that we should stop taking knowledge apart. We should begin with it and explain the rest by it, what a good reason is, and when you may claim something.

## <span class="no">3</span>The brain in the vat

Somebody has taken your brain out, put it into a vat, and sends it exactly the signals that you are getting now. How do you know that this has not happened? Descartes had an evil demon for the same job.

{% include fig.liquid name="ep-triad" alt="Three sentences in a triangle, that you know you have hands, that this would tell you that you are no brain in a vat, and that you do not know you are no brain in a vat" caption="Each of the three sounds right. They cannot all be right." %}

So one of them has to go. The sceptic lets the first one go. G. E. Moore keeps his hands and says that then he also knows that he is no brain in a vat. Nozick gives up the one in the middle. He can, because of the first test above. If you had no hands, you would notice. If you were a brain in a vat, you would not.

There is a fourth way. Maybe “to know” is a little like “tall”. A tall jockey is not a tall basketball player, and what counts as knowing in the street does not count in the seminar. This is called contextualism.

## <span class="no">4</span>Almost certain, a thousand times

There is a lottery with a thousand tickets, and one of them wins. Take the first ticket. You can be 99.9 percent sure that it loses. Is that enough to believe it? If it is, you believe the same of the second ticket, and of all the others. Then you believe that no ticket wins, and you know that one does.

{% include fig.liquid name="ep-lottery" alt="A straight line from 100 percent to 0 for the tickets and a curve that ends at 37 percent for the steps of a proof" caption="One ticket out of 1,000 wins. For the proof, each step is right with 99.9 percent, independently of the others." %}

This is Henry Kyburg’s paradox from 1961. He gave up the rule that you may put two beliefs together with an “and”. David Makinson has the same for authors. An author believes every single sentence in his book, and writes in the preface that there are surely some mistakes in it.

It happens in mathematics too. If you are 99.9 percent sure of each step, then a proof with a thousand steps is right with only 37 percent. That is a good reason to let [a computer check it]({{ '/demos/lean/' | relative_url }}).

## <span class="no">5</span>Where do the reasons end?

You say something, and a child asks why. You give a reason, and the child asks why. The ancient sceptic Agrippa saw that this can go on in three ways only. It never ends, or it comes back to something that you have said already, or you stop somewhere and give no reason.

{% include fig.liquid name="ep-ends" alt="Reasons as arrows, in a chain without end, in a circle, on a ground, and in a web" caption="Each arrow goes from a reason to what it is a reason for." %}

Agrippa thought that all three are bad. Most philosophers pick the third and look for a ground that needs no reason. Others say that the circle is not so bad if it is large, and call it a web. Whatever holds up one belief is all the others.

Mathematics looks like the third picture, with the axioms at the bottom. But why do we believe the axioms? Some of them because they look obvious. For others Kurt Gödel gave a different answer. An axiom can deserve our trust because of what follows from it. So in mathematics the proofs go up from the axioms, and some of the reasons come back down.

## <span class="no">6</span>The next emerald

All emeralds that anybody has seen are green. So the next one will be green. David Hume asked why. It is no contradiction that nature changes tomorrow. And if you say that it has never done that so far, you are using the very thing that you wanted to show.

Nelson Goodman made it worse in 1955. Call a thing **grue** if it is green and somebody looks at it before a certain day, say the first of January 2030, and if it is blue otherwise. All emeralds that anybody has seen are green. They are all grue as well. So will the first emerald that somebody digs out in 2030 be green, or will it be grue, which means blue?

{% include fig.liquid name="ep-grue" alt="Points on a curve until today. After that one curve goes on and another one bends down" caption="Two rules that agree on everything we have seen." %}

You may say that “grue” is not a fair word, because there is a date in it. But somebody who has grown up with “grue” and “bleen” would say this about “green”. For him a thing is green if it is grue before 2030 and bleen afterwards. So the data alone do not tell you which words to use. Whoever fits a rule to old prices has this problem every day. I have written about it in [Is it noise?]({{ '/thoughts/is-it-noise/' | relative_url }})

## <span class="no">7</span>To fall and to climb

Karl Popper’s way out was not to climb at all. A thousand white swans do not prove that all swans are white, and one black swan proves that they are not. So a theory cannot become certain, it can only fail. A good one says clearly what must not happen, and then it survives.

Imre Lakatos saw that it is not so simple. A theory is never tested alone. If the planet is in the wrong place, there may be another planet that pulls at it. Once this was right, and it was Neptune. Once it was wrong. That planet was called Vulcan, and nobody ever found it. So Lakatos does not judge a single theory. He looks at the whole series. Does it predict new things, or is it only being repaired?

Thomas Bayes gives a number to how sure you are, and a rule for changing it. If $$H$$ is a hypothesis and $$E$$ is what you see, then

$$
P(H\mid E)=\frac{P(E\mid H)}{P(E)}\,P(H).
$$

{% include fig.liquid name="ep-bayes" alt="Three people who start at 50, 5 and 0.01 percent and all end near 100 percent, and one who starts at 0 and stays there" caption="Is this coin fair, or does it fall on heads in 70 percent of the throws? It is the second. The curves show how sure four people are of that, after the same throws." %}

Look at where they start. It matters less and less, and in the end they agree. Only the one who has started at 0 learns nothing, whatever he sees, because 0 times anything is 0. So never be quite certain about something that could be otherwise.

## <span class="no">8</span>Mud

Three children have played outside, and some of them have mud on their foreheads. Each of them sees the others and not itself. Their father says, “At least one of you is muddy.” Then he asks, “Do you know if you are muddy?” They all answer at once. He asks again, and again.

Press on a child to make it muddy or clean. Then let the father speak and ask.

<div class="ep-lab" id="mud-lab" markdown="0">
  <div class="row">
    <button type="button" data-do="tell">“At least one of you is muddy.”</button><button type="button" data-do="ask">“Do you know if you are muddy?”</button><button type="button" data-do="again">Again</button>
  </div>
  <svg class="plot" aria-label="Three children and a cube of eight possible worlds"></svg>
  <p class="note"></p>
</div>

If $$k$$ children are muddy, then all of them say “no” $$k-1$$ times, and at the $$k$$-th question the muddy ones say “yes”.

Behind this there is a definition of knowledge by Jaakko Hintikka. You know that $$p$$ if $$p$$ is true in every world that you cannot tell from the real one. A child cannot tell its two worlds apart, the one with mud on its own face and the one without. When a line in the cube is gone, somebody has learned something.

The strange part is the father’s first sentence. If two children are muddy, everybody can see mud. He tells them nothing new. But try the question without the sentence. You can ask for ever, and nobody learns anything. The sentence does not tell them that there is mud. It tells them that everybody knows it, that everybody knows that everybody knows it, and so on. David Lewis called this **common knowledge**. He needed it to explain what a convention is, like driving on the right. Robert Aumann brought it to economics. If two people start from the same probabilities, and it is common knowledge how likely each of them now finds something, then both find it equally likely. They cannot agree to disagree.

In this picture two more rules hold. If you know something, you know that you know it. If you do not know something, you know that you do not. Hintikka did not accept the second one, and Williamson does not accept the first one either. In the _Analects_ Confucius says it to his pupil Zilu.

> 知之为知之，不知为不知，是知也。
>
> To take what you know as known and what you do not know as not known, that is knowing.

In logic these are rules about perfect children. In the _Analects_ it is advice, and people need advice only for what does not happen by itself.

## <span class="no">9</span>A truth that nobody can know

Can everything that is true be known, at least by somebody, at some time? It sounds modest. Frederic Fitch published an argument against it in 1963. It had come from a referee, and the referee was Alonzo Church.

Take a truth $$s$$ that in fact nobody ever knows. There surely are some, perhaps the number of hairs that Plato had on the day when he was born. Now look at the sentence

$$
q=\text{“}s\text{, and nobody ever knows that }s\text{”}.
$$

It is true. Suppose that somebody knows $$q$$. Then he knows its first half, so he knows $$s$$. But what is known is true, so the second half of $$q$$ is true as well, and it says that nobody knows $$s$$. That is a contradiction. So nobody can know $$q$$.

**Fitch’s theorem.** _If there is a truth that nobody ever knows, then there is a truth that nobody can know._
{: .law }

{% include fig.liquid name="ep-fitch" alt="Three nested sets, known, knowable and true. The sentence s lies in the second and the sentence q outside of it" caption="Somebody could have found out s. For the brown sentence there is no way." %}

If you think that truth is nothing but what we can find out, this hurts. Then every truth would be known to somebody at some time. I am a platonist, and it does not surprise me. In [Was it true in October?]({{ '/thoughts/true-in-october/' | relative_url }}) I wrote about a theorem that was true before anybody knew it. In October there was also the truth “it is so, and nobody knows it yet”. Nobody could know that one in October. In November, when somebody could have, it was no longer true.

## <span class="no">10</span>How do I know about numbers?

This is the question that a platonist does not like. Paul Benacerraf asked it in 1973, and Hartry Field made it sharper. When mathematicians believe a theorem, they are almost always right. This cannot be an accident, so there should be an explanation. But if numbers are not in space and time and do nothing to anybody, what could the explanation be?

It is the clock again. The belief is there, it is true, and there are good reasons, namely proofs from axioms. What we want to see is the thing that holds the axioms and the numbers together, the way a spring and some wheels hold a good clock and the sun together.

One reply is that a theorem could not have been false, so there is no luck in believing it. That is too quick, because I could easily have believed a false one. Another reply is that every consistent story about numbers is true of something, so that we cannot miss. Then we have to be right about what is consistent, and that is also about something that we do not see. I still have no good answer. I believe that it was found and not made, and I cannot tell you how the finding works.

## <span class="no">11</span>The fish

The last one is more than two thousand years old. Zhuangzi and Huizi are walking on the bridge over the river Hao.

{% include fig.liquid name="ep-fish" alt="Two people on a bridge, and four fish in the water below" caption="From the chapter “Autumn Floods” of the Zhuangzi." %}

> 庄子曰：“鯈鱼出游从容，是鱼之乐也。”<br>
> 惠子曰：“子非鱼，安知鱼之乐？”<br>
> 庄子曰：“子非我，安知我不知鱼之乐？”<br>
> 惠子曰：“我非子，固不知子矣；子固非鱼也，子之不知鱼之乐，全矣！”<br>
> 庄子曰：“请循其本。子曰‘汝安知鱼乐’云者，既已知吾知之而问我，我知之濠上也。”

“The fish swim around so freely,” says Zhuangzi. “Fish are happy like that.” Huizi says, “You are not a fish. How do you know that they are happy?” Zhuangzi says, “You are not me. How do you know that I do not know it?” Huizi says, “I am not you, so I do not know about you. And you are certainly not a fish, so you do not know about the fish. That is all there is to it.”

By the rules of the game Huizi has won. Then Zhuangzi says, “Let us go back to the start. You asked me how I know that the fish are happy. So you knew that I knew it when you asked. I know it from up here, on the bridge.”

You can take the end as a trick. The word 安 asks “how”, and it can also ask “from where”, and Zhuangzi answers the second question. But maybe it is a good answer. If somebody asks me how I know something, he does not always want a definition. He wants to know where I stood.

## To read on

- [The Analysis of Knowledge](https://plato.stanford.edu/entries/knowledge-analysis/), with Gettier, sensitivity, safety and the way back to Williamson
- [Epistemic Paradoxes](https://plato.stanford.edu/entries/epistemic-paradoxes/), for the lottery and the preface
- [The Problem of Induction](https://plato.stanford.edu/entries/induction-problem/), for Hume and Goodman
- [Common Knowledge](https://plato.stanford.edu/entries/common-knowledge/), where the children have barbecue sauce on their faces
- [Fitch’s Paradox of Knowability](https://plato.stanford.edu/entries/fitch-paradox/)
- [Platonism in the Philosophy of Mathematics](https://plato.stanford.edu/entries/platonism-mathematics/), for Benacerraf and Field
- [莊子·秋水](https://zh.wikisource.org/zh-hant/%E8%8E%8A%E5%AD%90/%E7%A7%8B%E6%B0%B4), the whole chapter

Written with AI assistance (Claude), December 2026.

</article>

<script defer src="{{ '/assets/profile/essays/knowing.js' | relative_url | bust_file_cache }}"></script>
