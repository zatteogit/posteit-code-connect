# Retiring components, and the deleted-but-still-bound family

Read this before retiring a component or acting on "unused" tokens.

## Whose consumers are they, and what does the count mean

- **An instance count is a measure of the component you queried.** Before
  sizing work on a consumer count, ask *whose* consumers they are — a child's
  instances are not the parent's, and the two can differ by orders of
  magnitude. Use a method that sees ghosts: `ComponentNode.instances` does,
  `findAllWithCriteria` does not, and **the difference between the two counts
  is itself a datum** (how much of the population is already dead).
- **"Orphaned once X dies" is not a delete list.** A library component is
  *meant* to have zero instances — its consumers live in the product, not in
  the library. The criterion stays the anchor in the code; the orphan list
  only finds components kept alive by **a stated reason that has since become
  false** ("keep — still has live instances", now at zero).
- **The perimeter of a removal is set by the host, not the thing removed.**
  Ask *why is that instance there*: the variant hosting it may exist only to
  host it, so removing the instance alone leaves an anchorless duplicate
  variant behind. The host's own naming incoherence is often the first clue.
- **Removing a main does not delete it.** `remove()` on a component with
  instances anywhere — including inside ghost mains — leaves it resolvable by
  id with `removed: false, parent: null`: a ghost, alive because those
  instances reference it, dead when they are. Say "retired", not "deleted",
  and check `removed`/`parent` rather than assuming.
- **Retire reversibly where the library is published**: move deprecated mains
  into a clearly-labelled "Deprecated" section (the reason written at its
  head, the section placed at the end of the row so it does not read as live
  material) instead of deleting. A deleted main cannot be re-anchored; a
  deprecated section is the reversible form of the same decision.

## The deleted-but-still-bound variable

The sibling of the detached instance, and worse: a deleted variable keeps
resolving by id for as long as anything references it, while being absent
from `getLocalVariablesAsync()` *and* from every `collection.variableIds`. It
is reachable from **no picker** — nobody can find it, retarget it or notice
it — and the naive question "is this id local?" files it under *remote*, the
bucket you skim past. `CENSUS="page"` reports `bindingTargets`, separating
**local / remote / deleted-still-bound / dangling** and following alias
chains — a deleted variable usually aliases another deleted one, and
recreating only the layer the nodes touch fixes nothing.

- **Recover or rebind — and the answer is not always recover.** Recover when
  the dead token encodes intent the live system no longer expresses
  (resurrecting it puts information back). Rebind when the deletion was
  deliberate housekeeping and the live system already says the same thing
  better — resurrecting re-imports the mess that was cleaned. The tell: if
  the live system has a token with the same value **and** a defensible role,
  the dead one has nothing to add. In a file mid-cleanup, *rewire onto the
  new system* is the better default.
- **Recovered values are not evidence — re-verify every one against the
  code.** Recovery restores a token's numbers, not their truth: whatever was
  wrong when it was deleted is wrong again, and now carries a description
  asserting it as fact. **Mark recovered tokens unverified in `$description`
  at the moment of recovery** and treat the mark as a work queue — "restored
  with the original values" is a claim about provenance dressed as a claim
  about correctness.
- **Read a set of wrong values together before fixing them one by one.** Two
  values off by the same constant are one systematic mistake, not two slips —
  and knowing which tells you whether to audit the rest of the set.
- **A dead collection resolves too, and can have a live namesake.** A
  collection absent from `getLocalVariableCollectionsAsync` can still be
  returned by `getVariableCollectionByIdAsync` with `remote: false` (deleted,
  not remote), and its variables keep resolving for every node and explicit
  mode pinned to it. So "a deleted collection has no variables, therefore
  nothing resolves through it" is **false** — and the picker may show one
  collection while components pin the dead namesake. Check membership with
  `collection.variableIds` *and* resolve the id: they answer different
  questions.
- **Make the destructive script prove its own precondition, then let it
  abort.** `use_figma` is atomic, so a `throw` applies nothing: enumerate the
  bindings, count the ones resolving through the thing about to be stripped,
  throw if non-zero. Strictly better than checking by hand, because the check
  and the write can never drift apart.
- **A guard that is too strict costs as much as one too permissive, and more
  quietly.** Write the sentence the guard means first, then check the code
  *is* that sentence ("would disabling clipping *reveal* something hidden
  now", not "does anything overflow") — a false abort sends you investigating
  the file instead of the script.
- Rebind **before** any large repointing pass, or the same nodes get
  repointed twice. Pick targets by **role**, not value alone — a value index
  offers several candidates that resolve identically, and only one is what
  the node meant.
- ⚠ **Some residues are not yours to fix.** A deleted-still-bound can arrive
  from a **published library**: remote mains can carry a binding to a
  variable later deleted in their source file, and every new instance brings
  it back. Resolve the instance's main and check `remote` before reporting a
  residue as failure — the fix belongs in the other file, and saying so is
  the result.
