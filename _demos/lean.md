---
layout: academic
title: What a theorem stands on
description: Take a proof that a computer has checked and follow it down to its last assumption. Cantor’s theorem rests on 29 things, the fundamental theorem of algebra on 48,169.
short: "Take a proof that a computer has checked and follow it down to its last assumption."
lead: A computer can check a proof only if nothing is left out. So you can ask it what lies under a theorem, all the way down.
topic: Logic · Real proofs in Lean
demo: lean
order: 0.965
figure: lean
color: blue
math: true
story: true
---

<section class="story" data-for="lean-demo" aria-label="The story">
  <ol>
    <li>
      <h2>Jena, June 1902</h2>
      <p>Gottlob Frege has worked for more than twenty years to show that arithmetic is nothing but logic. The second volume is at the printer. Then a letter comes from a young man in England, Bertrand Russell. He likes the book. There is just one place where he has met a difficulty.</p>
    </li>
    <li>
      <h2>One line</h2>
      <p>Take the set of all sets that are not members of themselves. Is it a member of itself? If it is, it is not, and if it is not, it is. One of Frege’s basic laws allows this set, so the system proves a contradiction and with it everything. Frege writes back within days. He adds an appendix to the volume that says so.</p>
    </li>
    <li>
      <h2>Leave nothing out</h2>
      <p>What he wanted did not go away. He wanted proofs without a gap, so that you can see exactly what each one assumes. Today people write such proofs for a computer. It accepts no step that it cannot check. Its library, called mathlib, has 8,785 files, and it keeps a record of what every line uses.</p>
    </li>
    <li>
      <h2>So ask it</h2>
      <p>Below is the fundamental theorem of algebra. Each dot is a definition, a lemma or a type that its proof needs, directly or through others. Move the slider and walk down the longest way, one step at a time.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="lean-demo" data-src="{{ '/assets/profile/data/lean.json' | relative_url }}">
  <div class="demo-controls">
    <label>Theorem <select data-role="pick"></select></label>
    <div class="demo-seg" role="group" aria-label="Colour">
      <button type="button" class="is-on" data-color="area" aria-pressed="true">By subject</button>
      <button type="button" data-color="choice" aria-pressed="false">Axiom of choice</button>
    </div>
  </div>
  <p class="lean-say" data-role="say">Every polynomial that is not constant has a complex root.</p>
  <p class="lean-facts"><b data-role="count">48,169</b> things below it, on <b data-role="levels">299</b> levels. Axioms used: <b data-role="axioms">3</b>. Share that needs the axiom of choice: <b data-role="share">52%</b>.</p>
  <canvas data-role="mountain" height="520" role="img" aria-label="Everything below the theorem, one dot each, level by level"></canvas>
  <div class="lean-legend" data-role="legend"></div>
  <label class="lean-walk">Walk down <input type="range" min="0" max="298" value="0" step="1" data-role="walk"></label>
  <p class="lean-step" aria-live="polite"><span data-role="where">Step 0 of 298</span> · <span data-role="area">analysis</span><br><code data-role="name">Complex.exists_root</code><br><span data-role="next"></span></p>
</div>

<style>
  .lean-say { margin: 1rem 0 0.2rem; font-size: 1.05rem; color: var(--ink); }
  .lean-facts { margin: 0 0 0.8rem; font-variant-numeric: tabular-nums; }
  .lean-legend { display: flex; flex-wrap: wrap; gap: 0.3rem 1.1rem; margin: 0.8rem 0; font-size: 0.86rem; color: var(--muted); }
  .lean-legend span { display: inline-flex; align-items: center; gap: 0.4rem; }
  .lean-legend i { width: 0.7rem; height: 0.7rem; border-radius: 50%; }
  .lean-walk { display: flex; gap: 0.9rem; align-items: center; }
  .lean-walk input { flex: 1; }
  .lean-step { min-height: 6.6em; margin: 0.7rem 0 0; font-size: 0.92rem; color: var(--muted); }
  .lean-step code { display: inline-block; margin-block: 0.25rem; font-size: 0.95rem; color: var(--ink); overflow-wrap: anywhere; }
  .demo-widget:not(.simulation) .lean-mountain { cursor: default; }
  .explanation ul { margin-block: 0.6rem 1.1rem; }
  .explanation pre { padding: 0.9rem 1rem; overflow-x: auto; border-left: 2px solid var(--line); font-size: 0.86rem; line-height: 1.6; }
</style>

<div class="explanation" markdown="1">

## Nine theorems on one scale

{% include fig.liquid name="le-range" alt="Nine towers of very different size, one for each theorem" caption="Everything under nine theorems, all drawn to the same scale. The width shows how many things sit on a level. From left to right: Cantor’s theorem, Schröder and Bernstein, the intermediate value theorem, infinitely many primes, the halting problem, the irrationality of √2, four squares, the derivative of eˣ, and the fundamental theorem of algebra." %}

A thing sits on level 0 if it needs nothing else. Otherwise it sits one level above the highest thing that it needs. All nine have a wide foot. That is logic and the whole numbers, which everything needs.

The size is not the difficulty. It is what this one proof uses, in this one library. A person can show that there are infinitely many primes in five lines. The library does it with tools that were built for much larger jobs, and each tool brings its own past with it.

## A proof is a program

How does a machine check a proof? In Lean, a statement is a type, and a proof is a value of that type. A proof of “$$p$$ and $$q$$” is a pair, a proof of $$p$$ together with a proof of $$q$$. A proof that $$p$$ implies $$q$$ is a function that turns any proof of $$p$$ into a proof of $$q$$. So here is a complete proof that “$$p$$ and $$q$$” gives you “$$q$$ and $$p$$”.

