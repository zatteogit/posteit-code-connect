# Proving a responsive axis: how many variants a family really needs

Read this before adding or deleting breakpoint variants. "One variant per
breakpoint" is a hypothesis, and on a real kit it is usually false: measured
across ~80 anchored families at four widths, roughly half did not change at
all, and only a handful needed four distinct bands. The common shapes are
`smallest | rest` and `smallest | middle | large`. Deleting a surplus axis is
cheap and safe *once the axis is proven inert* — proving it is the whole
difficulty.

## Measuring whether a family responds

- **Excluding a property from the comparison is valid in one regime and blind
  in another.** A signature that leaves out width/height is right for
  container-sized elements (cards, tables — their width is the page's) and
  blind where the box *is* the entire rendering (carousel dots, markers). The
  discriminator is the **measured width**, not the family's name: a fluid
  element has different widths at each band, an intrinsic one repeats. The
  rule misfires on a fluid element that coincidentally repeats — and it
  misfires by *keeping* a variant, which is the recoverable direction.
- **The root's properties are half the measure; the other half is internal
  reflow.** A composition changes shape completely without one root property
  moving (columns stack, the container stays identical). **Probe depth is a
  parameter of the result**: run the reflow probe at increasing depth until
  the answer stops moving, and report the depth used.
- **On a fluid element the reflow probe always fires**: descendants scale with
  the container by construction, so a probe that falls back to absolute child
  sizes reports change everywhere. Flag "fluid + no CSS property changes" as
  suspect instead of trusting either verdict.
- **A box that changes between two runs is not a property of the breakpoint.**
  JS-written percentage widths can coincide across bands in one run and
  differ in the next — the fluidity heuristic collapses and a phantom
  "responsive" verdict appears. Anything the JS sizes is measured per run,
  not per band.
- **Normalising a child's width against a fluid parent has three no-change
  regimes**: absolute width constant, fraction of parent constant, or
  parent−child inset constant. Two adjacent bands belong to the same group
  iff any of the three holds; only when all three move did the CSS actually
  change. Missing any one regime either declares reflow everywhere or
  proposes variants for an element with none.
- **An anchor can point at the right thing in only one state.** Classes that
  JS adds or removes with the viewport are not part of the component's
  identity and must not be in its anchor — with them in the selector, the
  family measures at only some widths and produces a false "surplus variant"
  verdict. A family measurable at only some widths is **un-judged**, not
  judged-narrow.

## Comparing the Figma axis against the code's

- **Compare cuts, not labels.** Under a mobile-first cascade a variant named
  `md` covers md *and* everything above it — a Figma axis `xs | sm | md` *is*
  a code axis `xs | sm | md-lg`. Normalise the Figma axis to the partition it
  implies before diffing, or correct families read as misaligned.
- **Check which stylesheet regime you are in.** Mobile-first files cascade;
  files written in closed bands (`min-width … and max-width …`) do not, and
  can produce **non-contiguous partitions** (`smallest+largest | middle`). A
  tool that can only express contiguous partitions misreports them.
- **A per-mode carrier is a second way to "respond".** A census that looks
  only for a variant axis accuses families that already answer through
  per-mode variables — including aliases on component properties, which do
  **not** appear in the node's `boundVariables` but in
  `instance.componentProperties[k].boundVariables.value`. The cost is
  asymmetric: a false "does not respond" orders variants built where the work
  is already done.
- **A per-mode variable is inert inside a family that partitions by variant
  on the same axis**: every variant renders at the container's mode, so the
  values must in fact be per-variant. When two carriers coexist, the losing
  one is not redundant — it is inert, and its values may silently be wrong.
- **Some "responsive" findings are artefacts of the box**: a JS-driven
  percentage width, or an aspect-ratio implemented as `padding-bottom: N%`,
  is the box travestied as a property. Neither is a breakpoint rule.

## Executing a collapse or a split

- **A guard that recomputes what you already counted is not redundancy.** An
  "expect N variants to keep" assertion is the only point where a counting
  error stops before it becomes a deletion (a surviving band crossed with a
  second axis changes the arithmetic).
- **Decide the mode pin deliberately.** A variant that now covers two bands
  may keep the pin to its own band for board legibility — instances resolve
  from their own ancestors, so they are untouched. But a set collapsed to
  *no* breakpoint axis must have its pins **cleared**: a leftover pin makes
  every main render that band everywhere.
- Migrate instances with `swapComponent` and verify zero orphans; a cloned
  variant containing a SLOT silently degrades to a FRAME
  ([api-traps.md](api-traps.md)) — run the property census after every clone.
