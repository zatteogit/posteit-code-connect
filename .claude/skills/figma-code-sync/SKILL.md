---
name: figma-code-sync
description: Keep an existing Figma design system aligned with code as both change — propagate tokens, spacing, icons, colours and breakpoints in either direction, then prove nothing broke. Use when Figma and code have drifted; auditing a Figma file against shipped code; deciding between variable modes, slots and variants; diagnosing silent or no-op Figma edits; checking component variants and props against code; checking contrast on token pairs; finding raw frames instead of component instances; defining component tiers or build order; tokenising template grids, margins or spacing; or building a DTCG pipeline that prevents divergence. Complements figma-generate-library for the initial build and design-system-code for code enforcement; this skill maintains alignment.
---

# Figma ⇄ code sync

`figma-generate-library` teaches how to **build** a design system in Figma from
a codebase. This skill is about the part after that: the code keeps changing,
and Figma has to follow without silently rotting.

**Requires the Figma MCP server** (`use_figma`, `get_metadata`,
`get_code_connect_map`, …). **Load `figma-use` too**: this skill assumes its
Plugin API mechanics and adds only what it does not cover.

## 0. The premise: code is the source of truth

Figma is a *representation* of the system, not a second original — code is what
ships. Consequences:

- When code and Figma disagree, **read the code and fix Figma**, unless the
  code is what's wrong — then fix the code first and let Figma follow.
- **Treat token changes like code changes**: versioned, reviewed, documented.
- Drift arrives through detaching, overriding and one-off fixes under time
  pressure. Governance documents do not stop it; ratchets and censuses do.

**The anchor rule.** Before condemning a Figma component as "invented", search
for its anchor in **every** code source: base CSS, app CSS, vendor CSS, all
markup (including includes), JS, **visible content strings** and semantic
equivalents — and in **dynamic states**: sticky/scrolled/open states exist only
after scroll or JS, so a static grep and a still-page screenshot cannot show
them. Simulate the interaction before the verdict.

- **The showcase is an anchor source too, and the one people forget.** Demo or
  gallery pages name components in prose — headings, HTML comments, `title`
  attributes. A component named there is anchored even without a dedicated CSS
  class (the class may be a modifier of a base one). Grep the showcase before
  writing "no anchor found".
- **Same anchor ≠ same coverage.** Two families can cite the identical class,
  line range and markup file and still model *different states* of it. The
  comparison that authorises a deletion is between the two components'
  **children**, not their descriptions — and if the survivor is missing
  something, the finding is a missing axis, not a deletion.
- The anchor says *whether* something exists in code, never *how many
  components* should represent it (§2).

API facts that bite here: slot content inside an **instance** is read-only via
the Plugin API (`remove()`/`setProperties()` on its children fail with «Node
not found»); `swapComponent` works but regenerates nested ids — never reuse
pre-swap references in the same call.

## 0b. Ground truth is the rendered DOM; the closure test is the real board

- **Measure the code side from the rendered DOM, not from reading the CSS.**
  Serve the pages (resolve server-side includes first), drive them with
  Playwright, and take `getComputedStyle` + `getBoundingClientRect` on the
  **production markup** — the includes real pages use, not a demo page. For
  sub-pixel truths, sample pixels of a `deviceScaleFactor: 4` element
  screenshot. Scroll-dependent states need a real scroll before capture.
- **"Identical to the code" is only claimable from a scale-1 screenshot of the
  actual board, compared with the source rendered at the same width.** Sandbox
  probes verify bindings, not what the user sees: mains render at the
  collection's default mode, and content wider than a fixed variant frame is
  silently clipped from exports. Open **every** variant of every set.
- **A page-height delta is the sum of every defect, so it names none.** The
  side-by-side tells you *where* to measure; it never delivers the verdict —
  in either direction (measured discrepancies beat seen ones).
- **Two shape invariants need no source render at all**: the same page at N
  breakpoints must contain (a) the same number of top-level content blocks and
  (b) **the same number of images at every breakpoint** — `<picture><source>`
  swaps *which* file loads, never *how many* elements exist.

The detailed measurement rules — transitions, `!important` and inline-style
races, gradients, dead rules, lazy loading, scroll pollution, ink-to-ink
comparison — are in **[source-truth.md](references/source-truth.md)**. Read it
before any measuring session on the code side.

## 0c. Censusing both sides

A full code ⇄ library census — inventory each side, join them, derive *add /
remove / fix* — is worth running once per system.

- **The description carrying the anchor (class + file:line) is the
  prerequisite of the census, not hygiene.** A component that names its anchor
  joins mechanically; one that names nothing lands in "no match found",
  indistinguishable from a component with no anchor. **The join is the
  metric**: rerun it after each batch of descriptions, count the rows moved.
