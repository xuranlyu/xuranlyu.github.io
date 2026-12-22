-- Writes every declaration of mathlib (nodes.tsv) and what it uses (edges.txt). Then run count.c on edges.txt.
import Mathlib
open Lean

run_cmd do
  let env ← getEnv
  let mut id : Std.HashMap Name Nat := {}
  let mut all : Array (Name × ConstantInfo) := #[]
  all := env.constants.fold (init := all) fun a n c => a.push (n, c)
  for h : i in [0:all.size] do id := id.insert all[i].1 i
  let h ← IO.FS.Handle.mk "nodes.tsv" .write
  let e ← IO.FS.Handle.mk "edges.txt" .write
  for (n, c) in all do
    let k := match c with
      | .axiomInfo _ => "axiom" | .thmInfo _ => "thm" | .defnInfo _ => "def" | .opaqueInfo _ => "opaque"
      | .quotInfo _ => "quot" | .inductInfo _ => "induct" | .ctorInfo _ => "ctor" | .recInfo _ => "rec"
    let m := match env.getModuleIdxFor? n with | some i => env.header.moduleNames[i.toNat]! | none => `here
    h.putStrLn s!"{n}\t{k}\t{m}\t{n.isInternal || isPrivateName n || n.isInternalDetail}"
    e.putStrLn (" ".intercalate (c.getUsedConstantsAsSet.toArray.toList.filterMap fun d => (id.get? d).map toString))
  h.flush; e.flush
  logInfo m!"{all.size}"