```lean
theorem swap {p q : Prop} : p ∧ q → q ∧ p :=
  fun ⟨a, b⟩ => ⟨b, a⟩
```

It takes a pair and hands it back the other way round. To check the proof is to check that the program returns what it promises.

{% include fig.liquid name="le-swap" alt="A derivation tree and a pair of crossing arrows" caption="The same proof twice. <span class='w'>Left</span><span class='n'>Above</span>, as it is written in a course on symbolic logic, read from top to bottom. <span class='w'>Right</span><span class='n'>Below</span>, what it does." %}

## The smallest tower

Cantor proved in 1891 that a set $$A$$ always has more subsets than elements. Suppose that some map $$e$$ from $$A$$ to the subsets of $$A$$ reaches every subset. Look at the elements that are not in their own subset, $$D=\{x : x\notin e(x)\}$$. It must be $$e(d)$$ for some $$d$$. Then $$d\in D$$ if and only if $$d\notin D$$.

{% include fig.liquid name="le-cantor" alt="Cantor’s theorem, the 29 things under it, and what uses what" caption="All of it. The theorem and the 29 things under it, and lines from each to what it uses. At the bottom are equality, “there exists”, “if and only if”, falsehood and the idea of a set." %}

No axiom appears in this picture. The argument needs only the meaning of its own words. It is also the only one of the nine that does not end at the whole numbers.

## One argument, many theorems

In 1969 William Lawvere found what the arguments of Cantor, Russell, Gödel and Tarski have in common. Here is his theorem in Lean, with its whole proof.

```lean
theorem lawvere {A B : Type*} (e : A → A → B)
    (he : ∀ g : A → B, ∃ a, e a = g) (f : B → B) :
    ∃ b, f b = b := by
  obtain ⟨a, ha⟩ := he (fun x => f (e x x))
  exact ⟨e a a, (congrFun ha a).symm⟩
```

Think of $$e$$ as a table with a row for every element of $$A$$. If every function from $$A$$ to $$B$$ is a row, then every $$f:B\to B$$ leaves some point where it is. Now turn it around. If $$B$$ has an $$f$$ that moves everything, no table can be complete.

{% include fig.liquid name="le-diag" alt="A table of zeros and ones with its diagonal marked and a new row below" caption="A table with values 0 and 1. Go down the diagonal and change every entry. The new row differs from each row of the table in at least one place." %}

For 0 and 1, let $$f$$ swap them, and you get Cantor’s sequences. For true and false, let $$f$$ be “not”, and you get his theorem on subsets. For numbers, let $$f$$ add one, and no list contains all functions. Russell’s set is the diagonal itself.

```lean
theorem cantor_sequences (e : ℕ → ℕ → Bool) : ¬ ∀ g, ∃ n, e n = g :=
  fun he => let ⟨b, hb⟩ := lawvere e he not; Bool.not_ne_self b hb

theorem no_list_of_functions (e : ℕ → ℕ → ℕ) : ¬ ∀ g, ∃ n, e n = g :=
  fun he => let ⟨n, hn⟩ := lawvere e he (· + 1); Nat.succ_ne_self n hn

theorem russell {S : Type*} (mem : S → S → Prop) :
    ¬ ∃ R, ∀ x, mem x R ↔ ¬ mem x x :=
  fun ⟨R, h⟩ => iff_not_self (h R)
```

Lean accepts all of these, and when I ask what they assume it says that they do not depend on any axioms.

## The three axioms

The other eight theorems all use the same three.

- `propext`. If two statements imply each other, they are equal.
- `Quot.sound`. If two things are related by $$r$$, they become equal in the quotient by $$r$$. This is how the library builds fractions, real numbers and the spaces $$L^p$$.
- `Classical.choice`. If something exists, you may pick one.

The third is the axiom of choice, and in Lean it does something surprising. “Every statement is true or false” is not an axiom there. It is a theorem, and its proof uses all three. So whoever argues by contradiction in mathlib is standing on the axiom of choice. Press “Axiom of choice” above to see how far it spreads. It is 12% of what lies under the primes, and 52% for the fundamental theorem of algebra. That does not mean that these theorems need it. It means that nobody there tried to avoid it.

## Why algebra needs an integral

The fundamental theorem of algebra is about polynomials, but its proof here does not stay in algebra. It uses Liouville’s theorem, that a bounded function which is differentiable on the whole complex plane is constant. Liouville’s theorem uses Cauchy’s integral formula. The integral is Lebesgue’s, so measure theory is under there too.

{% include fig.liquid name="le-strata" alt="Which subjects sit at which level under the fundamental theorem of algebra" caption="The tower of the fundamental theorem of algebra by subject. From level 200 up, three quarters is measure theory. Below that come analysis, topology, algebra and order, and in the end logic and the whole numbers." %}

The longest way down has 298 steps. It starts at a polynomial, goes through circle integrals, norms, filters and inequalities, and for eight of the nine theorems it ends in the same place. The last step is `Nat`, the natural numbers. Frege wanted to get them out of pure logic. Lean does not try. It has a rule that lets you make a type from a first element and a next step, and that is what the towers stand on.

I am [a platonist about mathematics]({{ '/thoughts/found-not-made/' | relative_url }}), and this does not prove me right. A machine can tell you that a proof is correct and what it assumes. It cannot tell you why the diagonal is beautiful.

The proofs are from [mathlib](https://github.com/leanprover-community/mathlib4), version 4.37.1. I counted every constant that a proof uses, directly or not. Definitions, lemmas, types and small steps that Lean made for itself all count as one. Lawvere’s paper is [here](http://www.tac.mta.ca/tac/reprints/articles/15/tr15abs.html). December 2026.

</div>