- **Classify anchor strength: production / demo-only / dead.** Kits accumulate
  dead includes (included by nothing) and demo-only includes (rendered only by
  the showcase). The removal list derives from anchor strength, not guesses.
- **State the limits of the census inside the census** — e.g. ghost mains are
  invisible to per-page traversal, so a `ghost=no` column proves nothing.
- **`parent === null` alone does not identify a ghost — remote mains have no
  parent either.** The test is
  `n.parent === null && n.remote === false && n.removed === false`; without
  the conjunction, a healthy external library reads as a huge cleanup backlog.
  Whenever a census keys on a structural property, ask which **legitimate**
  population shares that structure.

The extractor and classifier traps that make censuses under-report silently
are in [source-truth.md §2](references/source-truth.md).

## 1. Never edit blind: measure → change → re-measure

Every change gets a number before and after, so "it looks fine" is never the
evidence.

0. **Lock the target, read the code source first** — product, code root,
   showcase root, Figma file, page, section, framework, token source, and
   which values are legal-but-unlisted (a multiplier scale has infinitely many
   valid steps). → [framework-map.md](references/framework-map.md)
1. **Census** what you are about to change, in Figma *and* in code. Counts,
   not impressions. Start from
   [assets/figma-census.js](assets/figma-census.js) — every guard in it failed
   against a real file first.
2. **Change** the smallest unit that propagates furthest (§2).
3. **Re-census** identically. The delta is the report.
4. **Prove nothing broke** with a geometry signature
   ([verification.md](references/verification.md)), not a glance.
5. **Then look**, with both sides rendered at scale 1 and diffed in blocks.
   Step 4 proves the boxes match; it is blind to a wrong asset, a wrong
   colour, an underline 2px low, and content pinned to the wrong end of a
   container that is the right size. A round of twenty such fixes can leave
   the geometry signature identical to the digit — which is the point, not a
   reason to skip the step. → [verification.md](references/verification.md),
   "The rendered-image gate"

Guards around the loop:

- **Predict the blast radius through the alias graph, not the direct
  bindings** — direct counts are a lower bound; a token's reach is the
  transitive closure of its inbound aliases, computed *inside* the prediction
  script (per node: field, effective mode, sizing mode, predicted
  `grows`/`shrinks`/`none`). **Between two defensible values, prefer the one
  whose errors are recoverable.**
- **Census whether the target is unambiguous.** Equal values with multiple
  semantic candidates are not automatable — record intent in `$description`
  instead of guessing. A surprising count is a hypothesis about the selector,
  not a workload.
- **Print the starting state — a report becomes an undo.** Keep the first
  census: it is the only "before" you get.
- **Read the three disagreement cases correctly.** Census unmoved but fix
  "worked" → the fix did not land (silent no-op, §6). Census moved but looks
  wrong → the census measured the wrong thing; believe the eye, find what the
  check is not reading. Census says *not* landed → check **visibility**
  first: Figma does not lay out what it does not render, so invisible nodes
  keep stale geometry forever (`absoluteRenderBounds === null` while
  `absoluteBoundingBox` still reports a box). Split propagation censuses by
  *effective* visibility (node + every ancestor), and before "fixing" an
  internally impossible geometry, ask whether the node renders at all.
- **Measure the effective value, not the declared one.** A stroke weight
  without a paint draws nothing; a binding may be the style's; a box can be
  reconciled ahead of its transform. Free cross-checks: the screenshot's own
  pixel dimensions (render pipeline, not geometry API — frames only: a
  SECTION renders from the canvas origin), and a section child's
  `x`/`y` being **relative** (`section.width − child.x − child.width < 0`
  means the child really is outside).
- **"Zero references" is a claim about the carriers you queried.** Inbound
  references live in three places — variables (aliases), styles, nodes; query
  all three and name them. Zero *node* bindings ≠ unused: the component tier
  holds tokens alive through aliases. The delete list is the **intersection**
  of the two zeros.
- **Reparenting invalidates every earlier page-scoped census** — re-run over
  the whole file after any move.
- **A specimen label is a cached copy of a name.** Never hand-edit the boards
  that document tokens — regenerate labels from the actual bindings (expect
  the first regeneration to reveal long-stale ones), and after a rename
  search for leaf, path *and* value.
- **Absurd census output is the census working** — a negative margin, a
  doubled coordinate, an exactly-2× count are signals, not glitches. **Never
  repair a check until it agrees with a claim you want to be true**: when
  measurement and claim disagree, the next step is a third, independent
  measurement, not a revision of the dissenting one.
- **Census the container, not only the component.** A wrapper can re-apply
  the same padding or add paint. Cheap tell: a container taller than its
  content is duplicating something.
- **Mutation-test every guard while writing the census** — break an input and
  watch the check fail. Cross-check one count with an independent structural
  method before a large write; resolve ids through the API (a hand-copied id
  is a hypothesis, not a datum).
