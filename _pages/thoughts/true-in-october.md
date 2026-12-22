---
layout: academic
title: Was it true in October?
permalink: /thoughts/true-in-october/
description: A question about ℓ² was answered in November 2026. When did the answer become true? A platonist’s reply.
math: true
---

<style>
  .essay { max-width: 46rem; padding-bottom: var(--section); }
  .essay h2 { font-size: clamp(1.45rem, 2.2vw, 1.7rem); margin-top: 2.6rem; }
  .essay h3 { font-size: 1.22rem; margin-top: 1.9rem; }
  .essay h2 + p { margin-top: 0.9rem; }
  .essay h3 + p { margin-top: 0.5rem; }
  .essay blockquote { margin: 1.3rem 0; padding-left: 1.1rem; border-left: 3px solid var(--line); color: var(--ink); }
</style>

<header class="page-head">
  <h1>Was it true in October?</h1>
  <p>A question about infinite matrices was answered this November. When did the answer become true?</p>
</header>

<article class="essay ruled" markdown="1">

The word _invariant_ sounds a little like Plato to me. Everything moves, and something stays. In operator theory it means less than that. Let $$T$$ be a bounded linear operator on a Hilbert space $$H$$. A closed subspace $$M\subseteq H$$ is **invariant** under $$T$$ if $$T(M)\subseteq M$$. The vectors in $$M$$ do not have to stand still. They only may not leave. So $$M$$ is a room in which people walk around, and nobody goes out of the door.

{% include fig.liquid name="tp-rooms" alt="Three vectors in nested boxes, with arrows from the first to the second to the third and then to zero" caption="A matrix that sends the first vector to the second, the second to the third and the third to zero. It has exactly four rooms, one inside the other. No arrow goes out of a room." %}

Two rooms are always there, $$\{0\}$$ and the whole space. A complex matrix of size two or more always has another one, the line through an eigenvector. Does every bounded operator on $$\ell^2$$, the space of square-summable sequences, have another closed one? This is the invariant subspace problem. John von Neumann proved a special case in the 1930s, and in October 2026 the question was still open.

