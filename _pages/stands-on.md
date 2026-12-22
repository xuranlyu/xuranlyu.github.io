---
layout: academic
title: What does a theorem stand on?
permalink: /software/stands-on/
description: Look up any theorem in mathlib and see how much lies under it, on how many levels, and which axioms it uses. With a Lean command for your own theorems.
---

<style>
  .so { margin-bottom: var(--section); }
  .so-ask { position: relative; max-width: 46rem; }
  .so-ask label { display: block; margin-bottom: 0.5rem; color: var(--ink); font-weight: 560; }
  .so-ask input { width: 100%; padding: 0.8rem 1rem; border: 1px solid var(--muted); border-radius: 0.45rem; background: var(--panel); color: var(--ink); font: 1rem/1.5 var(--mono); }
  .so-ask input:focus { outline: 2px solid var(--accent); outline-offset: 1px; }
  .so-ask ul { position: absolute; z-index: 5; inset-inline: 0; margin: 0.3rem 0 0; padding: 0.3rem; max-height: 22rem; overflow-y: auto; list-style: none; background: var(--panel); border: 1px solid var(--line); border-radius: 0.45rem; box-shadow: 0 10px 30px rgb(10 25 50 / 16%); }
  .so-ask li { display: flex; gap: 1rem; justify-content: space-between; padding: 0.42rem 0.7rem; border-radius: 0.3rem; font: 0.88rem/1.45 var(--mono); color: var(--text); cursor: pointer; }
  .so-ask li span { overflow-wrap: anywhere; }
  .so-ask li:hover, .so-ask li[aria-selected="true"] { background: var(--wash); color: var(--ink); }
  .so small { color: var(--muted); font-family: var(--sans); font-variant-numeric: tabular-nums; }
  .so-state { min-height: 1.6em; margin: 0.5rem 0 0; color: var(--muted); font-size: 0.92rem; }
  .so-try { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.4rem; }
  .so-try button { padding: 0.4rem 0.85rem; border: 1px solid var(--line); border-radius: 0.4rem; background: transparent; color: var(--text); font-size: 0.92rem; cursor: pointer; }
  .so-try button:hover { border-color: var(--accent); color: var(--accent); }
  .so-result { margin-top: 2.2rem; padding-top: 1.8rem; border-top: 1px solid var(--line); }
  .so-result h2 { font: 560 1.18rem/1.4 var(--mono); letter-spacing: 0; overflow-wrap: anywhere; }
  .so-result > p { margin-top: 0.3rem; color: var(--muted); }
  .so-big { display: grid; grid-template-columns: repeat(3, auto); justify-content: start; gap: 0.6rem 3.4rem; margin: 1.6rem 0 1.8rem; }
  .so-big dt { grid-row: 2; color: var(--muted); font-size: 0.92rem; }
  .so-big dd { margin: 0; color: var(--ink); font: 490 clamp(2rem, 4.4vw, 2.9rem)/1.1 var(--serif); font-variant-numeric: tabular-nums; }
  .so-big dd.words { align-self: end; padding-bottom: 0.35rem; font: 1rem/1.4 var(--mono); }
  .so-bar { position: relative; max-width: 46rem; height: 0.5rem; border-radius: 0.25rem; background: linear-gradient(90deg, var(--wash), var(--accent)); }
  .so-bar i { position: absolute; top: -0.35rem; width: 3px; height: 1.2rem; margin-left: -1px; border-radius: 2px; background: var(--clay); }
  .so-say { max-width: 46rem; margin-top: 0.9rem !important; }
  .so-way { margin-top: 1.8rem; }
  .so-way summary { color: var(--accent); font-weight: 520; cursor: pointer; }
  .so-way ol { max-height: 26rem; margin: 0.9rem 0 0; padding: 0; overflow-y: auto; list-style: none; border-block: 1px solid var(--line); }
  .so-way li { display: flex; gap: 1rem; justify-content: space-between; padding: 0.3rem 0.4rem 0.3rem 0; }
  .so-way li button { padding: 0; border: 0; background: none; color: var(--text); font: 0.88rem/1.5 var(--mono); text-align: left; overflow-wrap: anywhere; cursor: pointer; }
  .so-way li button:hover { color: var(--accent); text-decoration: underline; }
  .essay { max-width: 46rem; padding-bottom: var(--section); }
  .essay h2 { font-size: clamp(1.45rem, 2.2vw, 1.7rem); margin-top: 2.6rem; }
  .essay h2 + p { margin-top: 0.9rem; }
  .essay pre { padding: 0.9rem 1rem; overflow-x: auto; border-left: 2px solid var(--line); font-size: 0.86rem; line-height: 1.6; }
  .essay li + li { margin-top: 0.3rem; }
  @media (max-width: 640px) { .so-big { grid-template-columns: repeat(2, auto); gap: 0.4rem 2.2rem; } .so-big dt { grid-row: auto; } .so-big div { display: flex; flex-direction: column-reverse; justify-content: flex-end; } }
</style>

<header class="page-head">
  <h1>What does a theorem stand on?</h1>
  <p>Look up any theorem in mathlib, the library of mathematics that the proof checker Lean has checked. You see how much lies under it, all the way down to the axioms.</p>
</header>