- **When two families could model the same element, the cascade picks one —
  the names do not.** Resolve to effective values first; check the property
  that differs between the candidates. Corollaries: `swapComponent` preserves
  the sizing *mode* (set `HUG` explicitly after), and a dead component can be
  wrong on an *axis* — check which variant the code selects before debating
  what the variant measures.
- **Ask what every count is a count *of*.** Two variables can share a name
  across collections (key tallies by id, print the collection); an override
  that agrees with its source inflates consumer counts (abort unless
  instance ≠ main); N bindings of a variable are not N instances of a
  component. And treat any findings document as a hypothesis with a
  timestamp — re-census before acting on it.

How to interpret the numbers you collect (index by value, systematic vs
deliberate regularities, evidence of absence) →
[source-truth.md §3](references/source-truth.md).

## 2. Where to intervene — three rules, in order

**First: which carrier holds this property?**

| Property | Carrier | The bypass to look for |
|---|---|---|
| fill, stroke, effect colour | variable bound to the node (or paint) | a literal, or a paint **style** as second carrier |
| spacing, radius, size | variable bound to the node | a bare number |
| typography | **text style**, which binds variables | `fontSize`/`lineHeight` bound per node |
| the grid of a page | variable bound to the **layout grid** | numbers typed into the board |

Census the carrier before planning (`figma-census.js` reports `textCarrier`
alongside `bound / viaStyle / literal` for fills).

⚠ **The carrier question's second half: *which node*.** CSS distinguishes
margin (outside the border box) from padding (inside); Figma does not. A
margin modelled as padding of the frame that paints makes every value match
while the border renders too tall — move the binding to the parent so the
space lands outside the painted box. (Padding-as-margin is legitimate exactly
while the box does **not** paint.) Related:

- "The code doesn't have this" is a claim about the property you queried — ask
  "how much space is there and who carries it", not "how much padding".
- **A negative margin shifts *and* shortens.** Figma has negative gaps but no
  negative margins: reproducing one takes two mechanisms (negative
  `itemSpacing` for the shortening, moving the sibling for the centring); one
  alone keeps half the defect.
- Zeroing padding on a fixed-height frame with a `FILL` child *stretches the
  content*, it does not shrink the box — shrink the box too, and re-measure
  both. ⚠ `resize()` applies constraints to absolutely-positioned children:
  baseline their coordinates before, restore against the new box. When a
  container's declared size and its absolute children's positions disagree,
  the children are usually right.
- **The tell is a relationship, not a number**: measure the painted box
  against its container and compare the difference with the code — the only
  way a "values right, structure wrong" defect surfaces.
- **Before designing an emulation, look for the property that names the
  thing.** The box model is the standing example: emulating CSS `border-box`
  with padding-plus-stroke-width (or with an extra nesting level) is correct in
  the numbers and wrong as an idea, because `strokesIncludedInLayout` declares
  it. The place to look is not the documentation, it is the object's own field
  list — and the cost of not looking is a whole design defended with
  measurements. → [api-traps.md](references/api-traps.md)
- **Surfaces are a family: census them and style them one way.** Every panel a
  product paints — cards, pills, tiles, message boxes, banners, dialogs — is
  the same object wearing different names, and each should carry the identical
  set of carriers (border alignment + box-sizing flag, weight, colour, fill,
  radius, elevation *style*, padding). Two findings only this census produces:
  a family split across **two different tokens** for the same role (legitimate
  or not — decide per family against the code, never uniformise by decree), and
  **paint written literally** where a style exists. Guards: a census over
  *variant 0* of each set under-reports without failing (the set is the
  population, the variant is not — one real sweep found 24 defects where the
  sample said 4); and `fill + stroke` alone is not a surface predicate — it also
  catches dots, dividers and **controls**, whose boxes may follow a different
  convention. Correcting what the guard did not understand is worse than
  leaving it.