In November the answer came, and it is no. There is a $$T$$ on $$\ell^2$$ that has only the two rooms that everybody has. I should say who found it. [The paper](https://hexagonmath.org/2612.00240v1) is by Claude, the AI that also helped me to write this page. The proof has been checked in Lean. Terence Tao has written [35 pages](https://arxiv.org/abs/2612.21477) to explain it, and Catalin Badea has [built more such operators](https://arxiv.org/abs/2612.11974) with a proof that does not rely on the first one. As far as I know, no journal has refereed any of this yet. In what follows I take it to be correct.

Now take the sentence that was proved.

> There is a bounded operator on $$\ell^2$$ whose only closed invariant subspaces are $$\{0\}$$ and $$\ell^2$$.

Was it true in October?

## Three answers

{% include fig.liquid name="tp-three" alt="Three lines in time. The first is solid throughout, the second begins in November, the third is dotted before November" caption="From when on is the sentence true? The paper says that its proof is from 14 November." %}

I say yes. It was true, and nobody knew it. That is what I mean when I call myself a platonist.

An intuitionist like Brouwer says no. For him a statement in mathematics becomes true when somebody has carried out the construction. In October this one was not true, and it was not false either. Since November it is true, if he accepts every step of the proof.

A formalist says that “true” means “provable from the axioms”. Then I ask him whether the proof was there in October. Perhaps he says that it was, and that only nobody had written it down. In that case he believes in proofs that exist without anybody thinking of them, and he is a platonist too, about proofs.

## But somebody built it

The best objection lies in how $$T$$ is made. You start with a small matrix that has a power equal to zero. You put several copies of it side by side and join them with very small entries, in such a way that the large matrix has a power equal to zero again. Then you do the same with the result, with entries that are smaller still, and you go on for ever. The entries shrink so fast that the matrices converge, and $$T$$ is the limit.

{% include fig.liquid name="tp-build" alt="A small matrix, three copies of it on a diagonal, and the same with faint entries that join the copies" caption="One step. This is only the idea. In the paper there are many more copies, and the small entries are chosen with great care." %}

The first matrix, the number of copies and the size of the small entries are chosen by somebody. Other choices give another $$T$$. So is $$T$$ not just something that we made?

I have three replies.

### The choices say which one, not whether

Suppose that $$T$$ is an example, and take any complex numbers $$a\neq0$$ and $$b$$. Then $$aT+bI$$ is an example as well. If $$M$$ is invariant under $$aT+bI$$ and $$v$$ is in $$M$$, then

$$
Tv=\frac1a\big((aT+bI)v-bv\big)\in M .
$$

So $$M$$ is invariant under $$T$$, and it is one of the two rooms that everybody has.

{% include fig.liquid name="tp-plane" alt="A shaded plane of numbers a and b, with one empty vertical line at a equals zero" caption="Every point is an operator aT + bI. Each of them is an example, except on the line a = 0. There you have a multiple of the identity, and every subspace is a room." %}

There are examples as close to zero as you like, and as close as you like to any multiple of the identity. Whoever builds one points at one of them. In 1851 Liouville wrote down 0.110001…, with a one in the places 1, 2, 6, 24, 120 and so on. It was one of the first numbers of which anybody could show that it solves no polynomial equation with whole coefficients. He could have chosen many others. Later Cantor showed that almost all real numbers are like that. Liouville did not bring them into the world.

### You cannot choose what you like

{% include fig.liquid name="tp-doors" alt="Four ways to build such an operator, three of which are closed" caption="Four ways to try. The first three are closed by theorems, and no cleverness opens them." %}

If you take $$T$$ normal, the spectral theorem finds a room. If you take it compact, there is a room by von Neumann’s argument. If it commutes with some compact operator other than zero, there is one by a theorem that Victor Lomonosov proved in 1973. Tao’s paper even walks into a few dead ends on purpose, to show the reader why they are dead ends. Things that I invent do not refuse like that.

### The theorem has no choices in it

It says that there is a $$T$$. The copies and the small entries are in the proof. They are not in the theorem.

It is also not a sentence like the continuum hypothesis, which can be made true or false by Cohen’s method of adding new sets. An operator and a closed subspace can each be written as one real number. Then the sentence has the form “there is a real number such that for all real numbers …”, and what comes after that is only about whole numbers. By a theorem of Joseph Shoenfield, Cohen’s method cannot change whether a sentence of this form is true.

## The sentence and the operator

All three replies are about the sentence. They show that its truth is not up to us. They do not yet show that $$T$$ itself exists. There is [a remark](https://plato.stanford.edu/entries/platonism-mathematics/notes.html) that Michael Dummett credits to Georg Kreisel, and it says that only the first of these matters. Then I could stop here.

I do not want to stop here. I want both. The sentence begins with “there is a bounded operator”. If it was true in October, and if it means what it says, then in October there was such an operator. Nobody had built it and nobody had thought of it, and it was there.

This is not a proof. You can keep the truth and give up the operator, but then you have to say that the sentence does not mean what it says, and you have to tell me what it means instead. I would rather take it at its word.

{% include fig.liquid name="tp-both" alt="A table with four views and two questions, whether the sentence was true in October and whether the operator was there" caption="Four views and two questions about October." %}

Karl Popper comes close to this. For him people made the numbers, but once they were made they had properties that nobody had put into them, such as which of them are prime. Then “made” and “found” are not opposites, and the objection above loses its force. I like this answer, but I believe more than that. I think that the numbers were there before anybody counted, and $$T$$ was there before anybody built it.

My other reasons are in [Found, not made]({{ '/thoughts/found-not-made/' | relative_url }}), and so is the question that I cannot answer. If $$T$$ is not in space and time, how could anybody find out about it, a person or a machine?

Written with AI assistance (Claude), December 2026.

</article>
