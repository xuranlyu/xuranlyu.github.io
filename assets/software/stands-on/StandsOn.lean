/-
`#stands_on foo` prints what the declaration `foo` rests on: how many other declarations
its statement and proof use, directly or through others, on how many levels, with which
axioms, and the longest chain from `foo` down to something that uses nothing else.

Copy this file into your project, `import` it, and write `#stands_on` below your theorem.
Only Lean itself is needed. Written with AI assistance (Claude), December 2026. Public domain (CC0).
-/
import Lean

open Lean Elab Command

namespace StandsOn

/-- Everything that `root` uses, directly or not, with the direct uses of each. -/
partial def below (env : Environment) (root : Name) : Std.HashMap Name (Array Name) := Id.run do
  let mut seen : Std.HashMap Name (Array Name) := {}
  let mut todo := #[root]
  while !todo.isEmpty do
    let n := todo.back!
    todo := todo.pop
    if seen.contains n then continue
    if let some c := env.find? n then
      let uses := c.getUsedConstantsAsSet.toArray
      seen := seen.insert n uses
      for u in uses do
        unless seen.contains u do todo := todo.push u
  return seen

/-- The level of each declaration, and the next step of the longest way down.
A type and its constructors use each other, so they share a level. -/
def levels (g : Std.HashMap Name (Array Name)) : Std.HashMap Name (Nat × Option Name) := Id.run do
  let groups := Lean.SCC.scc g.keys fun n => ((g.getD n #[]).filter g.contains).toList
  let mut level : Std.HashMap Name (Nat × Option Name) := {}
  for group in groups do
    let mut best : Nat × Option Name := (0, none)
    for n in group do
      for u in g.getD n #[] do
        if let some (k, _) := level[u]? then
          if k + 1 > best.1 then best := (k + 1, some u)
    for n in group do level := level.insert n best
  return level

elab "#stands_on " id:ident : command => do
  let root ← liftCoreM <| realizeGlobalConstNoOverloadWithInfo id
  let env ← getEnv
  let g := below env root
  let level := levels g
  let axioms := g.keys.filter fun n => (env.find? n).any (· matches .axiomInfo _)
  let mut chain := #[root]
  let mut here := (level.getD root (0, none)).2
  while here.isSome do
    let n := here.get!
    chain := chain.push n
    here := (level.getD n (0, none)).2
  let axiomText := if axioms.isEmpty then "no axioms" else ", ".intercalate (axioms.map toString)
  let shown := if chain.size ≤ 14 then chain.toList.map toString
    else (chain.toList.take 7).map toString ++ [s!"… {chain.size - 14} more …"] ++ (chain.toList.drop (chain.size - 7)).map toString
  logInfo m!"{root} rests on {g.size - 1} other declarations, on {(level.getD root (0, none)).1 + 1} levels.\n\
    Axioms: {axiomText}\n\
    Longest chain:\n  {"\n  ".intercalate shown}"

end StandsOn