⚠ A per-node reading can be the carrier above showing through: a TEXT wearing
a style that binds `fontSize` reports that binding as its own. Compare ids
(same as the style's → inherited).

**The three rules** — act at the smallest place that governs the most:

1. **Source before instances.** Fix the component, not its instances. ⚠ Then
   verify **instance against main** (`instance.fills` vs
   `mainComponent.fills`), not main against code: overridden instances keep
   old values silently; `resetOverrides()` clears them. How much inherits is a
   measurement, not an assumption — see the `overriddenFields` trap
   ([api-traps.md](references/api-traps.md)). Predict the propagation, then
   check the prediction.
2. **Lowest tier that governs.** Fix the icon, not the twelve buttons holding
   it. If a set's N variants differ only in one child's state, the axis is at
   the wrong level: put it on the child, keep one parent.
3. **Mode before slot before variant:**

| The difference is | Use | Cost |
|---|---|---|
| a **value** — width, gap, colour, visibility | **mode** | set once on a frame; everything inside resolves |
| the **content placed inside** | **slot** | per-instance — **but it replaces any component property governing that content** |
| the **structure** — layout direction, node present in one form only | **variant** | swapped per instance; instance creation resets paint overrides |

Price the slot before recommending it: it *removes* the component property
that governed the content, so every Code Connect template reading that
property must be rewritten — sometimes a variant axis realised only for the
combinations the code uses is cheaper. Read
[slots.md](references/slots.md) first. (Slots are fully supported by the
Plugin API even where index docs omit them.)

### One family with orthogonal axes, not N parallel families

"A distinct component per context" is a statement about the **axes**, not the
component count. Ask, in order:

1. **What are the independent questions?** Each orthogonal question is an
   axis. Enumerating outcomes instead of factoring questions produces parallel
   families.
2. **Which differences are presence, not structure?** Booleans, usually
   per-mode — a whole "context" can disappear into one boolean.
3. **Which are measurements?** Per-mode FLOAT, never a variant.
4. **Which change with the breakpoint but are neither?** A STRING variable
   with one value per mode, bound to a component property with
   `setProperties({ Prop: figma.variables.createVariableAlias(v) })` — works
   on VARIANT properties and TEXT ones.
5. **Only what is left is a variant.**

A decoration orthogonal to every axis is a **boolean defaulting to off**. Then
ask on which variants that boolean would be a lie — if the code couples it to
a state (e.g. `:focus` sharing a declaration with `:hover`), the legal
combinations belong in the template comment. When you claim a state is
distinct, name the states you compared it with, exhaustively.

**The economics are the argument**: with N families every code-side fix is
paid N times; with one family a single `setValueForMode` fixes all variants
and breakpoints at once.

Traps that come with the shape:

- **A mode-driven component is invisible until you build the previews.** A set
  with no explicit mode renders at the collection default. Build one wrapper
  frame per breakpoint with `setExplicitVariableModeForCollection` and
  instantiate the variants inside; expect the previews to falsify some of your
  own findings.
- **Rebuilding into one family orphans the old mains** into ghosts
  (`parent: null`). Do not re-anchor a ghost to work on it: migrate instances
  first (`swapComponent` sticks even inside ghost mains) and let the ghost die
  of having no references; rebuild properly if it is genuinely needed.
- **An explicit mode on the main pins every instance of it, everywhere** — the
  frame's own mode loses. Keep mains unpinned; pin the preview wrappers. The
  tell is a resolved-value comparison (`minWidth`/`maxWidth` against the same
  token in the frame's mode), not a sizing one.
  - Do not census this by counting pins — a variant named for a mode, pinned
    to that mode, *is* correct. **The defect is a pin on an axis that is not
    the component's own variant axis.**
  - Census the mirror defect: a variant whose *name* declares a mode but
    carries no pin renders at the collection default. Parse the mode from the
    variant name, compare with the effective mode (walking ancestors), treat
    any disagreement as a defect by definition. An inconsistency between
    siblings in one set is a stronger signal than any absolute value — diff a
    set against itself before diffing it against the code.
  - **Ask whether the pin does anything at all**: it only governs variables
    that vary across that collection's modes. Enumerate the subtree's
    bindings, follow aliases, count the ones that vary — zero means removing
    the pin is provably zero-render.
  - Two classes only *resolving* the pin finds: a pin to a **mode that no
    longer exists**, and a pin to a **collection that is not local** — which
    may be a deleted collection still resolving by id, possibly with a live
    namesake (§9). Make the formatter print `COLLECTION NOT LOCAL` /
    `MODE DOES NOT EXIST` instead of raw ids.

### The library surface is a separate contract

Publish status (Public/Internal) is not the component tier. Before
reorganising: inventory code and showcase, then Figma; one folder shape per
public family (`/` controls the Assets panel); prefix internals with `.`; run
rename, reparent, reflow, rebinding and slot changes as **separate**
write-and-verify passes; derive states from the CSS contract, never invent a
hover or breakpoint the code does not own.

**Assets owned by another library are consumed, never re-created** — they must
arrive as instances of remote mains (`remote === true`), never pasted or
redrawn. Make the script enforce it: abort if the picked component is not
remote. When the library genuinely lacks what the code renders, use a
placeholder that announces itself and report the gap to the library's owner —
a plausible substitute buries the gap forever.

Run [assets/figma-library-census.js](assets/figma-library-census.js) before
and after. → [library-surface.md](references/library-surface.md)

## 3. Components have tiers too

Components consume each other; the tier is defined by **what a component may
consume**, not how atomic it feels:

```
0 Elements → 1 Atoms → 2 Composites → 3 Patterns → 4 Templates
```

> A component may instance components of its own tier or below, never above.
> Within a tier the dependency graph must be acyclic.

Components and tokens are two independent ladders meeting at one point: a
component consumes component-tier or semantic tokens, never primitives.
Measure both. Figma has no tier field — **mark it with pages** (`1 Atoms`,
`2 Composites`, …). The census builds the dependency graph and reports upward
nesting, cycles, orphans and fan-in; **read fan-in first** — if nothing has
high fan-in, the ladder exists only on paper.

Merge the graph **across every page** first, and count only
component→component edges (components placed directly on template pages yield
no edges — counting them reports the whole library as orphaned). Run
`CENSUS="graph"` per page, merge with
[assets/merge-component-graph.mjs](assets/merge-component-graph.mjs).
→ [component-tiers.md](references/component-tiers.md)

## 4. Building pages and templates

**Everything with a component must be an instance of it.** A page of raw
frames is inert: no future fix reaches it. The cause is building top-down —
build bottom-up (§3) and start every assembly with a component inventory.
Structural frames are fine; **a raw frame that renders something (fill,
stroke, shadow, text) is the finding.**

**The template's own layout is a token layer.** Page margin, gutters, column
count, content max-width, section rhythm — all semantic tokens driven by the
breakpoint modes. Figma layout grids are bindable (`count`, `gutterSize`,
`offset`, `sectionSize`). Close with an acceptance gate: run the classifier
before declaring a board done, and treat a non-empty raw-leaf list as a
failing test. → [template-composition.md](references/template-composition.md)

### Auto-layout is the default; absolute positioning is the exception you justify

A `layoutMode: "NONE"` frame holds coordinates true for one content length,
and nothing maintains them afterwards. Convert rather than tolerate. An
absolutely-positioned child is fine — **inside** an auto-layout parent
(`layoutPositioning: 'ABSOLUTE'` for floating buttons, background plates,
decorative bands). Where two siblings need different insets, that is a missing
wrapper, not a reason to give up.

> **In auto-layout, order and paint order are the same thing — in CSS they are
> not.** `push`/`pull`/`order`/`row-reverse` swap where a column appears
> without touching stacking; translating the visual order silently changes the
> z-order, and the symptom shows only where columns overlap. Take the
> overlapping column out of the flow (`ABSOLUTE`, index 0) instead of
> reordering. Whenever markup carries ordering utilities, record DOM order and
> visual order as two separate facts.

### Tidy the board in the same breath as the write

Any write that changes a size changes the layout around it, and a canvas is
not auto-layout: neighbours do not move out of the way.

**Acceptance gate, section level**: zero overlapping sibling pairs, nothing
outside the section bounds — four lines of arithmetic over `x/y/width/height`,
run after the write, not at the end of the session.

**Run the same gate one level up, on the page** (the half that gets
forgotten): the page starts at `(0,0)`; every section on one row at `y=0` with
a fixed gutter, in the declared order; nothing loose at the top level (every
child a SECTION); no overlapping sections. "No overlaps" is not "in order" —
check alignment and origin too.

**The most useful single measurement is a section's inner margin per side**,
because it doubles as the overflow detector: an overflow *is* a negative
margin. `[minY, width−maxX, height−maxY, minX]` over the children. All equal →
uniform; any negative → a child is outside; different → a convention to
normalise. Normalise **before** reflowing the row — normalising changes
widths.

→ **[board-hygiene.md](references/board-hygiene.md)** for the full gate,
margin choice, background uniformity (two greys one step apart included), and
labelling lanes of material on its way out.

## 5. Tokens — the short version

Full detail in [token-architecture.md](references/token-architecture.md):

- **Three tiers**: primitive → semantic → component. Component tokens
  reference semantic ones, never primitives; semantic tokens reference
  primitives **directly — no alias chains**.
- **A tier is only real if nothing skips it.** Count direct node→primitive
  bindings. Make primitives private (`.`/`_` prefix), scope everything, never
  `ALL_SCOPES`.
- **When a resolved value is wrong, ask whether the error is in the step or in
  the choice of step.** On a shared scale the primitive is almost always
  innocent — the usual defect is an alias selecting the wrong rung. Guard:
  assert the value of both primitives (leaving and entering) before the write.
- **Name for what it does, not what it is.** Ordinal names (`radius/sm`,
  `space/2`) are primitives — do not promote them for reading like design
  words.
- **Write the tier in the name only where the collection does not already
  state it**; keep the prefix where the collection name states an *axis*
  instead. The result can legitimately look inconsistent across collections.
- **A semantic token named after one component is a role failure.** Check
  first whether the component token already exists pointing at it — often the
  chain is canonical and the fix is a rename or a collapsed hop (per-family
  work, not bulk migration).
- **When rehousing variables, check the alias direction**: aliases run from
  more modes to fewer. Watch what you land on — following a chain mechanically
  can reintroduce the tier skip the move existed to remove.
- **Primitives are absolute; the theme lives in the semantic tier.**
- **Theme ≠ mode**, and they are orthogonal. Figma mode limits are
  plan-dependent — split orthogonal axes into separate collections.
- **`$description` is part of the token.**
- **Typography and motion need the semantic tier too.** A text style has no
  mode axis of its own **but is not mode-blind**: modes reach it through the
  variables it binds, resolved in the consuming node's context. A text style
  is a composite token, not a frozen snapshot.

## 6. API traps that cost real time

Traps split into two kinds: calls that **throw** (cheap — `use_figma` is
atomic, nothing applied, retry safely) and calls that **return success and
lie** (expensive — the verification in the next call **is** the result).

**Read [api-traps.md](references/api-traps.md) before writing any mutating
`use_figma` script**, and return to it whenever a write "worked" but the
result looks wrong. It covers, among ~50 documented traps:

- silent no-ops: instance `min`/`maxWidth`, `resize()` in nested instances,
  repointing at the wrong carrier, `FILL` that reports but does not apply;
- state you cannot trust: reading back in the same call as a write,
  write-after-write invalidating sibling ids (batch across subtrees, not
  within one), `absoluteBoundingBox` leading its transform;
- traversal lies: `findAll` not descending into SLOT content, `findOne`
  descending into nested instances, `skipInvisibleInstanceChildren`;
- slots: creation, cloning (a cloned variant's SLOT silently becomes a
  FRAME), per-variant property duplication, non-enforcing constraints,
  inherited-content override exclusivity, ghost-main evaporation;
- text: shared `styledTextSegments`, `textRangeFills` beating `fills`,
  trailing-space truncation, `letterSpacing` binding arrays;
- the checked procedure for turning a main component back into a frame.

## 7. Breakpoints: two numbers, not one

A responsive mode carries two values that are easy to conflate:

- **the framework threshold** — the media query the mode represents. The
  contract with the code; give it **empty scopes** so it never reaches a width
  picker.
- **the canvas width** — what the board is drawn at, chosen for prototyping.
  Free to change; means nothing to the code.

They coincide at some breakpoints by accident, which is why the confusion
survives. Name them distinctly. Find the breakpoint that matters by reading
the code, not by inferring it from boards; verify at the boundary
(threshold−1 and threshold). **A breakpoint name is not a width and differs
per framework** — never name a board after a device.
→ [framework-map.md](references/framework-map.md)

> **A component that "renders badly" is often complete and merely unpinned** —
> check which modes resolve on it before changing any value inside it; the
> cheapest check, and it inverts the diagnosis. And a `light`/`dark` axis does
> not say whose background it is: the theme belongs to **the element that
> paints**, and where nothing paints there is no theme.

### A measurement at one width is not a breakpoint rule

The cheapest way to invent a variant the code does not have: a taller
rendering at one width may be text wrapping, not a mode.

> **Before turning any measurement into a per-mode value, measure a second
> width inside the same breakpoint.** Two widths sharing a mode that disagree
> mean the cause is content. Find the real threshold by arithmetic (available
> vs required space) and record it in the description — it will not be a
> framework number.

- **At its smallest breakpoint a grid framework is usually fluid**, so a
  per-mode number there is wrong by construction: two widths inside the mode
  disagree with each other. Model it as `FILL` and say so; per-mode numbers
  start at the first breakpoint that declares a width.
- **A modelling decision for one token does not transfer to another** just
  because both are fluid at the smallest breakpoint — check that the
  monotonicity across modes still matches the code's (a band-ceiling rule on
  the page container can make an element inside a shrinking panel *wider* on
  the phone than on the tablet).
- **While an alias is wrong, improving its base makes the derived value
  worse.** After correcting a base, re-resolve everything downstream and check
  the *direction* of each change.
- **Check what the fraction is a fraction *of*.** A correct column ratio on
  the wrong container is off by hundreds of px. Measure the rendered width
  against the grid you believe it belongs to; a disagreement means a wrong
  parent, not a wrong number.
- **Mixed-style inline text that wraps has no perfect encoding**: two sibling
  TEXT nodes reproduce the break point but indent the second line;
  `layoutWrap` aligns but breaks between the nodes; a single TEXT with a bold
  range is exact but costs a property and drifts on edits. Pick one, measure
  the cost, write the residue down.

### How many responsive variants a family needs

"One variant per breakpoint" is a hypothesis, and usually false: on a real
kit, half the anchored families did not change at all across four widths, and
few needed more than two bands. Deleting a surplus axis — or adding a missing
one — is cheap *once the axis is proven*, and proving it is the difficulty:
the root's properties are half the measure (internal reflow is the other
half, and probe depth is a parameter of the result); a per-mode variable is a
second way to "respond" that a variant-only census misses; and Figma axes
compare to the code's by **cuts, not labels** (under a mobile-first cascade,
`md` covers md *and* everything above). Read
**[responsive-axes.md](references/responsive-axes.md)** before adding or
deleting breakpoint variants — it covers the measurement regimes, the
artefacts, and the guards for executing a collapse.