<div class="so ruled" id="stands-on" data-src="{{ '/assets/profile/data/mathlib.gz' | relative_url }}" data-size="3420502">
  <div class="so-ask">
    <label for="so-name">Name of a theorem or definition</label>
    <input id="so-name" data-role="name" type="text" role="combobox" aria-autocomplete="list" aria-controls="so-list" aria-expanded="false" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="strong_law">
    <ul id="so-list" data-role="list" role="listbox" aria-label="Names" hidden></ul>
  </div>
  <p class="so-state" data-role="status" aria-live="polite"></p>
  <div class="so-try" role="group" aria-label="Examples">
    <button type="button" data-open="Function.cantor_surjective">Cantor</button>
    <button type="button" data-open="Nat.exists_infinite_primes">Infinitely many primes</button>
    <button type="button" data-open="exists_extension_norm_eq">Hahn–Banach</button>
    <button type="button" data-open="MeasureTheory.tendsto_integral_of_dominated_convergence">Dominated convergence</button>
    <button type="button" data-open="ProbabilityTheory.strong_law_ae">Law of large numbers</button>
    <button type="button" data-open="ProbabilityTheory.tendstoInDistribution_inv_sqrt_mul_sum_sub">Central limit theorem</button>
    <button type="button" data-open="legendreSym.quadratic_reciprocity">Quadratic reciprocity</button>
  </div>
  <section class="so-result" data-role="result" aria-live="polite">
    <h2 data-role="title">ProbabilityTheory.tendstoInDistribution_inv_sqrt_mul_sum_sub</h2>
    <p><span data-role="kind">theorem in Mathlib.Probability.CentralLimitTheorem</span> · <a data-role="docs" href="https://leanprover-community.github.io/mathlib4_docs/find/?pattern=ProbabilityTheory.tendstoInDistribution_inv_sqrt_mul_sum_sub#doc">Read it ↗</a></p>
    <dl class="so-big">
      <div><dt>other things below it</dt><dd data-role="count">55,220</dd></div>
      <div><dt>levels</dt><dd data-role="levels">303</dd></div>
      <div><dt>axioms</dt><dd class="words" data-role="axioms">propext, Classical.choice, Quot.sound</dd></div>
    </dl>
    <div class="so-bar" aria-hidden="true"><i data-role="needle" style="left: 99.8%"></i></div>
    <p class="so-say">That is more than for <b data-role="share">99.8%</b> of the theorems in mathlib.</p>
    <details class="so-way" data-role="way" hidden>
      <summary>The longest way down</summary>
      <ol data-role="chain"></ol>
    </details>
  </section>
</div>

<article class="essay" markdown="1">

## Your own theorem

Copy [StandsOn.lean]({{ '/assets/software/stands-on/StandsOn.lean' | relative_url }}) into your project. It needs nothing but Lean. Then write one line under your theorem.

```lean
import Mathlib
import StandsOn

theorem square (a b : ℝ) : (a + b) ^ 2 = a ^ 2 + 2 * a * b + b ^ 2 := by ring

#stands_on square
```

Lean answers that this rests on 5,353 other declarations, on 110 levels, with three axioms. The longest way down goes through the real numbers.

## What the whole library looks like

{% include fig.liquid name="so-hist" alt="Histogram of the number of things below a theorem, for all theorems in mathlib" caption="All 265,588 theorems of mathlib by how much lies under them. The scale is logarithmic. Grey theorems do not use the axiom of choice." %}

Half of the theorems rest on fewer than 2,300 things. The largest number is 75,517, for [the theorem](https://leanprover-community.github.io/mathlib4_docs/find/?pattern=IsCyclotomicExtension.Rat.eleven_pid#doc) that every ideal in the ring of integers of the 11th cyclotomic field has a single generator.

Four out of five theorems use the axiom of choice. That does not mean that they need it. But there is a sharp border. **Every theorem with more than 2,661 things below it uses choice**, without one exception.

{% include fig.liquid name="so-fields" alt="Number of things below a theorem for each part of mathlib, with probability at the top" caption="The middle theorem of each part of the library, and the middle half around it. Only parts with more than 900 theorems." %}

Probability is at the top. It comes after measure theory, measure theory comes after topology and the real numbers, and a random variable needs all of them before you can write down the first line. Logic is at the bottom, as it should be.

## How I counted

A theorem uses every constant that appears in its statement or in its proof. Those use others, and so on. I count each thing once, with definitions, types and the small lemmas that Lean makes for itself. A thing sits on level 1 if it uses nothing else, and otherwise one level above the highest thing that it uses.

The library has 832,788 declarations that use each other 22 million times. To count what is under every one of them you need the whole transitive closure. The program walks up the levels with 1,024 bits at a time, one bit for each declaration that might be below. On two cores this takes 25 seconds. You can run it yourself with [the export from Lean]({{ '/assets/software/stands-on/export-graph.lean' | relative_url }}) and [the counter in C]({{ '/assets/software/stands-on/count.c' | relative_url }}).

Two things to keep in mind. The numbers are about one proof in one library. Another proof of the same theorem may rest on much less. And I left out names that Lean makes for its own use, so you cannot search for those, but they are counted.

This is mathlib v4.37.1 with Lean 4.37.1. There is a longer story about nine of these theorems in [this demo]({{ '/demos/lean/' | relative_url }}). Made with AI assistance (Claude), December 2026.

</article>

<script src="{{ '/assets/software/stands-on/stands-on.js' | relative_url }}" defer></script>