## 8. Reflow: what to fix and what to leave

After a spacing or sizing change, fixed-height containers overflow.

- **It cascades in levels** — inner containers grow first. One refit pass is
  never enough; loop until stable.
- **Not every overflow is a bug.** A deliberately clipped instance
  (`clipsContent` showing a slice) looks identical to an overflow; "fixing" it
  reveals content hidden on purpose. Suspect any container needing to be
  several times taller, and look before resizing.

## 9. Component parity: the drift you are blind to

*"Does the Figma Button have the same variants and props as the code
Button?"* — a whole category of divergence where both sides look fine alone.
Four censuses, run together: property parity, **override rate** (a field
overridden on most instances is a missing variant), detached instances, and
the instance:raw-frame ratio per board. Code Connect makes the join exact;
check for mappings first (`get_code_connect_map` per node) and expect none —
then the report must say its findings are name-matched.
→ [component-parity.md](references/component-parity.md)

**A fifth census nobody runs: does the name describe what wears it.** A
token/style pair can have perfectly correct values and inverted names (a
style named `active` dressing every item except the active one). The query is
the retirement query pointed the other way: for each style/token, list who
wears it and read the list against the name. Prefer the code's own word,
prefer a **role** to a **state** (a role cannot be inverted by context), and
write the anchor in the description at the same time.

### Retiring a component, and the deleted-but-still-bound family

Two count traps and one lifecycle fact govern every retirement: **an instance
count is a measure of the component you queried** (a child's instances are not
the parent's, and only `ComponentNode.instances` sees ghosts); **"orphaned
once X dies" is not a delete list** (a library component is *meant* to have
zero instances — the criterion stays the anchor in the code); and **removing a
main does not delete it** — with instances anywhere it becomes a ghost
(`removed: false, parent: null`). Prefer a labelled "Deprecated" section over
deletion where the library is published: it is the reversible form of the same
decision.

The sibling defect one tier down is the **deleted-but-still-bound variable**:
it keeps resolving by id while absent from every picker, and a dead
*collection* resolves too — possibly next to a live namesake. `CENSUS="page"`
reports `bindingTargets` (local / remote / deleted-still-bound / dangling).
Read **[retirement.md](references/retirement.md)** before retiring anything or
acting on "unused" tokens — it covers recover-vs-rebind, why recovered values
must be re-verified, self-proving destructive scripts, and the residues that
belong to another file.

## 10. Accessibility, on both sides

Contrast is typically verified in code and never in Figma — backwards, since
Figma is where the pair is chosen.

- Declare background/foreground pairs **once**, feed the same list to both
  checkers, **diff the two lists in CI**.
- Check every mode — light passes and dark fails is the usual shape.
- An unresolved pair is a finding, not a skip; an alpha surface is not
  statically verifiable — report it rather than producing a confident number.
- The alpha-surface trap (tinted bg + solid text) defeats checkers on both
  sides; the fix is a real container pair.

Behaviour (focus, keyboard, names/roles, reduced motion) needs a browser
pass. → [accessibility.md](references/accessibility.md)

## 11. From detecting drift to preventing it

A token pipeline *prevents* divergence: one generated DTCG file, applied into
Figma, a CI step that regenerates and diffs. Before building it, enumerate
what the round-trip loses (Figma floats carry no unit, DTCG has no modes,
composites are styles) and decide per line: record it or refuse it. **Refuse
rather than approximate.** → [dtcg-pipeline.md](references/dtcg-pipeline.md)

`CENSUS="dtcg"` is the audit read and
[assets/dtcg-verify.mjs](assets/dtcg-verify.mjs) is the gate — **run the
verify first**; it indexes by value as well as name, the only way to see a
shared value under different words or an ordinal meaning different things per
side.

## 12. Keeping the code side from regressing

The code side is its own skill (**`design-system-code`**: tiers in code, the
ratchet/perimeter model, guards). From this side:

- **No zero-tolerance perimeter around a large legacy pattern** — ratchet it,
  or the guard gets disabled.
- **A guard asserting a literal will break** on renames; check whether the
  literal *is* the invariant before fixing the assertion.
- **Count detached instances** — the main drift vector, and nothing about
  them looks wrong.
- **After introducing an intermediate carrier, re-verify the tier contract.**
  A new carrier inherits its own level, not the level of what it replaced —
  styles bound to primitives reintroduce the tier skip the styles removed.
- **A coverage claim is only true for the carrier you looked at** — every
  census output should name the carriers covered (`figma-census.js` reports
  `carriersCovered`/`carriersNotCovered`).
- **Count deleted-but-still-bound variables**
  (`variableHealth.deletedStillBound`, §9).
- **Check the props the templates read against the props the components
  declare.** Neither `figma connect parse` nor `tsc` compares them: a
  template reading a property deleted months ago type-checks and returns
  `undefined`. The check is mechanical — dump `componentPropertyDefinitions`
  per cited node id, diff against what each template reads. Blind spot: it
  verifies a property exists, never that every enum **value** is mapped. ⚠ It
  also compares code against a snapshot that ages: regenerate the dump **in
  the same commit** as any Figma property change, and make the check print
  the dump's date.
- **The Figma name describes; the Code Connect `id` references.** Rename the
  component, keep the id — other templates resolve it by that string, and
  `findConnectedInstance` returns a truthy ErrorHandle on failure, so the
  breakage renders as odd output, not an error.
- A census over node-ids must be keyed by **fileKey** too — an id that does
  not resolve may simply belong to another file (the icon library). And a
  cited gate is not an executed gate: run it.

## 13. Reference docs

| Doc | When |
|---|---|
| [assets/figma-census.js](assets/figma-census.js) | **Start here for token, page, graph, board or DTCG audits.** Five modes (`file`/`page`/`graph`/`board`/`dtcg`). Paste into `use_figma`, set `CENSUS` and `PAGE_ID`, run |
| [assets/figma-library-census.js](assets/figma-library-census.js) | Library-surface gate (separate to stay under the `use_figma` input limit). Set `PAGE_ID`, optional `ROOT_NODE_ID`, run |
| [assets/merge-component-graph.mjs](assets/merge-component-graph.mjs) | After `CENSUS="graph"` on **every** page. Unions the graphs; orphans, ghosts, cycles and upward nesting mean nothing per page |
| [assets/dtcg-verify.mjs](assets/dtcg-verify.mjs) | The pipeline's CI gate. Diffs a DTCG export against the code's token file; separates the four divergence classes |
| **[api-traps.md](references/api-traps.md)** | **Read before any mutating `use_figma` script.** The succeeds-and-lies and fails-loudly tables, batching rules, component→frame conversion |
| **[source-truth.md](references/source-truth.md)** | **Read before measuring the code side.** DOM measurement rules, census under-reporting traps, how to interpret collected numbers |
| [responsive-axes.md](references/responsive-axes.md) | **Read before adding or deleting breakpoint variants.** Proving an axis: measurement regimes, artefacts, cuts-vs-labels, collapse guards |
| [retirement.md](references/retirement.md) | **Read before retiring components or acting on "unused" tokens.** Consumer counts, ghosts, deleted-still-bound variables and collections, recover-vs-rebind |
| [component-tiers.md](references/component-tiers.md) | The component ladder, consume-only-downward, tier marking, bottom-up build order, the dependency-graph census |
| [template-composition.md](references/template-composition.md) | The layout token tier, bindable layout grids, the assembly procedure, the acceptance gate |
| **[board-hygiene.md](references/board-hygiene.md)** | **Run before declaring any round done.** The tidy gate at section *and* page level, margin-as-overflow-detector, normalise-then-reflow, uniform backgrounds |
| [framework-map.md](references/framework-map.md) | Token locations per framework, the breakpoint cross-reference, per-framework friction with Figma |
| [token-architecture.md](references/token-architecture.md) | Tiers, naming, theming, typography/motion semantics, styles vs variables, plan limits, DTCG conformance |
| [verification.md](references/verification.md) | Geometry-signature probes, before/after via stash, overflow/clipping detection, proving a zero-shift refactor, the rendered-image gate (cached and rescaled renders, sliding-offset alignment) |
| [census-recipes.md](references/census-recipes.md) | Ready-made read-only `use_figma` scripts: off-grid spacing, tier skips, detached instances, token inventory |
| [component-parity.md](references/component-parity.md) | Variant/prop parity, the override census, detached-instance and instance:frame ratios |
| [library-surface.md](references/library-surface.md) | Target lock; Public vs Internal; Assets-panel naming; documentation lanes; safe mutation order |
| [slots.md](references/slots.md) | **Read before offering a slot as an option.** What a slot costs, mode vs slot vs variant, `SlotSettings`, the slot ⇄ `children` parity mapping |
| [benchmarks.md](references/benchmarks.md) | Measured numbers from real files, to situate a census result instead of guessing |
| [api-coverage.md](references/api-coverage.md) | Plugin API vs what `figma-use` surfaces: `figma.mixed`, styles as second carrier, version checkpoints, Dev Mode, publish status |
| [accessibility.md](references/accessibility.md) | Contrast on token pairs per mode, the alpha-surface trap, target size, limits of static checking |
| [dtcg-pipeline.md](references/dtcg-pipeline.md) | Generate / apply / verify, the lossy mappings to decide up front, composites, build-vs-buy |

**Related skills**: `design-system-code` for the code side of the same
contract; `figma-generate-library` for building the Figma system; `figma-use`
for Plugin API mechanics; `figma-code-connect` for the mapping that makes
parity exact.
