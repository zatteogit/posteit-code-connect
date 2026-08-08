---
name: figma-code-sync
description: Keep an existing Figma design system aligned with code as both change — propagate tokens, spacing, icons, colours and breakpoints in either direction, then prove nothing broke. Use when Figma and code have drifted; auditing a Figma file against shipped code; deciding between variable modes, slots and variants; diagnosing silent or no-op Figma edits; checking component variants and props against code; checking contrast on token pairs; finding raw frames instead of component instances; defining component tiers or build order; tokenising template grids, margins or spacing; or building a DTCG pipeline that prevents divergence. Complements figma-generate-library for the initial build and design-system-code for code enforcement; this skill maintains alignment.
---

# Figma ⇄ code sync

`figma-generate-library` teaches how to **build** a design system in Figma from a
codebase. This skill is about the part after that: the code keeps changing, and
Figma has to follow without silently rotting.

**Requires the Figma MCP server**, which is what provides `use_figma`,
`get_metadata`, `get_code_connect_map` and the rest. That server also ships its
own guidance — `figma-use` for the Plugin API mechanics, `figma-generate-library`
for building a system, `figma-code-connect` for the mapping — served as MCP
resources, so any MCP-capable agent can load them. **Load `figma-use` too**: this
skill assumes its mechanics and adds only what it does not cover.

## 0. The premise: code is the source of truth

Figma is a *representation* of the system, not a second original. Not because
design matters less — because code is what ships. Two consequences that decide
almost every judgement call below:

- When code and Figma disagree, **read the code and fix Figma**, unless the code
  is what's wrong — in which case fix the code first and let Figma follow.
- **Treat token changes like code changes**: versioned, reviewed, documented.

Drift does not arrive through malice. It arrives through detaching, overriding
and one-off fixes made under time pressure. Governance documents do not stop it;
ratchets and censuses do — make the right way the path of least resistance.

> **The design system's own showcase is an anchor source, and the one people forget.**
> A kit that ships demo/gallery pages *names its components in prose* — section
> headings, HTML comments, `title` attributes, sample copy. That naming is the system
> declaring what it considers a component, and it matches the design file's vocabulary
> far better than class names do. On one census four families sat on the "delete"
> candidate list until the showcase was read: they were titled there in full
> («Cards Comparison», «Cards Appuntamento consulente»). **A component named in the
> showcase is anchored even when it has no dedicated CSS class** — the class may simply
> be a modifier of a base one. Grep the showcase *before* writing "no anchor found";
> it costs one search and it is the cheapest evidence in the whole method.
>
> **Regola dell'ancora (censimento inverso, 30/07)**: prima di condannare un
> componente Figma come «inventato», cercare l'ancora nel kit anche nelle
> **stringhe di contenuto visibile** (testi, label) e negli **equivalenti
> semantici**, non solo nei nomi di classe — e in TUTTE le fonti: core.css,
> CSS app, vendor, include, pagine, JS. Ha salvato `main-header-DTO` (è la
> fedbar gialla sotto nome-progetto), `box-message/head-my-poste` (testo
> verbatim in myposte/index.shtml) e `.atoms/carousel-b` (dot-bar slick).
> **Fatto API (31/07)**: il contenuto di uno SLOT dentro un'ISTANZA è
> read-only via Plugin API — `remove()` e `setProperties()` sui figli
> falliscono con «Node not found» (id main-side non risolvibile). Lo swap
> dell'istanza funziona; le personalizzazioni dello slot si fanno a mano
> nell'editor. Inoltre `swapComponent` rigenera gli id annidati: mai
> riusare riferimenti pre-swap nella stessa call.
>
> **Addendum (31/07, costato una giornata): la «spazzatura» può essere un
> elemento reale del kit modellato male.** Una variante con «Lorem Ipsum
> dolet + bottone href» sembrava inventata ed era `header-content-extra`
> (titolo + CTA che entra dopo 500px di scroll) costruita da qualcuno senza
> ancora. Prima di demolire, cercare l'ancora anche negli **stati dinamici**:
> gli stati sticky/scrolled/aperti esistono solo dopo scroll o JS — il grep
> statico e lo screenshot a pagina ferma non li mostrano. Simulare lo scroll
> (Playwright) prima del verdetto.

> **The limit that decides deletions: the same anchor does not mean the same
> coverage.** Two families can cite the identical class, the identical `core.css`
> line range and the identical markup file, and still model *different states of
> that class*. On one file two atoms looked like exact duplicates of a live
> building block by every anchor field; the structural diff saved them — they
> carried the validation tick of a completed wizard step (`.icon-success`) that
> the live family has no axis for. **The anchor says which piece of the kit a
> component models, never how much of it.** So the comparison that authorises a
> deletion is between the two components' *children*, not between their
> descriptions — and when the survivor turns out to be missing something, the
> finding is not a deletion at all but a missing axis on the family you were
> about to promote.

## 0b. Ground truth is the rendered DOM, and the closure test is the real board

Two rules born from a session in which the user caught, three times, differences
the process had declared closed (31/07):

- **Measure the kit from the rendered DOM, not from reading CSS.** Serve the demo
  pages (resolve SSI includes first — `tools/ssi_inline.py` + `http.server`),
  drive them with Playwright, and take `getComputedStyle` +
  `getBoundingClientRect` on the **production markup** — the includes actually
  referenced by real pages, not a ui-elements demo. One wrong page cost a wrong
  colour twice: the Menu circle was declared white from a demo, while
  `navbar-content-default.html` says `icon-round-yellow` = `#FFF47E`. For
  sub-pixel truths (ring segment angles, badge geometry) sample the pixels of a
  `deviceScaleFactor: 4` element screenshot. Scroll-dependent states need a real
  scroll simulation before capture.
- **«Identico al kit» is only claimable from a scale-1 screenshot of the actual
  canvas board, at the same width as a kit render.** Render the kit at the
  board's width (e.g. viewport 1200 for a 1200 board) and compare crops. Sandbox
  probes with explicit modes verify bindings, **not** what the user sees: main
  components render at the collection's default mode, and content wider than the
  fixed variant frame is silently clipped out of the export (elements "missing"
  that are really out of bounds). Open **every variant** of every set — the one
  never opened is where the garbage lives.
- **A height delta is not that screenshot, and it does not substitute for it.**
  The cheap-looking stand-in for the gate above is comparing one number: the
  source page's total height against the Figma frame's. Do not. A page-level
  delta is the **sum** of every defect on the page, so it names none of them: a
  `+1974` sat equally well with "three carousels stacked", "half the text is
  component placeholder", and "the wrong search block was used" — and all three
  were true. **A measurement compatible with too many causes is an alibi, not
  evidence.** The side-by-side separates them in two commands, and its job is to
  tell you *where to measure*, never to deliver the verdict.
- **Two shape invariants cost one call and need no source render at all.** Before
  any comparison, check that the same page rendered at N breakpoints contains (a)
  the same number of top-level content blocks as the source, and (b) **the same
  number of images at every breakpoint**. The second is the sharper one wherever
  the source uses `<picture><source media>`: swapping a `source` changes *which*
  file loads, never *how many* elements exist, so the source count is constant by
  construction. Four frames of one page holding `30 / 36 / 28 / 28` images are not
  four renderings of one page. Both invariants were violated for days on a file
  whose per-page height deltas were being tracked to the pixel.

Four more, each of which produced a wrong conclusion before it produced a rule.

> **A reading that equals the starting value is not a measurement of "no change"
> until you have excluded that it is frame zero of a transition.** Focusing a field
> and reading `border-color` immediately gave `#909194` — the resting colour — and the
> honest interpretation was "focus does not change the border", which would have driven
> a five-variant change in the wrong direction. The property carries a CSS
> `transition`, and the intermediate values are all *plausible* colours
> (`rgb(111,128,157)`, `rgb(33,88,178)` are points along `#909194 → #0047BB`), so
> nothing in the output announces that you sampled mid-flight. Wait out the declared
> duration, and prefer the reading that does not depend on time at all (below).
>
> **Ask the engine which rules match, instead of deducing the cascade.** CDP's
> `CSS.getMatchedStylesForNode` returns the matched rules in cascade order, with the
> pseudo-class ones, for the element you point at. It answers "why is this value what
> it is" in one call, is immune to transitions and specificity arithmetic, and it is
> how the previous trap gets closed rather than merely avoided. Attach with
> `context.newCDPSession(page)`, resolve the node with `DOM.querySelector` — and note
> that an id starting with a digit (`#001b`) is **not a valid selector**: the failure
> comes back as a DOM error that reads like a CDP fault. Use `[id="001b"]`.
>
> **An empty rule is not the absence of a rule — it is the absence of a
> *specialisation*.** A search field's own `:focus` rule was empty, and the field still
> went blue on focus: the colour arrived from the generic `.form-group … :focus` rule
> further up. Reading the specific selector and finding nothing in it is the shape of
> evidence that most often gets mistaken for "the kit does not do this".
>
> **Measure every element alone, and let a failing probe fail loudly.** A comparison
> between two siblings cannot isolate a property in a kit that has sibling rules
> (`.btn + .btn-xs…`), and a probe wrapped in `.catch(() => {})` reported "0 cases",
> which reads like *the page has no buttons* and actually meant *the server is down*.
> Both defects produce a small, clean, plausible number.

> **A measured discrepancy beats a seen one, even when it was the eye that asked for
> the comparison.** Told to "just look, the errors are obvious", a side-by-side of two
> downscaled PNGs produced five differences of which **three did not exist** — an image
> that was exact to the pixel, and two height gaps that were different *content*, not
> different geometry. The two that were real were worth the whole exercise. So the
> visual pass is how you choose **where to measure**; it is not how you deliver the
> verdict. Corollary for the other direction: a difference you cannot see may still be
> real, and colour is the classic — text that read blue in a downscaled export sampled
> as `#1a1c1e` at full size.

> **A `catch` around a page that does not exist produces a zero that reads like a finding.**
> A probe run over eight hand-typed page names silently measured six: two of the names were
> wrong (`…-b02-base` for `…-b02-elenco-np`), the SSI step threw, the catch swallowed it, and
> both came back as "0 links rendered" — which is exactly what a real absence looks like. The
> sweep that replaced it **discovers the pages from the filesystem** and **counts and prints
> the failures** (0 of 54). Same family as the `.catch(() => {})` row above, and it bit again
> anyway: the rule is not "wrap probes carefully", it is **never let the corpus be a list you
> typed**.

> **A third writer: inline styles from JS — and the stylesheet can still win them back
> with `!important`.** The hero progress bar looked like a CSS problem and is not one:
> `createHeroProg()` rewrites `background` and `border` **inline** on every dot at every
> tick of the autoplay, so the stylesheet's `background-color: #5d5e61` is a colour the
> kit never renders. Then `.slick-dots li button:hover` in the *vendor* theme declares
> `background: #4270e4 !important`, which beats the inline style back. So the rendered
> truth is a three-way race — stylesheet, JS inline, `!important` — and reading any one
> layer gives a confident wrong answer. Only `getComputedStyle` after the script has run
> settles it, and hover needs a **real** `page.hover()` plus a positive control.
>
> **`backgroundColor` is `transparent` whenever the paint is a gradient.** The same
> probe that found the dots "grey and empty" was reading `backgroundColor` only; the
> progress fill is a `linear-gradient` and lives in `backgroundImage`. A census of
> colours that reads one property drops every gradient in the kit and reports the
> absence as a fact. Read both, always.
>
> **A class in the CSS is not an element in the DOM.** `.prog-dots` has rules, a
> `border-radius`, a `max-width` and even a `display: none` in a media query — and
> **nothing in the kit ever creates it**: `document.querySelector('.prog-dots')` is null
> at every width. A Code Connect template had been emitting a `<span class="prog-dots">`
> for months on the strength of the stylesheet. Before modelling an element you found in
> the CSS, ask the DOM whether it exists.
>
> **Ink-to-ink beats box-to-box when the two sides draw different artwork.** Comparing a
> glyph's *box* to a Figma icon's *box* compares two paddings, not two drawings. Segment
> the element screenshot into runs of non-background columns (`deviceScaleFactor: 4`,
> then group columns that contain ink) and you get the real extents and the real gaps:
> here the kit's pause glyph is 15,5 wide with two 6,5 bars and 2,5 of gap, and the
> distance to the first dot is 23,25 / 27,25 / 23,25 / 29,25 across the four widths. The
> same pass measured the dots' pitch and their vertical offset against the glyph's axis.
> It is thirty lines of Python and it answers questions no property census can.

> **Some of the kit's CSS never reaches the page: do not model dead rules.** A kit
> carried an elaborate strike-through — a `::after` rotated −30° on `.previous-offer s`
> — and the pages use `<del>`, which that selector never matches. What renders is the
> UA's plain `line-through`, and by the same token the rule's `font-size` never applies
> either (16px, not the declared 20). Reading the CSS would have reproduced a diagonal
> nobody sees. The same class of error hides behind commented-out markup, `hidden-*`
> utilities and includes no page includes (§0c). **What renders is what exists** — and
> `getComputedStyle` on the real element is what tells them apart in one call.

## 0c. Censusing both sides: anchor strength, and the rules that under-report in silence

A full kit ⇄ library census — inventory each side, join them, derive *add / remove
/ fix* — is worth running once per system. It produced one finding that changed the
whole plan (**the kit was covered; what was missing was documentation**) and four
method lessons that generalise.

**The description carrying the anchor is the prerequisite of the census, not
hygiene.** A component whose `description` names its class and `core.css:line` joins
mechanically; one that names nothing cannot be joined by any script and lands in
"no match found" — indistinguishable from a component that really has no anchor.
On one file 113 families out of 201 cited no kit class and 68 had no description at
all, and more than half the "unmatched" rows had simply nothing to read.
**The join is the metric**: rerun it after each batch of descriptions and count the
rows that moved. Writing an anchor is not documentation work — it is what makes the
system measurable.

> **A description generator is also a census — if you make it compare values instead
> of printing them.** Writing a description per token is a bulk chore with an obvious
> shape: read the value, format a sentence, write it back. Change one line so it
> *compares* the value against the role the name claims, and the same pass that
> documents 956 tokens becomes the pass that finds the ones whose name and value
> disagree. The cost is one conditional; the alternative is running two sweeps over
> the same set and only ever running the boring one.
>
> And keep the count honest: a per-token description pass reports "N documented",
> which is not the same as "N correct", and the backlog row that tracks it should say
> which of the two it means.

**Fourth axis: the strength of the anchor.** "The class exists in the CSS" is not
the question. The question is *which markup renders it, and does any page include
that markup*. Kits accumulate **dead includes** (present, included by nothing) and
**demo-only includes** (rendered solely by the showcase). Classify every anchor as
production / demo-only / dead before you call anything unanchored — on one file a
whole family had been built from includes **no page includes**. The payoff is that
the removal list stops being a guess: derived from anchor strength, *no family out
of 199* turned out to be anchored exclusively to dead material, and the only real
question left was what to do with the demo-only ones.

> **When a component is in the wrong place, the clue is not its name — it is the name
> of the place.** Two thirds of a family sat on a page and inside a frame titled after
> a *different*, since-retired family, while the third sibling lived where the family
> belongs. Every name-keyed census had passed them: the component names were correct,
> and no check asked whether siblings live together. A container outlives what it was
> named for, and its stale name is the only thing that records the move. Cheap census
> that finds them: **group components by name prefix and report the ones whose family
> spans more than one page or parent frame.**

> **A census rule that filters candidates by an assumption about their *shape*
> under-reports in silence.** It happened twice in one session, in opposite
> directions. (1) A breakpoint field was read by taking the **first token** of the
> name, so `md-lg` was filed as `md` — fixed by a membership test, not a prefix
> test. (2) A class extractor required **at least one hyphen**, so `.breadcrumb`,
> `.progress`, `.lever`, `.toggles`, `.switch`, `.media`, `.table` and `.kind`
> vanished, and six families were reported as "citing no kit class" when all six
> were correct. Both failures reported a clean, plausible, smaller number — no
> error, no warning. The reliable signal was structural (the leading `.` or the
> `class="…"` attribute), never the word's shape.
>
> The countermeasure is cheap: before trusting a census count, **run the extractor
> against a handful of rows whose answer you already know**. Any rule that drops
> candidates should also report *what it dropped*.

**A regex over a free-text note must be cross-checked against the structured data
in the same row.** A classifier looked for "no markup uses it" in an agent's note
and flagged `.atom/tag` as a dead class. The note was about two *tones*
(`tag-recommended`, `tag-evidence`) having no markup — while the same row cited
three production pages. Prose is evidence about one thing said loosely; the
structured columns say what the row actually found. Where they disagree, the
columns win, and the rule needs the conjunction: dead **only if** there is also no
production markup.

**State the limits of the census inside the census.** Ghost mains (`parent: null`)
are **not reachable per page** — `findAllWithCriteria` does not see them — so a
`ghost=no` column is not proof of anything, and saying so in the method section is
what stops the next reader from treating it as one.

> ⚠ **And `parent === null` alone does not identify a ghost: a *remote* main has no
> parent either.** Every component that arrives from a published library — every icon,
> every illustration, every shared block — sits outside the document tree of the
> consuming file, so it reports exactly the signature you are searching for. A census
> that used `parent === null` as the test returned **56 ghosts**; the real count was
> **8**, and the other 48 were the external icon library doing its job. The correct
> test is the conjunction:
>
> ```js
> const isGhost = n.parent === null && n.remote === false && n.removed === false
> ```
>
> The failure mode is the expensive direction — it manufactures a large cleanup
> backlog out of a healthy dependency — and it is one `&&`. Whenever a census keys on
> a *structural* property (no parent, no consumers, no bindings), ask which
> **legitimate** population shares that structure before reporting the count.

## 1. Never edit blind: measure → change → re-measure

The one practice that makes the rest work. Every change gets a number before and
after, so "it looks fine" is never the evidence.

0. **Lock the target, then read the code source first** — record the product,
   code root, showcase root, Figma file, page and section before any write.
   Identify the framework, version, token source and which values are
   legal-but-unlisted. A multiplier-based scale (Tailwind, MUI) has infinitely
   many valid steps, so a value missing from the token list is not automatically
   debt.
   → [framework-map.md](references/framework-map.md)
1. **Census** what you are about to change, in Figma *and* in code. Counts, not
   impressions. Do not write the script from scratch —
   [assets/figma-census.js](assets/figma-census.js) is the whole read-only suite
   in one file, and every guard in it is there because it failed against a real
   file first.
2. **Change** the smallest unit that propagates furthest (§2).

> **Predict the blast radius before a mass token write — and predict it through the
> alias graph, not the direct bindings.** A census of nodes bound *directly* to the
> tokens you are about to change is a **lower bound**, not a prediction: on one file it
> said 9 nodes would move and 12 did, the extra three reaching the token through a
> component-tier alias. A token's reach is the transitive closure of its inbound
> aliases, and that closure belongs *inside* the prediction script, not in your memory
> of the file. Emit, per node, the field, the effective mode, the sizing mode and the
> predicted effect (`grows` / `shrinks` / `none`) — a `maxWidth` that rises clamps
> nothing, a `minWidth` that rises pushes, and only the sizing mode tells you which.
>
> **Then, where two defensible values exist, prefer the one whose errors are
> recoverable.** Rebasing that grid upward meant every clamp loosened, so the
> three unpredicted nodes merely grew to the correct width; the same
> under-prediction with a downward rebase would have been three silent
> shrinkages. Choosing the safe direction is worth more than trusting the
> forecast, because the forecast is the thing that just failed.
3. **Re-census** identically. The delta is the report.
4. **Prove nothing broke** with a geometry signature
   ([verification.md](references/verification.md)), not a glance at a screenshot.

**Census whether the target is unambiguous, before planning a mass change.**
Measure both how much there is and whether the intended nodes can be identified.
Equal values with multiple semantic candidates are not automatable: record the
intent in `$description` rather than guessing. Treat a surprising count as a
hypothesis about the selector, not as a workload.

Write the census script first; you will run it at least twice.

> **Print the starting state, and a report becomes an undo.** The census before the
> write costs nothing extra to *emit* — you already read those values to decide what
> to change. Emitting them is what lets you reverse a write that went to the wrong
> node. It paid on a file where a slot lookup matched the wrong slot and overwrote two
> accordion labels with breadcrumb text: the originals were in the previous report,
> printed out of habit, and the restore took one call. A report that carries only the
> outcome tells you *that* something changed; one that carries the input tells you how
> to put it back.

> **If a fix "worked" but the census does not move, the fix did not land.**
> Believe the census. This is how silent no-ops get caught (§6).

And its mirror image, which is the one that survives longer because it feels like
success:

> **If the census says it landed but it looks wrong, the census measured the
> wrong thing.** Believe the eye, then go find what the check is not reading.

> **And the third case: the census says it did *not* land, and the reason is that the
> nodes are invisible.** Figma does not lay out what it does not render, so an invisible
> node's declared `width`/`height` keeps its pre-change value indefinitely — a component
> fix propagates to every visible consumer and to none of the hidden ones, and a
> height census reports that as a partial failure. On one file a padding fix moved
> 32 of 80 instances; the 48 "stuck" had an identical profile to the 32 (same sizing
> mode, same binding, same resolved padding, same parent) and the arithmetic was
> impossible — children 24 tall, padding 0, height 28. Re-applying the sizing mode
> changed nothing, which is the tell that it is not a stale-layout bug: **there is
> nothing to lay out.** The field that separated them was
> `absoluteRenderBounds === null` while `absoluteBoundingBox` still reported a box.
> Split any propagation census by *effective* visibility — the node **and every
> ancestor** — before calling a fix incomplete, and confirm with a reversible probe:
> reveal one, read the height (it corrects the instant it becomes visible), hide it
> again. The same signature also explains geometry that is internally *impossible* rather
> than merely stale — a container reporting `AUTO` sizing, zero padding, one 172-tall child
> and a height of 100: three values that cannot all be true, and are, because the frame is
> hidden and nothing has laid it out since. **Before "fixing" an incoherent geometry, ask
> whether that node renders at all**; diagnosing it as an overflow is wrong even if the
> fix happens to land. This is the twin of `skipInvisibleInstanceChildren` (§6a): there the flag
> hides nodes from you, here it hands them to you with a stale number inside.

Both failures on one file came from this direction, not from silent no-ops. A
guard read stroke **weights** without asking whether a stroke paint existed —
weight 1 with no paint draws nothing, so it reported two borders that were not
there. And `absoluteBoundingBox` reported `x: 0, aligned: true` on a node whose
`relativeTransform` still carried `[[1,0,24],[0,1,0]]`: the box was already
reconciled, the transform was not. Hence:

> **Measure the effective value, not the declared one.** A weight without a paint,
> a binding inherited from a style, a box reconciled ahead of its transform — in
> each case the field you read exists and is honest, and still is not what renders.

> **"Zero references" is a claim about the carriers you queried.** Inbound references
> live in *three* places — other variables (aliases), styles, and nodes — and a token
> can have none of the first two and hundreds of the third. On one file a collection
> reported zero inbound aliases and zero style bindings, and a node census then found
> 129 bindings on one of its variables and 117 on another. Query all three before the
> word "unused" appears in a sentence, and name the carriers you covered.

> **And the mirror, which is the one that ends in a delete: zero *node* bindings does
> not mean unused — the component tier holds tokens alive.** Eleven semantic tokens
> scanned to zero across every live page; six of them were aliased by component tokens
> (`component/tag/padding-x`, `component/list/item/gap/media`, `component/tile/radius`)
> and were load-bearing. Only five were really dead. A node census answers "does anything
> *touch* this directly", never "is this used" — the whole point of a tier is that its
> consumers reach it through the tier above. Run the alias graph and the node scan in the
> same breath, and let the delete list be the **intersection** of the two zeros.

> **Reparenting invalidates every earlier page-scoped census.** A three-page scan
> reported zero leftovers just before a delete; the full thirteen-page scan found 24 —
> on a page that had received a moved section earlier *in the same session*. After any
> reparenting, re-run the census over the whole file: the "before" you are trusting
> describes a layout that no longer exists.

> **A rename is not finished until the boards that document the token agree — and they
> print the name in a different form than you searched for.** After renaming
> `radius/sm` → `radius/default`, a sweep for the string `radius/sm` came back clean and
> the specimen board still read `sm — 8 px`: the labels print the **leaf**, not the path.
> Deleting tokens is worse — the specimen rows survive as orphans bound to nothing, and
> a card sized `FILL` keeps the height of its tallest sibling, so removing four of five
> rows leaves a correct-but-empty 406px box. Search for the leaf, the path *and* the
> value; then look at the board. Documentation that silently disagrees with the tokens
> is worse than none, because it is the thing people read instead of the picker.

**Do not repair those labels by hand — derive them from the binding.** For every
specimen group, read the variable actually bound to the swatch and write *its*
name into the label; do the same for any "→ target" line by resolving the alias.
The correction then re-runs after any future rename and re-aligns the board by
itself, which a hand-edit never does.

It also finds the lies you were not looking for. On one file that pass corrected
**21 labels, of which only 4 came from the rename in progress**: eight swatches
labelled `color/gray/10` while bound to `color/black/10`, three
`color/card/*-surface` renamed to `display/surface/*` sessions earlier, and one
token that had moved to another collection entirely. Every one had been read as
truth by anyone consulting the board in the meantime.

> **A specimen label is a cached copy of a name.** Treat it like any other cache:
> never hand-edit it, regenerate it from the source — and expect the first
> regeneration to reveal that it had been stale for a long time.

**The cheapest independent method is the screenshot's own dimensions.** The PNG
returned by `get_screenshot` comes back through the render pipeline, not the
geometry API, so its width and height are a second opinion for free: 776 against
an API-reported 800 is the whole finding. Use it whenever a geometry "verifies"
but something looks off.

⚠ **But only on a FRAME.** Asked for a **SECTION**, `get_screenshot` renders from the
canvas origin: a 1120px-wide section came back as 7868px. On frames the PNG has matched
the API to the pixel every time. So the free second opinion is frame-only — for a
section, verify the geometry structurally instead.

⚠ **A section child's `x`/`y` are RELATIVE to the section, on read *and* on write** —
`absoluteBoundingBox` is the only absolute reading. So `section.width - child.x -
child.width` is the correct margin, and if it comes out **negative the child really is
outside its section**: the section renders as an empty coloured rectangle with the
content sitting somewhere off to the side.

**The instructive part is what I did with that number.** The census returned margins of
`3560, -3400` across eight sections. Instead of believing it, I decided the coordinates
must be absolute, "corrected" the formula by subtracting `section.x`, got a clean
`80,80,80,80` on all four sides of all nine sections — and reported the layout as
verified. It was broken, visibly, and a bird's-eye screenshot showed eight empty grey
boxes. Two rules come out of it, and the second is the one that actually bites:

- **A negative margin, a doubled coordinate, a count that is exactly 2× — these are
  signals, not glitches.** Absurd output is the census working.
- **Never repair a check until it agrees with a claim you want to be true.** I was
  validating a subagent's "verified 80px on every side", and I edited my own instrument
  until it confirmed that. If a measurement and a claim disagree, the next step is a
  *third*, independent measurement — here, one screenshot of the whole page — not a
  revision of the measurement that dissented.

**And census the container, not only the component.** A component can match the
code in every field and still render wrong, because the wrapper holding it repaints
it. One atom verified padding-by-padding sat inside a slot that carried *the same*
padding again, plus a background and a stray top border — the caption was inset,
overflowing and underlined by a line the CSS never had. The cheapest tell is
arithmetic: **a container whose height exceeds its content's is duplicating
something** (116 against 80, in that case, and it was sitting in the dump unread).
A wrapper that paints is the finding — the same rule §4 applies to template pages,
one level down.

Mutation-test every guard: change an input so the check must fail and watch it
fail. Do this **while writing the census**, not after it disagrees with you — both
bad guards above would have died on first contact. Cross-check at least one count
with an independent method before a large write, and prefer a *structural* count to
a proximity one: grepping for `<a>` within six lines of a class reported 13 links
that were not in that list at all, against a true count of zero. Resolve ids
through the API, label counts with the returned names and assert expected names in
the same script that uses them. A hand-copied node, style, collection, mode or
variable id is a hypothesis, not a datum. Keep the first census; it is the only
"before" you get.

**When two component families could model the same element, the cascade picks one — the
names do not.** Migrating instances off a dead component, the obvious target was the
button family: the node was called *CTA*, it looked like a button, and the button family
had just been verified against the code. It was the wrong family. The element carried
four classes, and the last one (`.btn.btn-link`) **zeroed the padding and the radius**
that the previous one (`.btn-xs.btn-default`) had just set, plus pinned an explicit
height — and that padding/radius pair is precisely what distinguished the two candidate
families in the design file. **Resolve the cascade to the effective value before
choosing a target**, and let the property that differs between the candidates be the one
you check first; a name, an appearance and even the file's own taxonomy can all point at
the wrong one together.

Two corollaries from the same migration:
- **`swapComponent` preserves the sizing *mode*, so a fixed height survives the swap.**
  Instances pinned to the old component's height stayed at it until
  `layoutSizingVertical = 'HUG'` was set explicitly — the swap alone left every one of
  them the wrong height, silently and plausibly.
- **A dead component can be wrong on an *axis*, not just on a value.** Those instances
  sat at `size=md` where the code says `.btn-xs`; the height token everyone was arguing
  about could never have been right, because the variant underneath it was the wrong
  one. Check which variant the code selects before debating what the variant measures.

**A CSS-only census cannot condemn a widget as "invented".** Custom-looking
parts (a progress fill, a value bubble, a chip) may be drawn by extra markup
plus JS sizing rather than by the component's own CSS class — on one file the
verdict "the kit doesn't render this" was wrong three times in one day, each
time overturned by reading the include markup and the JS (`querySelector` on
the widget's wrapper is the cheapest tell). Read markup and JS before the
verdict, not after.

> **A diagnosis whose arithmetic checks out can still have the wrong locus — and then
> the correction is smaller than the defect.** A token read 719 where the code gives
> 743, and `719 = 743 − 24` named the mechanism exactly: a gutter pair subtracted
> twice. What did not follow was "so fix that token". **Indexing by value instead of
> by name** — asking *who else carries 719* — found 47 further bindings on a
> neighbouring page, all pointing at a 24-variable grid family built on a base that
> was one tier low at two of its four modes. One root cause, not two slips. The tell
> that you are at the wrong level is a defect that looks isolated in a system where
> nothing is: run the value index before writing the fix, not after.

> **And its counterweight, which cost the same session a wrong verdict: the value index
> tells you *where* a number lives, never *why*.** That grid family turned out to hold
> two variables per column differing by a constant 24 — which reads exactly like a
> systematic off-by-one-tier error, and was in fact **the design**: the pair is one
> column measured *with* and *without* its gutter, and it exists because **Figma has no
> negative margins**, so the CSS idiom (`.row{margin:0 -12}` + `.col{padding:0 12}`)
> can only be expressed by carrying both measurements. Half the "defect" was the
> mechanism working. **A constant difference between two token families is as much the
> signature of a deliberate workaround as of a systematic mistake, and the two are
> distinguished only by asking what the system was emulating.** Before calling a
> regularity drift, look for the platform constraint that would produce it on purpose.
>
> **A tabulated grid family can only carry one base, and the composable measure is the
> one *with* the gutter.** Because a nested row spans its parent column's *border box*
> (the negative margins give the padding back), column widths **multiply**: a col-6
> inside a col-10 is `(6/12)×(10/12)×base`. So the with-gutter number chains and the
> without-gutter number is terminal — and a table indexed by column count covers the
> first level of nesting and nothing below it. Two consequences worth stating in the
> `$description` rather than leaving to be rediscovered: deeper nestings must be
> *computed*, not looked up; and before binding any of these tokens you must check
> **which container the column is a fraction of** — the ratio being right is no evidence
> that the base is (§7).
>
> The reason it was mistakable is the finding that outranks it: **all 24 descriptions
> came from a template that said "gutters included" on *both* families** — asserting the
> same thing of two tokens whose entire difference is that. The rationale that made the
> system legible was written nowhere, so the first defect to fix was not a value but the
> documentation. A generated `$description` is a specimen label by another name (§1):
> when a template flattens the distinction the tokens exist to carry, it does not merely
> fail to help — it actively argues for the wrong fix.

> **And the cheapest decisive evidence is a number that is *absent* from the rendered
> DOM.** Measuring 13 widths × 2 production pages, the correct value appeared exactly
> once (at the top of a fluid breakpoint band) and the suspect value appeared **never**.
> A value that shows up once can be a coincidence; a value the code never renders at
> any width is a verdict. Ask "where does this number occur" as well as "what should
> this number be".

> **Two variables can carry the same name in two different collections, and the picker
> shows both.** On one file `button/default/height-md` existed in `Responsive` *and* in
> `Component`, both resolving to the same wrong number — one bound by the component's
> own variants, the other by per-instance overrides that merely repeated it. This is
> the `neutral/95` collision and the two-`Theme` collision one level over, and it has
> a specific consequence for censuses: **counting bindings by variable *name* merges
> two populations that need different fixes.** Key every tally by id, print the
> collection alongside the name, and treat a duplicated name as a finding in itself.

> **Before calling something "N live bindings", check whether the main already binds
> the same field.** Those 12 "bindings" were instance-level overrides restating a value
> the source component supplied anyway — removing them was provably zero-render
> (guard: abort unless `instance.height === main.height`), and the token went from
> "live on 12 nodes" to retirable in one write. An override that agrees with its source
> is invisible in every render and inflates every consumer count.

> **When a description justifies a decision with a number, ask what the number is
> *of*.** A component's own description read "still in use — 64 bindings of
> `component/header/menu-icon/bg` counted on three pages", and it had kept the
> component alive for weeks. Those were 64 bindings of a *variable*, not 64
> instances of the *component*: measured, the component had zero live instances.
> Two populations, two instruments, one sentence equating them. This is the same
> shape as counting bindings by variable name across two collections (above) and
> as attributing a child's instance count to its parent — and it is more dangerous
> in prose, because a description is read as a conclusion, not as a measurement
> anyone still has to reproduce.

**Treat a findings document as a hypothesis with a timestamp.** Re-census any entry
before acting on it. On one file two of the top-priority items had already been
fixed in an earlier session and the document had not been updated, and a third
described the defect inaccurately in a way that would have led to changing the
wrong thing — the reported "blue ✓" was a correctly-coloured glyph on a wrongly
coloured surface.

## 2. Where to intervene — three rules, in order

**First, though: which carrier holds this property?** The three rules below pick
the smallest *place*; this picks the right *kind of thing*, and getting it wrong
means doing tidy work at the wrong level. A frame's colour belongs on a variable
bound to the node. Typography belongs on a **text style**, which itself binds
variables — so a per-node `fontSize` binding is not "more direct", it is a bypass
of the carrier that should govern it. Thirteen styles can govern what thousands of
per-node bindings govern, and reordering the bindings leaves the system exactly as
brittle as it was.

| Property | Carrier | The bypass to look for |
|---|---|---|
| fill, stroke, effect colour | variable bound to the node (or to the paint) | a literal, or a paint **style** used as a second carrier |
| spacing, radius, size | variable bound to the node | a bare number |
| typography | **text style**, which binds variables | `fontSize`/`lineHeight`/`letterSpacing` bound per node |
| the grid of a page | variable bound to the **layout grid** | numbers typed into the board |

Identify the carrier, then apply the three rules *inside* it. And **census the
carrier before planning anything**: the fills census has always reported
`bound / viaStyle / literal`, and until recently the same question was never asked
of text — which is precisely why misplaced typography work stays invisible.
`figma-census.js` reports `textCarrier` for this.

⚠ **The carrier question has a second half nobody asks: *which node*.** A value
audit compares numbers and passes; it never asks whether the number is attached to
the right node in the tree, and CSS has one distinction Figma has no word for —
**margin is outside the border box, padding is inside it.** Model a margin as
padding of the frame that carries the border and every number still matches the
code while the border runs taller than it should. On one component that was 16px
of extra rule at two breakpoints, invisible to a token census and to every
per-property diff, because nothing was wrong with any single value. The fix is one
level up: move the binding to the *parent* of the box that paints, so the space
lands outside it.

> **And the mirror image, which is how you delete something real: "the code doesn't have
> this" is a claim about the property you queried.** A findings doc recorded, correctly,
> that the element rendered `padding: 0` at every breakpoint, and concluded the design
> file's 16px was invented. The rule said `padding: 0` on one line and
> `margin-bottom: 16px` **two lines below** — the space was real, only the carrier was
> wrong. Ask "how much space is there, and who carries it", never "how much padding does
> it have".
>
> **And a negative margin is never only position: it shifts *and* it shortens.** A
> `margin-top: -2px` on the first child of a block both lifts the text — often to centre
> it optically against a sibling marker — and takes 2px off the block's height. The
> second effect is invisible until the content exceeds the box's minimum size, i.e.
> rarely, i.e. exactly when nobody is looking for it: on one component every single-line
> case measured correct and only the wrapped ones were 2px too tall. Figma has negative
> *gaps* but no negative margins, so reproducing it takes **two mechanisms, not one** —
> a negative `itemSpacing` for the shortening and moving the marker for the centring.
> Reproduce with one and you silently keep half the defect. And note the corollary: if the box does **not** paint, modelling a margin as
> the container's padding is *legitimate* — Figma has no margins, so that is the
> standard workaround. It becomes a defect exactly when the box carries a fill, stroke
> or shadow, because then the margin gets painted.
>
> **Fixing it takes two operations, and doing only the first makes the render worse.**
> Zeroing the padding on a fixed-height frame whose child is `FILL` does not shrink the
> box — it *stretches the content* into the freed space. On one component the box stayed
> 470 and the content grew 454 → 470, so the painted gradient was unchanged and the
> content was now 16px taller than the code's. The box has to shrink too. Re-measure the
> box **and** its content after the write, not just the property you set.
>
> ⚠ **`resize()` applies constraints to absolutely-positioned children.** Shrinking that
> frame by 16 moved two centre-constrained children by 8 — silently decentring them.
> Baseline their coordinates before the resize and restore them against the *new* box.
> The same geometry is also a free oracle: those children sat at a y that centred them
> in a **454** box while the frame declared 470, so the absolute children already knew
> the true box height. **When a container's declared size and its absolute children's
> positions disagree, the children are usually right** — they were placed against what
> someone actually saw.

> **The tell is a relationship, not a number**: measure the painted box against its
> container and check the difference against the code (here: bordered box 16px
> shorter than the column at md and lg, equal at xs and sm). Ratios and offsets
> between two nodes catch what a list of values cannot, and they are the only way
> a "value right, structure wrong" defect ever surfaces.

⚠ **A per-node reading can be the carrier above showing through.** A TEXT node
reports the *effective* binding, so a node wearing a style that binds `fontSize`
reports a `fontSize` binding of its own. Counting those as per-node work gave
**1038 findings and zero real ones** on a public design system. Compare the ids:
same id as the style's → inherited; a different id, or a field the style does not
bind → a real override. (§6)

Getting the *level* right is worth more than any amount of scripting. All three
rules below say the same thing: act at the smallest place that governs the most.

**Source before instances.** Fix the component, not its instances.

> ⚠ **And then verify the instance against its main, not the main against the code.** Fixing
> a disabled palette on an atom propagated to *nothing*: 12 of the parent's 16 nested
> instances carried an override on exactly those fields (stroke, fill) and silently kept the
> old values. The fix was verified — on the atom — and the atom was right. The check that
> catches this compares **two nodes** (`instance.fills` vs `mainComponent.fills`) instead of
> reading one, and it costs the same call. `resetOverrides()` took the mismatches from 12 to 0. Instances
inherit whatever they have not overridden, so the template pages often correct
themselves for free. Measure them *after* the components are clean, or you will
do the work twice.

⚠ But **how much inherits is a measurement, not an assumption**, and the naive way
to measure it is wrong: `overriddenFields` records a repointed binding as
the runtime field `boundVariables`, not as the specific property whose binding
moved. Property names such as `paddingLeft`, `itemSpacing` and `fillStyleId`
*can* appear for value overrides — they are members of `NodeChangeProperty` —
but that does not make them the marker for a binding repoint. Worse,
`boundVariables` is absent from the declared union, so an exhaustive typed
switch can compile while silently discarding every binding override. A
per-property test therefore reports real overrides as inherited and you skip
them forever (§6). Two symptoms to trust: the fix propagates *less* than
predicted, and the traced "sources" turn out to bind nothing. On one file the
first honest pass found a substantial override share where the naive classifier
had reported none; a deeper pass found overrides were actually the majority.
Predict the propagation, then check the prediction: on that file "fixing the
atoms empties the pattern page" was falsified twice before it was right.

**Lowest tier that governs.** Fix the icon, not the twelve buttons containing
it. The special case worth naming: if a component set has N variants differing
only in which child is in a different state, the variant axis is at the wrong
level — put the variant on the child (`State=Default|Active`) and keep **one**
parent holding instances. N near-identical shells drift; one does not. The full
ladder is §3.

**Mode before slot before variant.** Three mechanisms, three kinds of difference.
Picking the wrong one is the usual cause of variant explosion.

| The difference is | Use | Cost |
|---|---|---|
| a **value** — width, gap, cap, colour, visibility | **mode** | set one on a frame; everything inside resolves |
| the **content placed inside** — arbitrary children | **slot** | per-instance, no new component — **but it replaces any component property governing that content, it does not join it** (§6b) |
| the **structure** — different layout direction, a node present in one form and not the other | **variant** | swapped instance by instance; creating an instance resets paint overrides |

Read them in that order. Before adding a variant axis, ask whether the variants
differ only in *what is inside them* — that is a slot, and modelling it as a
variant produces a component set that multiplies and still cannot express the
case nobody anticipated. Reach for a variant only when neither of the other two
can express it.

**But price the slot before recommending it, because it is not additive.** Its cost
is not "one more property": a slot on some content *removes* the component property
that governed that content, so the common case leaves the properties panel and
every Code Connect template reading that property has to be rewritten. Against that
bill, a variant axis realised only for the combinations the code actually uses can
be the right answer even though the difference is "what is inside" — that is the
call one real component landed on. Read
[slots.md → Price the slot before you choose it](references/slots.md) *before*
putting the option to anyone, not after they have chosen it.

**Slots are fully supported by the Plugin API**, and `figma-use` documents them
in `component-patterns.md` — but its SKILL.md index does not list them, so an
agent that trusts the index concludes they do not exist. See
[slots.md](references/slots.md) for the decision hierarchy, the constraints that
do not enforce themselves, and the slot ⇄ `children` parity mapping.

### One family with orthogonal axes, not N parallel families

The rule above says which *mechanism* expresses a difference. This one says how
to shape the component before you get there, and it is the one I got wrong on a
real file — twice, in the same direction.

**"A distinct component per context" is a statement about the axes, not about
the component count.** Given a directive to model headers "distinct per area"
(public / private / flows / landing), I built one component per area and kept
them aligned by hand. The right shape was **one set** with an `area` axis
(`public | my | vol`) × `logged-user` × a scroll state, plus a boolean for the
top bar — and the fourth "area", landing, then needed **no component at all**:
it is `area=public` with `show-top-bar=false`. Four families collapsed to five
variants of one.

Ask, in this order:

1. **What are the independent questions?** Here: *what page is this* (area),
   *who is looking* (logged), *what is the scroll state*. Three orthogonal
   questions → three axes. Enumerating outcomes instead of factoring questions is
   what produces parallel families.
2. **Which differences are presence, not structure?** Those are booleans, and
   most of them are per-mode. A whole "area" disappeared into `show-top-bar`.
3. **Which are measurements?** Per-mode FLOAT — heights, logo width, container
   width. Never a variant.
4. **Which change with the breakpoint but are neither?** A **STRING variable
   with one value per mode, bound to a component property** with
   `setProperties({ Prop: figma.variables.createVariableAlias(v) })`. Works on
   VARIANT properties (a mode picking a variant) *and* on TEXT ones — on one file
   it swapped a CTA label that the code implements as two buttons, one `hidden-xs`
   and one `visible-xs`. The property stays in the panel; the breakpoint supplies
   the value.
5. **Only what is left is a variant.** Structural difference, different children,
   different layout.

> **A decoration that is orthogonal to every axis is a boolean — and the cheapest
> boolean is the one that is off by default.** A focus ring crosses size, type, state
> and icon position: as an axis it multiplies the whole matrix to say one thing, and
> as a per-family "one variant that shows it" it forces a choice about *which* variant
> deserves it. Neither is necessary. A BOOLEAN property defaulting to `false` puts the
> ring on **every** variant that can legitimately show it, costs nothing to anyone who
> does not turn it on, and is read by one line of the Code Connect template. The
> general form: **let the mechanism follow the semantics, not the appearance.** The
> ring *looks* like a state, so `State` is the tempting home; it *behaves* as an
> independent question, so it is a boolean.
>
> **Then ask on which variants that boolean would be a lie.** This is the half that
> gets skipped, and a user's one-line challenge — *"shouldn't the rings come off the
> non-hover variants, then?"* — is what surfaced it here. In the kit, `:focus` and
> `:hover` **share a declaration** on this family, so a focused button renders the
> hover colours *plus* the ring: the faithful combination is `State=hover` +
> `Focus Ring`, and a ring sitting on `State=enabled` depicts a rendering the code
> never produces. The composition rule is not derivable from the property list, so it
> belongs in the template comment, next to where the property is read.
>
> ⚠ And the trap inside the trap: I first reported that three families had a *third*
> rendering under focus, distinct from both enabled and hover. False — I had compared
> focus against `enabled` and never against `hover`. **When you claim a state is
> distinct, name the states you compared it with**, and make sure the list is
> exhaustive; the omission is invisible in the write-up, and here it turned a
> correction that removed work into a question I put to the user on a premise of my
> own making.

**The economics are the argument.** With N families every fix from the code side
is paid N times — the same lesson as an `<a>`-vs-`<button>` duplicate family that
had to be dissolved on the same file. With one family, a single
`setValueForMode` fixed a missing element across five variants and four
breakpoints at once.

**Two traps that come with the shape:**

- **A mode-driven component is invisible until you build the previews.** A set
  with no explicit mode renders at the collection default — which may be the
  *smallest* breakpoint — so every rule you wrote for the others is unverifiable
  on canvas. Build a lane of instances, one wrapper frame per breakpoint with
  `setExplicitVariableModeForCollection`, and read the component there. On the
  file above those previews immediately falsified two of my own findings: a
  "content is inset by 18px everywhere" that was true only in a 24px-wide band
  near the breakpoint edge, and a set of sm/md/lg values I had assumed wrong that
  were already correct.
- **Rebuilding into one family orphans the old mains.** They become `parent:
  null` ghosts — alive only because instances still point at them, and in that
  state append and slot writes are unreliable (§6b). **Do not re-anchor a ghost
  onto the canvas to work on it.** `page.appendChild(main)` makes the writes
  behave again, which is why it is tempting, and it is still the right *escape
  hatch* when you must edit a ghost you intend to keep — but as a habit it
  resurrects components that were removed on purpose, and they come back onto
  the board as clutter nobody dares delete. The disposal order is the other way
  round: **migrate the instances first** — `swapComponent` onto the live
  component, which sticks even inside ghost mains (§6b) — and the ghost then
  dies of having no references. If the old component is genuinely still needed,
  **rebuild it properly** as a first-class component rather than reviving the
  corpse.
- **An explicit mode on the *main* pins every instance of it, everywhere.** The
  mirror image of the trap above, and worse, because it looks like diligence.
  `setExplicitVariableModeForCollection` on a component set does not merely
  choose how the main previews on canvas: instances inherit it, so a responsive
  component pinned to `lg` resolves its width tokens at `lg` inside a 375-wide
  preview frame — the frame's own explicit mode loses. Nothing errors; the
  instance reports `layoutSizingHorizontal: FILL` and keeps the main's width, so
  it reads as the FILL-does-not-converge trap and you go re-cloning for nothing.
  **The tell is a resolved-value comparison, not a sizing one:** read the
  instance's `minWidth`/`maxWidth` against the same token in the frame's mode —
  1200/9999 where the column is `xs` names the cause immediately. Keep mains
  unpinned so instances follow context, and put the explicit mode on the
  **preview wrappers** (or on the instances) instead. On one file the header set
  was unpinned and worked while the cart-bar set was pinned and did not; the two
  sitting side by side is what exposed it.

  ⚠ **Do not census this by counting pins — most of them are correct.** On the
  same file 342 of 905 components carried an explicit mode, and the overwhelming
  majority were legitimate: a variant named `breakpoint=lg` pinned to `lg`, or
  `Theme=dark` on the `on-dark` half of a pair, *is* that mode — pinning is how
  such a variant renders as itself. **The defect is a pin on an axis that is not
  the component's own variant axis.** Compare the two: `state=closed|open`
  pinned to `Responsive=lg`, or a component named `…/sm-xs` pinned to `lg`, are
  findings; `breakpoint=xs` pinned to `xs` is not. Counting produced a scary
  number and four real defects.

  ⚠ **And census the mirror defect, which is the pin that is *missing*.** A variant
  whose name declares `breakpoint=md` but carries no explicit mode resolves at the
  **collection default** — often the smallest breakpoint — so a board labelled `md`
  quietly renders `xs` values. The symptom is identical to a wrong pin and the cause is
  the opposite, so a census that only inspects existing pins finds none of it. The check
  is two lines: **parse the breakpoint out of the variant name and compare it with the
  effective mode** (walking ancestors), and treat any disagreement as a defect by
  definition — no knowledge of the correct value required. On one file this was 6 of 12
  variants in two sets, and it had been mis-filed for weeks as "a hand-built composition
  with widths typed in": the widths were *derived*, correctly, from clamps resolved at
  the wrong mode.

  **The tell was inside the set, not outside it.** Half the variants were pinned and
  half were not — and an inconsistency between siblings is a stronger signal than any
  absolute value, because spotting it needs no reference at all. Diff a set against
  *itself* before diffing it against the code.

  *(Related: with `min == max` the clamp beats an explicit width, so pinning the mode
  moved even the `FIXED` frames — no conversion to `FILL` was needed.)*

  ⚠ **Then ask whether the pin does anything at all — most suspects are inert,
  and that turns a risky change into a provable one.** A pin only governs
  variables that *vary across the modes of the collection it pins*. So before
  touching one, enumerate every binding in the component's subtree, follow the
  alias chains, and ask how many resolve to a token that differs between that
  collection's modes. On one file the answer for all six suspects was **zero**
  (7·7·7·7·6·9 bindings) — including a pair of legacy components the backlog had
  flagged as "336 live instances: verify before unpinning". A pin that governs
  no varying value **does nothing**, so removing it is a zero-render operation
  rather than a change of appearance needing justification. Prove it anyway:
  geometry signature before, stashed with `setSharedPluginData` so the check
  isn't hand-copied numbers, re-read in a separate call.

  **Two further classes the axis test does not catch**, both found only by
  resolving the pin instead of reading it:

  - **a pin to a mode that no longer exists** — the collection resolves, the
    modeId is absent from `collection.modes`. It is the deleted-still-bound
    pattern at the level of the *mode*, invisible in every picker;
  - **a pin to a collection that is not local** — which may be a live remote
    library, or a **deleted collection that still resolves by id** (§9). Resolve
    it with `getVariableCollectionByIdAsync` and read `remote`: `remote: false`
    plus absence from `getLocalVariableCollectionsAsync` means deleted, not
    remote. On one file that pin sat on **17** components — the whole button and
    link family — pointing at a dead `Theme` collection while a **live namesake**
    supplied their actual colours.

  Print the pin as `collectionName=modeName` and make the formatter say
  `COLLECTION NOT LOCAL` / `MODE DOES NOT EXIST` instead of falling back to the
  raw id. A census that prints `Theme=120:0` reads as fine; one that prints
  `Theme=MODE DOES NOT EXIST 120:0` is a finding.

**And the distinction I actually missed:** the anchor rule (§0) tells you
*whether* something exists in the code. It says nothing about *how many
components* should represent it. I used "landing exists in the kit" to justify
"landing is a component", which does not follow.

### The library surface is a separate contract

Do not confuse **publish status** (Public / Internal) with the component tier
(Element / Atom / Building block / Pattern / Template). A public component can
be a pattern; an atom can be private.

Before reorganising a library:

- inventory the code and showcase, then the Figma definitions;
- use one folder shape for every public family — `/` controls the Assets panel,
  while canvas position does not;
- prefix internal building blocks, atoms, patterns and context-specific helpers
  with `.`;
- show Public first on the documentation canvas; make internal lanes quieter and
  give them descriptions rather than annotations by default;
- run rename, reparent, reflow, rebinding and slot changes as separate
  write-and-verify passes;
- derive Button, Text Button, Link, Icon Button, Icon Link, states and icon
  colours from the CSS/component contract, not the HTML tag alone;
- never invent a hover state or a breakpoint variant that the code does not own.

> **Assets that belong to another library are consumed, never re-created — and the
> script must be the thing that enforces it.** Icons and illustrations usually live in
> their own published file; in the consuming library they must arrive as **instances of
> remote mains** (`remote === true`), never pasted, redrawn or imported. The rule is
> easy to state and easy to break by accident, because a hand-built vector looks right
> on the board and only diverges at the next upstream release. Make it a precondition:
> *a routine that writes an icon or an illustration aborts if the component it picked
> is not `remote`.* One `&&`, and the class of defect is closed rather than policed.
>
> **And when the library genuinely lacks what the code renders, a placeholder that
> announces itself beats a plausible substitute.** A kit page used a one-off `<img>`
> outside the sprite; the tempting fix was the nearest similar glyph, which would have
> looked correct and buried the gap forever. Use an explicit placeholder component and
> report the gap to whoever owns the library — **the missing asset is the finding**,
> and the only way it survives to be fixed is by staying visible.

Run [assets/figma-library-census.js](assets/figma-library-census.js) before and
after. It reports target mismatches, mixed flat/folder public APIs, exposed
internals, lane order, annotations, broken instances and literal carriers. Full
procedure:
[library-surface.md](references/library-surface.md).

## 3. Components have tiers too, and there are more than three

Tokens have tiers; so do components, because **components consume each other** —
an icon button consumes an icon, a field consumes a label and an input, a card
consumes a field and a button.

The tier is defined by **what a component may consume**, not by how atomic it
feels. That replaces an argument ("is a search field a molecule?") with a test:

```
0 Elements → 1 Atoms → 2 Composites → 3 Patterns → 4 Templates
```

> A component may instance components of its own tier or below. **Never above.**
> Within a tier, the dependency graph must be **acyclic**.

Same-tier consumption is legitimate — that is the "atoms consume atoms" case —
and acyclicity is what stops it from meaning "no rule at all".

**Two ladders, not one.** Components and tokens are independent and meet at one
point: a component consumes component-tier or semantic tokens, never primitives.
A file can be perfectly tiered on one ladder and flat on the other; measure both.

Figma has no tier field, so **mark it with pages** (`1 Atoms`, `2 Composites`, …)
— the convention is load-bearing, because a tier you cannot classify is a tier
you cannot enforce. The census that reads it builds the component dependency
graph and reports upward nesting, cycles, orphans and the fan-in distribution.
**Read fan-in first**: if nothing has high fan-in, the atoms are not being
consumed and the ladder exists only on paper.

**The graph must be merged across every page before any of it means anything**,
and there are **two kinds of in-edge**: a component consumed by another component
(a graph edge) and a component placed directly on a page (no owning component, so
no edge at all). A template page yields *zero* edges and thousands of the second
kind. Count only the first and the entire library reports as orphaned. Run
`CENSUS="graph"` on every page and merge with
[assets/merge-component-graph.mjs](assets/merge-component-graph.mjs), which
refuses to compute orphans from a single page.
→ [component-tiers.md](references/component-tiers.md)

## 4. Building pages and templates

Two failures that always arrive together, because both come from the same
pressure — drawing is one call, doing it properly is four.

**Everything with a component must be an instance of it.** A page of raw frames
looks identical the day it is made and is inert: no future fix reaches it. The
cause is usually not laziness at assembly time but **building top-down** — when
the atom does not exist at the moment you need it, drawing it is the only option.
So build bottom-up (§3), and start every assembly with a component inventory: you
cannot use what you do not know exists.

Frames that only hold structure — a section stack, a two-column split — are
fine. **A raw frame that renders something (fill, stroke, shadow, text) is the
finding.**

**The template's own layout is a token layer.** Page margin, gutters, column
count, content max-width, section rhythm, header height — all semantic tokens,
all driven by the breakpoint modes, and all routinely typed in as bare numbers
while the components inside are perfectly tokenised. Figma layout grids *are*
bindable (`count`, `gutterSize`, `offset`, `sectionSize`), which is what makes
"the grid is a token" literal rather than a convention.

Close with an acceptance gate rather than a report: run the classifier before
declaring a board done, and treat a non-empty raw-leaf list the way you would a
failing test. → [template-composition.md](references/template-composition.md)

### Auto-layout is the default; absolute positioning is the exception you justify

Not a style preference — a correctness one. A frame with `layoutMode: "NONE"`
holds its children at coordinates that were true for one content length, and
nothing maintains them afterwards: the first real string, the first added row,
the first token change leaves overlapping or floating children, silently. It is
the same failure as a hand-written specimen label (§1), one level up.

Convert rather than tolerate, and note that **an absolutely-positioned child is
still fine — inside an auto-layout parent.** Floating close buttons, background
plates and decorative pattern bands belong in `layoutPositioning: 'ABSOLUTE'`
within a parent that lays out the *content*; they do not justify leaving the
parent unlaid-out. On one panel the two variant roots were `NONE` with
everything absolute; converting them meant one auto-layout column plus two
absolute decorative layers, and the render was identical to the pixel.

**Where two siblings need different insets, that is a missing container, not a
reason to give up.** A full-bleed header above a body inset by 48/24 cannot be
expressed with one padding, so the body gets a wrapper carrying its own padding.
One extra node buys a layout that survives editing.

> **In auto-layout, order and paint order are the same thing — in CSS they are
> not, and grid frameworks exploit the gap.** Bootstrap's `push`/`pull` (and any
> `order`/`flex-direction: row-reverse`) swap where a column *appears* while
> leaving *when it is drawn* untouched. Translate the visual order and you have
> silently changed the stacking: a halo carrying `z-index: -1` sat behind the text
> in the browser and on top of it in Figma, clipping the last words of a subtitle —
> the only place the two orders disagree is where two columns overlap, so the
> symptom is tiny and looks like a text-width bug. The fix is not to reorder the
> content but to take the overlapping column **out of the flow**:
> `layoutPositioning: 'ABSOLUTE'` and move it to index 0. Position unchanged,
> stacking corrected. Whenever the markup carries `push`/`pull`/`order`, record the
> DOM order *and* the visual order as two separate facts.

### Tidy the board in the same breath as the write

The step that gets skipped, every time, because the write "worked". **Any write
that changes a size changes the layout around it**, and a canvas is not
auto-layout: neighbours do not move out of the way. Setting four preview columns
from a fixed height to `HUG` on one file grew them by ~200px each and pushed
them straight through the row of components underneath — six overlapping pairs,
invisible in every per-node census, obvious the moment a human looked at the
board.

> **Acceptance gate for a board, alongside the raw-leaf list: zero overlapping
> sibling pairs, and nothing outside the section bounds.** Both are four lines of
> arithmetic over `x/y/width/height` — compare every sibling pair for
> intersection, then compare each child's extent against the parent's. Run it
> after the write, not at the end of the session.

**Run the same gate one level up, on the page** — this is the half that gets
forgotten, because the section you were editing looks fine from inside it. Four
more checks, all arithmetic:

1. the page **starts at `(0,0)`** — content drifting to negative or far-off
   coordinates is invisible until someone opens the page and lands on emptiness;
2. every section is on **one row at `y=0`** with a fixed gutter, in whatever
   order the file has declared (alphabetical to mirror the Assets panel, or
   reading order where a page has no Assets presence — state which, and why);
3. **nothing loose at the top level**: every child is a SECTION. One stray
   component sat at `x: 15887, y: -80` on a real page — off the edge of
   everything, found by this check and by nothing else;
4. no overlapping sections.

The failure that motivates the page-level half: one section had been resized
during the session and left *below* the row, at `y: 1169`, while its neighbours
stayed at 0. Nothing overlapped, every per-node census passed, and the page was
still visibly a mess. **"No overlaps" is not the same as "in order"** — check the
alignment and the origin too, or you will keep shipping boards that are
technically valid and unreadable.

**The single most useful measurement is a section's inner margin per side**,
because it doubles as the overflow detector: an overflow *is* a negative margin.
`[minY, width−maxX, height−maxY, minX]` over the children, in CSS order. All four
equal → uniform; any negative → a component is hanging out of its section;
different → the convention to normalise. Across 8 pages of one file it found six
overflows (−177 … −1, the small ones invisible to the eye) and six margin
conventions in simultaneous use. Normalising is one operation — shift so the
minimum is the target, resize to content plus target — and it fixes both.

→ **[board-hygiene.md](references/board-hygiene.md)** for the full ten-point
gate, the normalise-then-reflow order, how to pick the margin from the file's own
spacing scale, and the uniformity checks for backgrounds (including the two greys
one step apart that nobody can see and every tool can).

Reflow deliberately when it fires: lay the rows out on a fixed grid (margin,
gutter within a row, a larger gap between rows), place each row at the running
`y`, and resize the section to the content. And if a lane holds things that are
on their way out, **say so in a label on the canvas** — an unexplained row of
superseded components reads as live material to everyone but its author.

## 5. Tokens — the short version

Full detail in [token-architecture.md](references/token-architecture.md). The
headlines:

- **Three tiers**: primitive → semantic → component. Component tokens reference
  semantic ones, never primitives. Semantic tokens reference primitives
  **directly — do not chain aliases**.
- **A tier is only real if nothing skips it.** Count direct bindings from nodes
  to the primitive collection. Make primitives private (prefix the Figma
  collection with `.` or `_`), scope everything, never `ALL_SCOPES`.
- **When a resolved value is wrong, ask whether the error is in the step or in the
  choice of step.** On a shared scale the primitive is almost always innocent: a heading
  resolved to `0.30` where the code says `0.32`, and the tempting fix — correct the
  primitive — would have broken `body/letter-spacing/small`, which points at the same
  step and is *right* at 0.30. The primitive carrying the correct value already existed
  one rung along. The defect was the **alias selecting the wrong rung**, four levels up
  the chain. This is the carrier rule applied to a scale instead of a node, and the
  guard writes itself: assert the value of **both** primitives — the one you are leaving
  and the one you are moving to — before the write.
- **Name for what it does, not what it is.** `color/brand/green` fails the moment
  the brand turns blue. Ordinal names (`radius/sm`, `space/2`) are primitives, not
  semantics — do not promote them for reading like design words.
- **Write the tier in the name only where the collection does not already state it.**
  A collection called `Semantic` full of `semantic/…` variables repeats itself exactly
  the way a section called `Cards` full of `Card/…` components does in the Assets panel.
  Strip it — and strip any group that discriminates nothing, such as a `color/` group in
  a collection whose every variable is a COLOR. But **keep** the prefix where the
  collection name states an **axis** rather than a tier: in a `Breakpoint` collection
  holding semantic, component and contract tokens together, the prefix is the only place
  the tier is recorded. The result looks like an inconsistency and is not — the same tier
  reads `elevation/*` in one collection and `semantic/elevation/*` in another, because in
  the first the collection says the tier and in the second it says the axis.
- **A semantic token named after one component is a role failure, not a misplacement.**
  The tempting fix is to move it to a component-tier collection; check first whether the
  component token *already exists* pointing at it. On one file eleven such tokens turned
  out to be the middle hop of a perfectly canonical `component → semantic → primitive`
  chain, so there was nothing to move: the defect was that a role serving exactly one
  component had been given semantic status. Rename it for the role, or collapse the hop —
  and note that collapsing needs the code to say what the role *is*, so it belongs to
  per-family work, not to a bulk migration.
- **When you recreate variables in another collection, check the alias direction.**
  Aliases must run from more modes to fewer. A token rehoused in a single-mode collection
  cannot alias a four-mode one without inverting that: walk *down* to a single-mode
  target, or — where every mode of the intermediate agrees — write the literal. Watch what
  you land on: following the chain mechanically put one token straight onto a primitive,
  reintroducing the tier skip the move existed to remove.
- **Primitives are absolute; the theme lives in the semantic tier.** A primitive
  whose value changes per theme is the anti-pattern.
- **Theme ≠ mode**, and they are orthogonal. **Figma mode limits are
  plan-dependent** (Free 1, Professional 4, Enterprise 40+) — split orthogonal
  axes into separate collections rather than multiplying modes in one.
- **`$description` is part of the token.** An undocumented token is a token
  someone will duplicate.
- **Typography and motion need the semantic tier too.** Both normally end up as
  primitives consumed directly (`text-sm`, `duration-200`), which leaves the
  system with semantics for colour and ordinals for everything else. Roles, not
  sizes; interaction intent, not curves. **A Figma text style has no mode axis of
  its own — but it is not mode-blind**, and reading the first half alone leads to
  exactly the wrong conclusion (that responsive type needs per-node bindings).
  Modes reach a style through the **variables it binds**, resolved in the context
  of the node that consumes it: in a public design system **16 of 16 text styles
  bind `fontSize`, `fontFamily` and `fontWeight`**, so one style renders at two
  sizes in two different mode contexts. A text style is a composite token, not a
  frozen snapshot. The style/variable distinction is still a chapter of its own.

## 6. API traps that cost real time

Not in `figma-use` or `figma-generate-library`, which document these calls as if
they always work.

**They split into two kinds, and the split matters more than the list**, because
the mitigations are opposites. A call that *throws* costs you one read of the error
— and `use_figma` is atomic, so nothing was applied and retrying a corrected script
is safe. A call that *returns success and lies* costs you everything downstream
until something else contradicts it. For the second kind there is no such thing as
"the call succeeded, moving on": the verification in the next call **is** the
result.

### 6a. Succeeds and lies — always verify in a separate call

| Trap | What actually happens |
|---|---|
| **`maxWidth`/`minWidth` on an instance** | Cannot be overridden. `setBoundVariable("maxWidth", v)` **returns success and leaves `maxWidth: null`.** Silent no-op — fix the main component. |
| **`clone()` drops `componentPropertyReferences`** | Clone a variant and its text layers come back with `refs: {}` — the TEXT property no longer drives them, so setting `label` on an instance of the clone does nothing. Nothing warns. Re-attach every reference by hand after cloning, and assert them; on one set three clones needed it, and two *pre-existing* variants turned out to have been missing theirs for the same reason. |
| **`styledTextSegments` are shared through a TEXT property** | Two text nodes referencing the same TEXT component property share their styled segments: `setRangeTextDecoration` on one variant underlined the other too, and resetting it cleared both. Node-level fields — `fills`, `textStyleId` — stay independent. So **decoration and other range-level styling cannot differ between variants that share a text property**; carry the difference on a *text style*, which is node-level. Verified with a reversible probe before building anything on it. |
| **`stretchChildOnInsert` ignores a scripted `appendChild`** | True through the UI, not from `use_figma`: the child keeps its own width. Eight items entered 360px wide into containers of 264–1140px, and the only visible symptom was a single container losing 24px of height because its text stopped wrapping. Set `layoutSizingHorizontal` explicitly after every append. |
| **`absoluteBoundingBox` can lead its own transform** | A node reported `x: 0` and "aligned" while its `relativeTransform` still held `[[1,0,24],[0,1,0]]` — the box was reconciled, the transform was not, and the render was the offset one. Neither re-asserting `FILL` nor re-appending the child cleared it; assigning `x = 0` did. **Cross-check with the screenshot's pixel dimensions** (§1), which come through the render pipeline: 776 against a reported 800 was the whole finding. |
| **A text field bound on a node may be the style's binding** | A TEXT node reports the *effective* binding, so a node wearing a style that binds `fontSize` reports one too. A census that reads the node alone reported **1038 per-node bindings, none of them real**. Compare the node's binding id against the style's for the same field. |
| **A hugging TEXT silently drops its trailing space** | `characters = "Stai acquistando: "` reads back with the space, and the node renders 4px narrower — the word touches the next sibling. Nothing in the API disagrees with you: `characters` is correct, the width is just wrong. It bites whenever a run of prose is split across sibling TEXT nodes to carry different styles (regular label + bold value), because in the HTML the space lives *inside* the string. Put it back as `itemSpacing` on the wrapper — **4px is the width of a space at Inter 16** — and bind it to the 4 step so it does not read as a magic number. The tell is visual only: no geometry census asks "is there a space here". |
| **`instance.overrides` marks a binding repoint as `boundVariables`, outside the declared union** | Property names such as `paddingLeft`, `itemSpacing` and `fillStyleId` are valid `NodeChangeProperty` members and can appear in `overriddenFields` for value overrides. A variable-binding *repoint*, however, is emitted at runtime as `boundVariables`, not as the specific property. That runtime value is absent from the declared `NodeChangeProperty` union even though `overriddenFields` is typed with it, so an exhaustive switch compiles cleanly while silently dropping binding overrides. The obvious test — `overriddenFields.includes(field)` — therefore files variable repoints under *inherited*, a bucket nobody fixes because the correction is presumed to belong upstream. On one file `boundVariables` was the most frequent entry by a wide margin, and the naive classifier put several thousand readings under *inherited* while only a small residue truly belonged there. Cheap tell: resolve the instances' mains and ask whether they bind the field *at all* — a main with no binding cannot be what the child inherits. Exact test, which bypasses `overrides` entirely: an instance child's id is `I<instance>;<idInMain>`, so resolve the last segment with `getNodeByIdAsync` and compare the two bindings. In a spot-check, every sampled "inherited" candidate was actually an override. |
| **`PERCENT` and a binding on `letterSpacing` are mutually exclusive** | Binding forces `PIXELS`; setting `PERCENT` afterwards removes the binding. Exact sibling of the bound-paint-cannot-carry-a-tint row: the value carrier and the unit fight, and the loser is silent. Decide the unit first, then bind. |
| **`setProperties` on an *inherited* slot child is mutually exclusive across siblings** | Where the slot content is still inherited from the main — nothing appended, nothing removed — only **one** child can carry a property override at a time. Each `setProperties` call reports success and **silently discards the override on every sibling**. Three calls setting three labels left the third correct and the first two back at the component default; re-writing the first then wiped the third. The tell is arithmetic, not the return value: the container's height fell as the defaulted items stopped wrapping. Two things make it stick — either **materialise the slot content first** (removing or appending one child is enough; after that per-child overrides accumulate normally), or **bypass the property system**: pre-resolve the target TEXT node ids *before any write*, then assign `characters` directly. The direct-write form accumulated all three on the first try. |
| **`letterSpacing` on TEXT** | `boundVariables.letterSpacing` is an **ARRAY**, and `setBoundVariable` **appends to it instead of replacing**. The authoritative binding is the per-**range** one: the call succeeds, the segment keeps pointing at the old variable, and the node ends up with two entries. Use `setRangeBoundVariable(0, node.characters.length, "letterSpacing", v)`, which replaces the segment *and* collapses the array. Repointing hundreds nodes the wrong way produced hundreds duplicates that read as "success". |
| Bound paints and tint | A bound paint carries the variable's colour, so it cannot also carry an opacity tint. Move alpha to the node's `opacity` (only if it has no children) or use a gradient with alpha in the stops. |
| Creating an instance | Resets paint overrides. Re-check colours after every swap. |
| **Reading back anything you just mutated** | State read in the *same* call that wrote it is unreliable — this is not only `resize()`. Inner layout is not recomputed after a resize, and `boundVariables` after a repoint reports partially-stale entries: an in-call check said "hundreds left", a separate call over the same nodes found 0, and **both were wrong**. **Mutate in one call, verify in the next.** A verification sharing a call with its mutation is not evidence. |
| **Writing twice into the same subtree in one call** | Broader than reading back, and the one that actually blocks work — see 6c. Writing to one child invalidates its siblings' ids, and re-resolving them *in the same call* does not help. |
| `FILL` in a horizontal multi-child parent | Distributes *remaining* space among FILL children — a row can collapse to a fraction of the parent. Worst inside a wrap container. |
| `FILL` on text in a tight parent | Squeezes it to one character per line. Constrain the container; let the text reflow. |
| `resize()` on a VECTOR after `vectorPaths` | Stretches the geometry. Size the node first, then set paths. |
| Slot constraints | `minChildren`/`maxChildren`/`allowPreferredValuesOnly` **never throw and never block an edit** — a violation is only reported in `slot.limitViolations`. Census them or they are decoration. They live in **`slotSettings`, a nested object on the property definition** — not as top-level keys of `editComponentProperty` and **not on the SLOT node at all** (the node exposes only the read-only `limitViolations`). A partial object **merges**: `editComponentProperty(id, { slotSettings: { maxChildren: 4 } })` leaves the other four fields intact, so you can set a limit without disturbing the rest. `null` means "no limit". |
| **A clone of a variant that contains a SLOT comes back with a FRAME** | Same root as the `slot.clone()` row below, but this is the form that actually ships a broken component: split a `md-lg` variant into `md` + `lg` by cloning, and the copy has a plain FRAME where the slot was. **Nothing shows it** — the frame still holds the instance, the render is identical, the previews are right, and swapping the nested instance keeps working. It surfaced only when a census read `componentPropertyDefinitions` and counted 9 slot properties for 12 variants. Re-create with `component.createSlot()` (white fill and no auto-layout to restore) and **run the property census after every variant clone**: a defect that does not change the rendering is not found by looking at the rendering. |
| **`textRangeFills` beats `fills`, and no write API names it** | A TEXT can carry two colour bindings — `boundVariables.fills` on the node and `boundVariables.textRangeFills` on the range — and the range wins, so the rendered colour is one no property of the node declares. `setRangeBoundVariable` rejects the `fills` field; `setBoundVariable('textRangeFills', …)` answers *Unknown field*; `setRangeFills` with a re-bound paint holds on instances and is **reverted on mains inside a COMPONENT_SET**. The move is not to write the colour but to remove the carrier: **re-assigning `characters` collapses range styling onto the node's**, and the binding goes with it. Read the string, write it back. |
| **A mode pinned on a VARIANT beats a mode pinned on an ANCESTOR** | Tempting fix when mains render at the collection default and look broken. Proven with a control: an instance of a lg-pinned variant, placed inside a frame pinned to `md`, resolved **lg**; an unpinned variant in the same frame resolved md correctly. So pinning freezes every instance to that breakpoint wherever it is placed — acceptable **only where the variant covers a single band**. Where a variant spans two (`md-lg`), either leave it unpinned and read the board through previews, or split it. |
| **`createSlot()` on a variant creates a property per variant** | On a `COMPONENT_SET` there is no `createSlot`: you call it on each variant, and each call mints its **own** SLOT property. Ten variants produced **ten** `Body` properties and six `Actions` — sixteen identically-named slots in the panel — and `editComponentProperty` refuses to rename them into a collision. The shared form is what already-correct components in the same file use: **every `SLOT` node carries `componentPropertyReferences = { slotContentId: 'Items#…' }` pointing at ONE key**. Create the slot once, repoint the rest, delete the orphaned properties. When the API has no operation for what you need, **read a component in the file that already does it** — it is executable documentation, and it answers faster than the type definitions. |
| `slot.clone()` | Returns a **`FrameNode`**, not a `SlotNode` — a slot only means something inside its parent component. Cloning a subtree silently loses its slot-ness. |
| **`createSlot` is a method on the COMPONENT, not on `figma`** | `figma.createSlot()` throws `no such property 'createSlot' on the figma global object`, which reads like "slots cannot be created from a plugin" — and a prior session's note saying it had used `createSlot()` reads like a version regression. It is neither: the factory lives on the component (`component.createSlot()`), because a slot only exists inside one. The new slot lands as a **direct child of the component**, named `Slot`, with its property already declared; move it, rename it and fill it afterwards. When a creator is missing from the global, **walk the prototype chain of the node that would own the thing** (`Object.getOwnPropertyNames` up the chain) before concluding the API lacks it — `Object.keys(figma)` returns `[]`, so enumerating the global proves nothing. |
| Clones land on top of their source | In a `COMPONENT_SET` with `layoutMode: "NONE"`, `appendChild(clone)` leaves the clone at the source's exact coordinates. Nothing errors and the census counts the right number of variants; a screenshot shows two where there are five. Lay them out explicitly and resize the set. |
| `get_metadata` with no `nodeId` | Documented as listing "the top-level pages of the document". On a 14-page file it returned **one**. Get the page list from `use_figma` (`figma.root.children`) before fanning out, or the fan-out silently covers a fraction of the file — and a merged graph built on a fraction reports orphans that are not. |
| **The user's selection is not readable** | `figma.currentPage` resets to the *first* page on every `use_figma` call, so `currentPage.selection` returns an empty array for a page the user is not on — a plausible "nothing selected" rather than an error. `get_metadata`'s documented "Currently selected nodes" block did not appear either. When someone says "look at the selected node", ask for a name or id instead of hunting. |
| **An ABSOLUTE-positioned child in auto-layout can render offset from its declared `x`/`y`** | Four ellipses read `y: 0` relative to their parent while `absoluteRenderBounds` (and the render) put them **32px higher** — each ring landed on the variant above, the first floated outside the set. Setting `y = 0` again read back as applied and changed nothing. The export was blamed on cache; three identical exports later the truth was in `absoluteRenderBounds`. **Fix by delta**: `child.y += parent.absoluteBoundingBox.y - child.absoluteBoundingBox.y`, then re-read the bounds. Repeated identical exports are evidence about the render, not about a stale cache — the export's own size is the tell (it matched the *old* bounds exactly). |
| **`layoutSizingHorizontal = 'FILL'` on an instance can report `FILL` and keep the old width** | A cloned instance stuck at 286px inside a 478px auto-layout parent, read back `sizing=FILL`, and survived a re-apply and a `layoutGrow` copy from its working twin. Replacing it with a **fresh clone of the working original** resolved to 478 immediately. When a sizing write does not converge, stop tuning properties and re-clone. |
| **`primaryAxisSizingMode = 'FIXED'` freezes the size the frame happens to have *at that instant*** | Converting `layoutMode: "NONE"` → auto-layout, the obvious order is layout mode, then sizing mode, then padding/gap/absolute children. It is wrong: the moment you set `FIXED`, the frame has already collapsed to its hugged content with **no padding yet and every child still in flow**, and that transient number is what gets frozen. A 720-tall panel came back **570** — exactly its 546px content plus the 24px close button that had not been made `ABSOLUTE` yet — and a second one froze at the hugged 790 instead of its fixed 720. Nothing errors; the frame simply is the wrong height, and if you only diff the children you will not see it. **Set padding, gap and `layoutPositioning: 'ABSOLUTE'` first, then restore the explicit size last with `resize()`** — which sets `FIXED` on its own anyway. Baseline the *parent* boxes too, not just the leaves: here every leaf was right and only the containers had moved. |
| **Hugging a variant: the axis depends on the layout direction** | To make variant frames hug width-bound content, a VERTICAL component wants `counterAxisSizingMode = 'AUTO'` — but on a HORIZONTAL one that same property is the **height**, and setting it collapsed a 64px bar to 32 (restored by re-binding `height` to its token). Check `layoutMode` first; the property name does not name the axis. |
| **`skipInvisibleInstanceChildren` skips invisible children of INSTANCES, not of COMPONENTS** | The flag is documented as a performance switch and reads like one. It is also a *shape* switch, and only on one side: with it on, `row.children[0]` is the border on the main and the **content** on an instance of that same main, because the invisible border is skipped there and not here. Nothing errors; you read the wrong node under the right index and conclude a hidden element is visible and full-width. It bit a verification that had just correctly hidden a spacer by binding `visible` to a per-mode boolean. Check by name, not by index, whenever visibility is mode-driven — or turn the flag off for that read. |
| **A frame resized to 0 still paints its stroke** | Correcting a spacer's width to `0` because the code has no inset there leaves the 1px border it carries drawing at the same place. The number is now right and the render is still wrong. **Presence is a boolean, not a zero** — bind `visible` to a per-mode BOOLEAN (§2) and fix the width as well, so the token is honest independently of visibility. The tell is that the code's rule governs *two* things at the same breakpoint (`.ps-sm-4` and `.border-sm-left` both start at the same width) while the model has only one knob. |
| **Presentation-mode clipping mimics missing content** | With an explicit lg mode, rows bound to a width variable resolved 1200px inside variant frames fixed at 767: fedbar actions and the search circle simply were not in the export. Reads said `visible=true` and bindings were live — nothing was hidden, it was **out of bounds**. After `setExplicitVariableModeForCollection` on a main, resize/hug the variant frames and the set, or the board shows a truncated lie. |
| **Your own alias-resolving census is the next thing that lies** | Not an API trap but a reporting one, and it produced a wrong verdict on a real file. A census that follows alias chains returns the *resolved* value, so a variable whose four modes all read `30` looks like a literal `30` when it is in fact an alias into a second collection that does vary. Reading it as a literal made a live, correctly-composed collection look like dead duplication, and the recommendation was to delete it. **Label resolved output as resolved** — emit `->target = value`, never a bare value — and count inbound aliases before calling anything a duplicate. Same shape as the style-vs-node binding row above: the number is honest, the interpretation is not. |
| **`findOne(n => n.type === 'TEXT')` returns the first text in the tree, which is rarely the one you mean** | Sibling of the row below, and the form that produces a *false defect* rather than a silent skip. Reading a breadcrumb item's decoration this way returned the **separator** (`/`) or the **arrow** (`→`) on every variant that has one, so four conforming variants were reported as missing their underline — and the next step would have been to write onto a healthy component. The cost is asymmetric: a missed node makes you skip work, a wrong node makes you *do* work. In a component tree, search by **name** (`.find(t => t.name === 'Label')`), and when a variant axis controls whether an extra leaf exists, assume the index moved.
| **`findAll` and `findAllWithCriteria` do NOT descend into SLOT content** | The exact complement of the row below, and far more dangerous because the answer is `0` rather than a wrong node. On a page frame whose whole body lives inside the `Contenuto` slot of a layout shell: `frame.findAllWithCriteria({types:['TEXT']})` → **0**, `frame.findAll(n => n.type === 'TEXT')` → **0**, manual recursion over `.children` → **155**. Nothing throws, nothing warns; a census of "how much placeholder copy is left in these pages" answered *«none»* for every page in the file. The rule: **the moment a tier of layout components with slots exists, every `find*` on a composition above that tier is unreliable** — walk `.children` explicitly. And the general form is worth more than the row: an empty result from a search API is a claim ("there are none") that is indistinguishable from a traversal that never reached the subtree. Before believing a zero, prove the traversal by counting something you know is there. |
| **`findOne`/`findAll` descend into nested instances, so an idempotency test hits the wrong subtree** | The natural guard before adding a decoration is `if (variant.findOne(n => n.name === 'focus-ring')) return  // already done`. It reports true for a ring that belongs to a **child instance** several levels down, so the families whose variants happen to contain such a child are skipped in silence — the script reports "already present" and nothing is written. Two families out of twelve were lost this way, and the run looked successful. An instance child's id carries the `I<instance>;<idInMain>` form, so the test that means what you intended is `findOne(n => n.name === 'focus-ring' && n.id.indexOf(';') === -1)`. Anything you search for by *name* needs this, because names repeat by design across a component tree. |
| **A `DROP_SHADOW` on a node with `fills: []` renders nothing, while the geometry API says it did** | A shadow in Figma is cast by painted pixels, not by the box: an unpainted frame casts none. `absoluteRenderBounds` still grew by the blur radius, so the "is it there" probe answered yes and the pixels answered no. The general form is worth more than the row: **`absoluteRenderBounds` judges geometry, not paint** — when a geometric proof and a pixel proof disagree, the one that looks at colours wins. The fix here was to stop using the shadow at all and draw the ring as an `ABSOLUTE` child frame with a stroke, which is also what the CSS `outline` actually is. |
| **`resize()` on a layer inside a nested instance succeeds and does nothing** | Sibling of the `maxWidth` row, but nastier because the failure is *asymmetric*: `child.x = 0` on the same node throws `This property cannot be overridden in an instance`, while `child.resize(w, h)` — and `resizeWithoutConstraints`, and setting `layoutSizingHorizontal = 'FIXED'` first — return normally and leave the width untouched. So one geometric property tells you the truth and the other lies, on the same node, in the same call. Consequence for modelling, not just for scripts: **a value that has to vary per instance and lives on a nested layer cannot be an override — it has to be a variant.** That is the whole reason the carousel dot got a `completion=partial` value instead of a resized `progress` child. Before designing an override-based solution, write one and read it back in a separate call. |
| **Changing a VARIANT property on an instance discards the overrides inside its slots** | Overrides on nested instances survive a variant swap *by name* — that is true and documented here — but only for content the swap keeps. Set `breakpoint` on an instance whose slot holds another instance and the slot content is re-seeded from the **new variant's default**: five preview blocks that each showed a different template came back all showing the same one, silently, and the block still looked plausible because the default is a real case. The tell is arithmetic again: five rows with five identical heights where the templates have five different ones. **After any variant swap, re-assert the nested properties** — and re-resolve the node id first, because `setProperties` invalidates the handle you used. |
| **A CSS border adds to an auto-height box; an INSIDE stroke in Figma does not** | With `border-box` and `height: auto`, a `border: 1px` makes the element 2px taller — the border is outside the padding box that the content sizes. Figma's `strokeAlign: 'INSIDE'` paints *within* the frame, so a hugging frame with the same padding comes out exactly `2 × strokeWeight` short in each axis. Three boxes were 72/76 against the kit's 74/78 and nothing in the model looked wrong. The equivalent is **INSIDE stroke + `strokeWeight` added to every padding side**, which also puts the content at the right inset from the visible edge. `OUTSIDE` is not the fix: it does not participate in auto-layout sizing. |
| **A "name restates its value" detector fires mostly on legitimate scale starts** | Hunting tautological primitives (`size/160` = 160) on a real collection returned 10 hits of which **9 were false**: `spacing/0`, `radius/0`, `opacity/0`, `letter-spacing/0` — an index 0 whose value is 0 is a scale start, not a defect. Exclude the zero point before reporting, or the one real finding drowns in noise you then have to defend. |

### 6b. Fails loudly — read the error, fix, retry

`use_figma` is **atomic**: a script that throws applied nothing, so the file is
untouched and a corrected retry is safe. That makes these cheap — provided you
read the message instead of varying the call at random.

| Trap | The error |
|---|---|
| `fills`/`strokes` binding | `node.setBoundVariable("fills", v)` throws; bindings go on the *paint*: `figma.variables.setBoundVariableForPaint(paint, "color", v)` returns a **new** paint you must reassign. |
| Setting slot content | `instance.setProperties({[slotKey]: …})` **throws**. Slot content is set by appending children to the `SLOT` node, not through the property system. |
| **A component property on a slot sublayer** | `Cannot set component property references on slot sublayer`. A slot and a TEXT/BOOLEAN property cannot govern the same content — the slot *replaces* the property. This changes which mechanism you should choose, not just how you code it: → [slots.md](references/slots.md). |
| **`description` on a BOOLEAN component property** | `editComponentProperty(key, {description})` throws `Must pass in valid name, defaultValue, preferredValues, description, or slotSettings` — including when `name` is passed alongside. Descriptions work on SLOT properties; for booleans the explanation has to live in the Code Connect template or the component description. |
| **`componentPropertyDefinitions` on a variant** | `Can only get component property definitions of a component set or non-variant component`. Read them from the **set**. Easy to hit in a verification block appended to a write script — and because the script is atomic, it takes the whole write down with it. |
| Removing nodes from an instance | Impossible — hide them (`visible = false`). Visibility is bindable to a boolean, which is how variable-length content is done properly. (A *slot* child in an instance can be removed; an inherited instance child cannot.) |
| **…but a slot child cannot be removed when the instance sits inside an unparented main** | `Error: in remove: Removing this node is not allowed`. The same `slot.children[i].remove()` that works on 42 instances reachable from a page fails on an instance nested in a **ghost main** (`parent: null` — a component Figma keeps alive only because instances reference it). So the usual escape from the mutually-exclusive-override trap above is closed exactly where you meet it, and the direct `characters` write is the only route left. Worth knowing before planning a mass edit: the two populations need different recipes, and the census that tells them apart is whether the container's id carries an `I…;…` prefix. |
| **An `appendChild` into a slot inside a ghost main *evaporates*** | The worst member of this family, because it defeats the standard defence. The append reports success, the child reads back as present **across several subsequent calls, reflections included** — and then silently vanishes, leaving the slot as it was. While "present", its text nodes carry unresolvable ids (`get_characters: Node with id … not found` on an id just read from the tree), which is the one early tell. A single separate-call verification is NOT sufficient here; only a **repeated check some calls later** catches it. The fix is to remove the ghost condition itself: `page.appendChild(main)` re-anchors a `parent: null` component onto the canvas, and from then on append, direct text writes and sizing behave like the page-resident case, with persistence re-confirmed at a distance. (Related: `setProperties` set on a *detached* instance does not survive entry into an inherited slot — label it after the append, with a direct `characters` write.) |
| **Reading any property of a node *after* `remove()`** | `get_name: The node with id … does not exist`. Obvious in isolation, vicious in a batch: the natural shape is `n.remove(); log.push({id, name: n.name})`, and because scripts are **atomic** the throw discards the whole batch — including the removals that had already succeeded. It also reads like the file changed under you (my first reaction was "someone deleted it concurrently"), which sends you re-censusing instead of re-reading your own code. **Capture everything you intend to report — name, text, child count — into a plain object before the destructive call.** |
| Walking up with `.parent` | The getter **throws** on some nodes (`get_parent: Unknown node type`) rather than returning null — so `while (p && p.type !== "PAGE")` does not protect you, because it evaluates `p.parent` first. Wrap every hop in its own `try` and cap the depth. Hit on the first run against a real file. |

Three facts from the field that soften or extend the table above:

- **`swapComponent` on an instance nested inside a ghost main sticks.** The
  evaporation trap is specific to `appendChild` into slots; a property write
  like `swapComponent` landed 73/73 inside `parent: null` component sets, and
  reflections followed to zero. Verified on a real file before deleting the
  swapped-away main.
- **`clone()` into a `COMPONENT_SET` with GRID layout auto-places the clone** —
  the clones-land-on-top trap applies to `layoutMode: "NONE"` sets only.
- **A mode can drive a variant axis**: a STRING variable whose per-mode values
  match the axis options, bound with
  `instance.setProperties({ Size: figma.variables.createVariableAlias(v) })`,
  switches the variant by breakpoint without visibility-pair duplication. And
  its sibling trap: responsive visibility can silently ride on **deleted**
  BOOLEAN variables (deleted-still-bound §9) — they keep resolving, so nothing
  looks wrong until a census asks for collection membership.

**Repointing at the wrong level does not fail — it does nothing, and reports success.**
The diagnostic is a loop that never converges: *the same count found every round*,
every write reported applied. Two causes, both the carrier rule (§2) in disguise:

- **Instance children.** A child's `boundVariables` reports what it *inherits* from
  the source component. `setBoundVariable` there attempts an override, and on an
  instance whose main lives on another page it does not even stick. Thirty rounds and
  510 writes on one token moved nothing. Filter to nodes whose id contains **no `;`**
  — that marks an instance child — and write only to those. The instances then fix
  themselves: 549 stale instance bindings on one page went to zero untouched, once the
  mains on a *different* page were repointed. A page that reads dirty may be cleaned
  from elsewhere, so verify after the sources, not during.
- **Text styles.** `fontSize`/`lineHeight` on a TEXT node are usually the style
  talking. Twenty rounds reported "applied" and the same four bindings came back every
  time; five `textStyle.setBoundVariable` calls ended it.

Before repointing anything, ask **who carries it** — a style, a source component, or
genuinely the node.

**`figma.loadAllPagesAsync()` does not exist in `use_figma`** — it throws
`"loadAllPagesAsync" is not a supported API`. There is no way to walk the whole file
from one script: a whole-file node census is *always* a fan-out, one `use_figma` call
per page, each setting `currentPage` once (§2 of `figma-use`). Build the lookup table
inside each per-page script with `getLocalVariablesAsync()` and match **by name**, so
no id has to be carried between calls by hand.

### 6c. What "one call" actually means

"Mutate in one call, verify in the next" understates it. The blocking case is
**write-after-write inside one subtree**: setting a property on the first child of
a slot invalidates the *second* child's id, and the obvious defences do not work.

```
child.setProperties({label: "…"})           // child 0 — fine
slot.children[1].setProperties({…})         // → Node with id "I…;10725:104" not found
```

Re-resolving the slot before each write does not help. Neither does re-deriving
everything from a stable root id: state read after a write, in the same call, is
not trustworthy, so the freshly-read children are stale too.

**The pattern that works is to batch across subtrees, not within one.** Different
roots do not invalidate each other, so loop over *containers* at a fixed child
index and take one call per index:

```
call 1 → child[0] of all 25 containers
call 2 → child[1] of all 25 containers
```

Four calls instead of thirty-two, and every write lands. When a node has to be
created *and* configured, do it while it is still detached — set its properties
before `appendChild`, not after, so the write never touches the destination
subtree.

**One last note that outranks the whole section:** never conclude "the API doesn't
support X" from a skill's index. Slots are absent from `figma-use`'s SKILL.md yet
fully documented in its own `component-patterns.md`. Open the reference, or grep
`plugin-api-standalone.d.ts` — it is generated, so it cannot lag.

### 6d. Turning a main component back into a frame

There is **no inverse of `createComponentFromNode`**: frame→component exists,
component→frame does not, and `detachInstance()` only exists on an instance. This comes
up whenever a page or composition was built as a component and has to become a board.

The tempting route — `createInstance()` then `detachInstance()` — is wrong twice over.
It cannot carry a `minWidth`/`maxWidth` binding, because those are not overridable on an
instance (§6a), and it replaces **every descendant with a copy**, putting nested paint
overrides and explicit variable modes at risk on exactly the content you were trying to
preserve.

What works, verified zero-diff across 21 fields per variant on a real file:

1. create a frame and copy the **container's own** properties — layout mode and axis
   sizing, padding, gap, alignment, wrap, clips, radius, fills/strokes/effects, grids;
2. set the **explicit variable modes while the frame is still empty**, so the mode write
   never touches text and needs no font load (`setExplicitVariableModeForCollection` is
   covered by the font-load rule);
3. re-apply the bindings the container carried (`minWidth`, `maxWidth`, and the paint
   bindings via `setBoundVariableForPaint`, which returns a **new** paint);
4. **move the original children in** — `while (src.children.length) frame.appendChild(src.children[0])`,
   always index 0, which is robust to the array shrinking;
5. restore each child's `layoutSizingHorizontal/Vertical`, `layoutAlign`, `layoutGrow`
   and `layoutPositioning` from values **recorded before the move** — `appendChild`
   ignores `stretchChildOnInsert` (§6a), so children arrive at their own width;
6. load every font in the subtree *first*, since `appendChild` on nodes with unloaded
   fonts throws.

Moving the originals rather than copying them is the whole point: only the container is
new, so nothing inside can silently change, and the before/after signature has to match
exactly. Stamp the recorded baseline onto the new frame with
`setSharedPluginData` — then verification is self-checking and needs no hand-copied
numbers between calls.

## 7. Breakpoints: two numbers, not one

A responsive mode carries two values that are easy to conflate:

- **the framework threshold** — the media query the mode represents (Tailwind
  `md` = 768). This is the *contract with the code*; if the code's breakpoints
  change, it must follow. Give it **empty scopes**: it is a contract value, not a
  dimension, and must never reach a width picker.
- **the canvas width** — the width the board is drawn at, chosen for realistic
  prototyping (390, 1440…). Free to change; means nothing to the code.

They coincide at some breakpoints by accident, which is exactly why the confusion
survives. Name them distinctly.

**Find the breakpoint that matters by reading the code, not by inferring it from
existing boards.** A sidebar that is `fixed lg:static` switches at `lg`, so a 768
board with a static sidebar shows a state the app never renders. Verify at the
boundary: measure at threshold−1 and threshold.

> **A component that "renders badly" is often complete and merely unpinned.** Every
> token on a carousel's pills was already bound correctly — label to the theme's text
> colour, border to a 50%-alpha token — and it rendered dark-on-dark, unreadable. The
> defect was one level up: no explicit `Theme` mode, while the markup says
> `content-wrap … mode-dark`. Repainting the labels would have produced something that
> looked identical and read wrong, and would have broken the light theme. **Before
> changing any value inside a component, check which modes resolve on it** — the
> cheapest possible check, and it inverts the diagnosis.
>
> The same reading error in the other direction: a `light`/`dark` axis does **not** say
> whose background it is. Applied to the page it gave white text on a pale gradient —
> illegible, and perfectly consistent with the misreading. The markup said it in three
> words (`content-bg mode-dark` on the section that carries the background): the theme
> belongs to **the element that paints**, and where nothing paints there is no theme.
> One concept in that family had two themes, its sibling exactly one.

**A breakpoint name is not a width, and it differs per framework.** 768px is `md`
in Tailwind and Bootstrap but still `sm` in MUI; Bootstrap's `lg` is 992 while
Tailwind's is 1024. Never name a board after a device. See
[framework-map.md](references/framework-map.md).

### A measurement at one width is not a breakpoint rule

The cheapest way to invent a variant that the code does not have. A findings doc
recorded, correctly, *"xs (375): height 61; sm (768): 41"* — and the next handoff
turned it into the open task **"build the xs variant"**. Measuring a second width
*inside the same breakpoint* killed it: at **414** the kit renders **41**, like
768. There was no rule for `xs` at all — no `@media (max-width:767)` touched the
component anywhere in the CSS. The 61 was text wrapping, because the title needs
325.45px and gets `viewport − 76`, so it wraps below ~401px. Modelling that as a
mode would have frozen 61 across the whole of `xs`, making 414 wrong forever.

> **Before turning any measurement into a per-mode value, measure a second width
> inside the same breakpoint.** Two widths that share a mode and disagree mean the
> cause is content, not the breakpoint. Then find the real threshold by arithmetic
> (available space vs. required space), and say it in the description — it will
> not be a framework number.

The sibling error is trusting the property names in a `@media` block; that one is
in §1 (a rule that repeats the same values is not a responsive rule). Both come
from reading the code's *shape* instead of its *values*, and both are caught by
the same discipline: measure the effective result, at more than one point.

**The special case that generalises: at its smallest breakpoint a grid framework
is usually fluid, so a per-mode number there is wrong by construction.** Bootstrap
gives `.container` a width at `sm` and up and none below it; Tailwind's `container`
behaves the same way. Below the first threshold the width *is* the viewport, so any
token that freezes a container width — or a column fraction of one — into a single
number at that mode is not merely inaccurate, it cannot be right: the two widths
inside that one mode disagree with each other. On one file this explained three
separate findings at once (two container tokens and a column-width alias), and the
diagnosis is the same two-widths test as above, read for its *shape* rather than
its value: **two widths in one mode that disagree, on a property with no content
in it, means that mode has no fixed value to model.** Model it as `FILL` and say so
in the description; the per-mode numbers start at the first breakpoint that
declares a width.

**A decision taken for one token does not transfer to another just because both are
fluid at the smallest breakpoint.** Having settled that a fluid `xs` needs a *declared*
value and having picked the top of the band for the container grid, the obvious move is
to reuse that rule everywhere. It breaks the moment the element does not follow the
breakpoint: a card inside a panel that is viewport-wide at `xs` and **548px fixed** from
`sm` up came out at 419 under the band-ceiling rule and 301 at `sm` — **wider on the
phone than on the tablet**, an ordering the code never produces. The honest anchor there
was the prototyping viewport, giving 199. **Before reusing a modelling decision, check
that the monotonicity across modes still matches the code's**; a rule about the container
band says nothing about a measure living inside a container that shrinks.

**And a corollary about fixing bases: while an alias is wrong, improving what it points
at makes the derived value worse.** Rebasing that grid moved this token's resolved `xs`
value from 409 to 423 — further from the measured 190.75. Harmless only because nothing
consumed it. When you correct a base, re-resolve everything downstream of it and check
the *direction* of the change, not just that the base is now right.

**And check what the fraction is a fraction *of*.** A token aliasing `col-8` of the
page grid looked right because the markup really did say `col-sm-8` — but that row
lived inside a fixed-width off-canvas panel, not the page container, so the alias
was off by up to 475px at the widest mode. The ratio being correct is not evidence
that the base is. Measure the rendered width and compare it against the grid you
believe it belongs to; if they disagree, you have found the wrong parent, not a
wrong number.

**And a limit worth knowing before you promise "identical":** a run of inline
text that changes style mid-sentence (`Stai acquistando: <strong>…</strong>`)
cannot be split into two Figma TEXT nodes without losing something at the wrap.
Two siblings with the second set `FILL` + `textAutoResize: 'HEIGHT'` reproduce the
kit's **break point** exactly (the wrap falls inside the bold run) but indent the
second line by the first node's width; `layoutWrap` on the row aligns the second
line correctly but breaks *between* the two nodes, which is visibly further from
the original. One TEXT node with a bold **range** is exact — and costs the second
component property, plus a range that drifts whenever the string is edited. There
is no option that keeps all three; pick one, measure what it costs, and write the
residue down rather than letting the next reader find it.

### How many responsive variants a family needs — and why one measurement can't tell you

"One variant per breakpoint" is a hypothesis, and on a real kit it is usually
false: measured across 83 anchored families at four widths, **41 did not change
at all**, and of the 42 that did, **six** needed four distinct bands. The common
shapes are `xs | sm-md-lg` and `xs | sm | md-lg`. Deleting the surplus is
cheap and safe *once you can prove the axis is inert* — and proving it is the
whole difficulty.

**Excluding a property from the comparison is valid in one regime and blind in
another.** A signature that leaves out width and height is right for a card,
a table, a message box: their width is the container's, i.e. a property of the
page. It is blind on a carousel dot, where the box *is* the entire rendering —
`.slick-dots li button` goes 16×13.2 → 46×8 → 46×6 across bands, and with the box
outside the signature the kit "never changes". Declaring the exclusion in a
comment is not enough; it has to be re-checked per case. The discriminator is not
the family's name but the **measured width**: a fluid element has four different
widths at four bands, an intrinsic one repeats. That rule misfires on a fluid
element that coincidentally repeats — and it misfires by *keeping* a variant
rather than deleting one, which is the recoverable direction.

**The root element's properties are half the measure. The other half is internal
reflow.** A composition changes shape completely without one property of its root
moving: columns go from four abreast to stacked and the `<footer>` stays as wide
as the container, as tall as its content, with the same padding and borders. On
one file `Footer` — 169 live instances — reflowed only at the **seventh level of
descent**, and was top of the "surplus axis, delete it" list. **Probe depth is a
parameter of the result, not a detail**: at 2 levels 1 family in 10 reflowed, at 4
two, at 7 four, and from 7 to 12 the answer stopped moving. Run it until it
converges and report the depth you used.

**Normalising a child's width against a fluid parent has three regimes, and any
one reading alone is ambiguous:**

| absolute width | fraction of parent | means |
|---|---|---|
| changes | constant | fluid child, follows the parent — no change |
| constant | changes | intrinsic child in a fluid parent — no change |
| changes | changes, but parent−child is constant | fluid child with a fixed inset — no change |
| changes | changes, inset changes | **the CSS actually changed** |

Miss the first and you declare reflow everywhere; miss the second and you propose
four variants for an element with none; miss the third and a child at 0.96 · 0.98 ·
0.99 of its parent reads as three separate rules. Two adjacent bands belong to the
same group iff **absolute equal OR fraction equal OR inset equal**.

**Compare cuts, not labels.** Under a mobile-first cascade a variant named `md`
covers md *and* lg. A family with `xs | sm | md` is *identical* to a kit axis of
`xs | sm | md-lg`, and comparing the strings says they differ. Normalise the
Figma axis to the partition it actually implies before diffing — on one file this
alone cleared four families that were already correct.

**When you do collapse an axis, decide the mode pin deliberately.** A variant that
now covers two bands and keeps a pin to its own band still renders at that band,
which is what keeps it legible on the board and does not touch instances (they
resolve from their own ancestors). But a set collapsed to *no* breakpoint axis must
have its pins **cleared** — a leftover `lg` pin makes every main render `lg`
everywhere, and the axis it described no longer exists.

**An anchor can point at the right thing in only one state.** A selector requiring
`.mode-ctaset` matched nothing at `xs` — not because of `hidden-xs`, but because
the kit's JS *removes that class* below the threshold. Same DOM node, unmeasurable
at one band, and the verdict that came out was "one variant too many". With the
class dropped from the selector the family renders at all four widths and changes
at every one: its four variants were right. **Classes that JS adds or removes with
the viewport are not part of the component's identity and must not be in its
anchor** — and a family that measures at only some widths should be treated as
un-judged, not as judged-narrow.

**Finally, a guard that recomputes what you already counted is not redundancy.**
A collapse script written with "expect 4 variants to keep" met a set where the
answer was 2 (the surviving band crossed with a second axis). The guard refused
instead of deleting six variants on the author's arithmetic. It is the only point
where a counting error stops before it becomes a deletion.

## 8. Reflow: what to fix and what to leave

After a spacing or sizing change, fixed-height containers overflow.

- **It cascades in levels.** Inner containers grow first, then the frames holding
  them. One refit pass is never enough; loop until stable.
- **Not every overflow is a bug.** A deliberately clipped instance —
  `clipsContent` used to show only a slice of a component — looks identical to an
  overflow, and "fixing" it reveals content hidden on purpose. Suspect any
  container needing to be several times taller, and look before resizing.

## 9. Component parity: the drift you are blind to

Token and geometry drift are measurable. *"Does the Figma Button have the same
variants and props as the code Button?"* usually is not — and it is a whole
category of divergence where both sides look fine in isolation.

Four censuses, run together because they explain each other: property parity,
**override rate** (a field overridden on most instances is a missing variant),
detached instances, and the instance-to-raw-frame ratio per board. Code Connect
is what makes the join exact instead of name-guessing.

**Check for mappings before writing the report, and expect none.**
`get_code_connect_map` is per node, so feed it the `declaredIds` from
`CENSUS="graph"`. On a production library in use since 2024 it returned `{}` —
so every parity finding there is name-matched, and the report has to say so.

The one to run first is the override census. It turns "the design system feels
rigid" into a list. → [component-parity.md](references/component-parity.md)

### A fifth census nobody runs: does the name describe what wears it

Every census above compares *values*. There is a defect class none of them can see, because
its two sides have identical values: **a token or style whose name says the opposite of what
it dresses.**

Two breadcrumb text styles differed in exactly one field — `textDecoration` — and were named
`…/active` (UNDERLINE) and `…/default` (NONE). In the kit, `active` is the class of the
**current** page item, i.e. the one *without* the underline. So the style named `active` wore
every item except the active one. No geometry census, no token census and no contrast check
distinguishes them: the numbers are all correct.

The query that finds it is the one you run for retirement, pointed the other way — **for each
style/token, list who wears it, and read the list against the name.** Cheap to run, and the
findings are always in the same two shapes: a name from a *state* vocabulary applied to a
*role* (`active` on a link), and a name that says nothing (`default` on one of two siblings).

Corollary for naming: prefer the kit's own word for the thing, and prefer a **role** to a
**state** when both are available — a role cannot be inverted by a change of context. Here
`link` and `current` come straight from the markup (`<a>` versus `li.active > span`) and
cannot swap meaning. And write the anchor in the description at the same moment: both of these
had an empty one, which is why the inversion survived several censuses.

### Retiring a component: whose consumers are they, and what does the count mean

Three failures from one retirement, in the order they bite.

**An instance count is a measure of the component you queried.** A backlog entry read
"191 instances to migrate" and had been sized, planned and deferred on that number. The
191 were the *child*'s, all on a page already scheduled for deletion; the parent had
**five**, of which **one** on a live page. Before sizing work on a consumer count, ask
whose consumers they are — and use a method that sees ghosts: `ComponentNode.instances`
does, `findAllWithCriteria` does not, and **the difference between the two counts is
itself a datum** (it tells you how much of the population is already dead).

**"Orphaned once X dies" is not a delete list.** Deleting a page of legacy templates left
35 mains with zero consumers — including the pagination, the select, the card family and
every page-header component. A library component is *meant* to have zero instances: the
consumers live in the product, not in the library. Zero instances was never why those
components exist, so it cannot be why they die. The criterion stays the anchor in the
code; the orphan list is only useful for spotting the components kept alive by **a stated
reason that has since become false** ("keep — still has live instances"), which is a
different and much shorter list.

**And removing a main does not delete it.** `remove()` on a component set that still has
instances anywhere — including inside ghost mains — leaves it resolvable by id with
`removed: false` and `parent: null`: it is now a ghost, alive precisely because those
instances reference it, and it dies when they do. Say "retired", not "deleted", and check
`removed`/`parent` rather than assuming; the difference is the whole deleted-still-bound
family, one tier up.

> **The perimeter of a removal is set by the host, not by the thing removed.** The
> question "how many instances does this component have" had an answer, and it was not the
> one that mattered. The question that moved the work was **why is that instance there** —
> and it turned out the variant hosting it existed *only* to host it, so removing the
> instance alone would have left an anchorless duplicate variant behind. Deleting
> something small can be correct and still leave the board worse, if you do not ask what
> the container was for.

**And the sibling of the detached instance: the deleted-but-still-bound
variable.** A deleted variable keeps resolving by id for as long as something
references it, while being absent from `getLocalVariablesAsync()` *and* from every
`collection.variableIds`. So it is reachable from **no picker** — nobody can find
it, retarget it or notice it — and nothing on canvas looks wrong. It is strictly
worse than a detached instance, and it is invisible to the obvious question:
asking only "is this id local?" files it under *remote*, the bucket you skim past.

`CENSUS="page"` now reports `bindingTargets`, which separates **local / remote /
deleted-still-bound / dangling** and follows the alias chains — because a deleted
variable usually aliases another deleted one, and recreating only the layer the
nodes touch fixes nothing. Measured on a production library: **over a thousand live bindings onto more
than a dozen deleted variables, spread across three layers** — one of them
carrying the `letterSpacing` of several hundred text nodes.

**Recover or rebind — and the answer is not always recover.** Recovering is right
when the dead token encodes intent the live system no longer expresses (control
heights, state opacity): resurrecting it puts information back. It is *wrong* when
the deletion was deliberate housekeeping and the live system already says the same
thing better — then resurrecting re-imports the mess you cleaned up. On one file
the dead set was exactly that: names from a superseded scheme, a whole stale
`Theme` collection, and a token whose name **collided with a live one**
(`neutral/95` meaning two different greys, one reachable from the picker and one
not). Rebinding 141 bindings onto the live tokens was the right call, and the
owner's instruction — *don't resurrect dirty things, rewire onto the new system* —
is the better default for a file mid-cleanup.

> **Ask what the deletion was.** An accident, or a decision? Recover the first;
> rebind the second. The tell is whether the live system has a token with the same
> value **and** a defensible role — if it does, the dead one has nothing to add.

**And when you do recover, the recovered values are not evidence — re-verify every
one against the code.** This is the follow-up nobody schedules, and on one file it
was catastrophic: a recovery pass restored seven tokens "with their original
values", and a later audit against the rendered DOM found **seven of seven wrong**
— two off by a value, two describing a rule the code does not have at all, one not
responsive when the model said it was, and two whose only anchor sat on a different
element entirely. Recovering a deleted token restores its numbers, not their truth:
whatever was wrong when it was deleted is now wrong again, and it now carries a
description asserting it as fact.

> **Mark recovered tokens as unverified in `$description` at the moment you recover
> them**, and treat that mark as a work queue. A recovered token that reads
> `restored with the original values` is a claim about provenance dressed as a
> claim about correctness — the two look identical six weeks later, and the second
> is the one people act on.

**Read the errors together before fixing them one by one.** Two of those tokens gave
312 and 719 where the code gives 336 and 743 — that is `336 − 24` and `743 − 24`,
the same gutter pair subtracted twice in both. One systematic mistake, not two
independent slips, and knowing which it is tells you whether to check the other
five. The pattern across a set of wrong values is worth more than any single
correction.

**A dead collection resolves too, and it can have a live namesake.** The
deleted-still-bound pattern has a level above the variable: a *collection* absent
from `getLocalVariableCollectionsAsync` can still be returned by
`getVariableCollectionByIdAsync`, with `remote: false` — deleted, not remote — and
the variables inside it still resolve for every node and every explicit mode
pointing at it. So the tempting a-priori argument, *a deleted collection has no
variables, therefore nothing can resolve through it*, is **false**; on one file it
would have caused a bad write, and the thing that stopped it was a guard that
resolved the values first (below). Worse, the file also held a **live collection
with the same name**, so the picker showed one `Theme` and 17 components pinned to
the other. Check membership with `collection.variableIds` *and* resolve the id —
they answer different questions, and the second is the one that finds this.

> **Make the destructive script prove its own precondition, then let it abort.**
> `use_figma` is atomic, so a `throw` applies nothing: enumerate the bindings, count
> the ones that resolve through the thing you are about to strip, and throw if the
> count is not zero. This is strictly better than checking by hand first, because
> the check and the write can never drift apart. On the run above it fired on
> exactly one node of five and the other four went through unchanged — and the
> node it saved turned out to be where two long-parked backlog items had been
> living all along.

> **A guard that is too strict costs as much as one that is too permissive, and it
> costs it more quietly.** The precondition above is only useful if it encodes the
> question you actually mean. A clipping guard written as *"does any child overflow its
> parent"* aborted on a family where a handle legitimately overflows by 2px and
> clipping was **already off** — nothing was at risk, and the abort read as a real
> finding. The question that mattered was narrower: *would turning clipping off
> **reveal** something that is hidden right now* — which only concerns nodes that
> currently clip. A guard states a hypothesis; write down the sentence first and check
> that the code is that sentence, because a false abort sends you investigating the
> file instead of the script.

Either way, do it **before** any large repointing pass, or you repoint the same
nodes twice. And when rebinding, pick the target by *role*, not by value alone:
a value index will happily offer six candidates that resolve identically
(`#1A1C1E` matched `neutral/10`, `text/default`, `feedback/label/warning`,
`info/icon/default` and two more) and only one of them is what the node meant.

⚠ **Some of them are not yours to fix.** A deleted-still-bound can arrive from a
**published library**: on the same file the last stubborn bindings sat on `Vector`
nodes inside icon instances whose main was **remote** — the icon library, published
out of this very file, carries a binding to a variable that was later deleted here.
No amount of work in the consuming file removes it, and every new icon instance
brings it back. Before reporting a residue as failure, resolve the instance's main
and check `remote`: the fix belongs in the other file, and saying so is the result.

## 10. Accessibility, on both sides

Contrast is typically verified in code and **never in the Figma file** — which is
backwards, since Figma is where the pair is chosen. Checking it there costs
seconds and moves the finding from "design conversation" to "typo".

- Declare the background/foreground pairs **once** and feed the same list to both
  checkers; **diff the two lists in CI**, or one side is quietly checking fewer.
- Check every mode. Light passes and dark fails is the usual shape.
- An unresolved pair is a finding, not a skip. An alpha surface is *not
  statically verifiable* — report it rather than producing a confident number.
- The alpha-surface trap (`bg-primary/10` + `text-primary`) defeats every
  checker on both sides. The fix is a real container pair — and in Figma the
  workaround exists because a bound paint cannot also carry a tint (§6).

Behaviour — focus, keyboard, names and roles, reduced motion — needs a browser
pass; `design:accessibility-review` covers it.
→ [accessibility.md](references/accessibility.md)

## 11. From detecting drift to preventing it

Everything above *detects* divergence. A token pipeline *prevents* it: one
generated DTCG file, applied into Figma, and a CI step that regenerates and
diffs. That is the step that turns "aligned today" into "cannot diverge".

Before building it, enumerate what the round-trip loses — Figma floats carry no
unit, DTCG has no mode concept, composites are styles rather than variables — and
decide per line whether to record it or refuse it. **Refuse rather than
approximate.** → [dtcg-pipeline.md](references/dtcg-pipeline.md)

Two of the three programs ship here and run today, before any pipeline exists:
`CENSUS="dtcg"` is the audit read (Figma → DTCG, one mode per run, refusing the
cross-file aliases DTCG cannot express) and
[assets/dtcg-verify.mjs](assets/dtcg-verify.mjs) is the gate. Only `apply` is
per-project, because it writes to a specific file.

**Run the verify before building anything else** — it takes a minute and it tells
you which class you are in. It also **indexes by value, not only by name**, which
is the only way to see the two classes a name diff is blind to: a shared value
under different words, and an ordinal that means different things on each side.
On a real pair it reported `ultramarine-blue/25 ≡ $color_primary_20` and 19 more,
while the name diff reported zero matches at all.

## 12. Keeping the code side from regressing

Propagating a change once is worth little if the debt regrows on the code side.
That is a skill of its own — **`design-system-code`** — covering token tiers in
code, the ratchet/perimeter/clean-list/hard-rule model, and the guards that
enforce them. Three things worth knowing from here:

- **Do not put a large legacy pattern in a zero-tolerance perimeter.** Zero
  tolerance is for things with an immediate correct replacement; everything else
  goes on a ratchet, or the build is red and the guard gets disabled.
- **A guard asserting a literal class string will break** when you snap spacing
  or rename a scale. Fix the assertion only after checking whether the literal
  *is* the invariant — often it is not.
- **Count detached instances.** They are the main drift vector and the easiest to
  miss, because nothing about them looks wrong.
- **After introducing an intermediate carrier, re-verify the tier contract.**
  Moving typography from nodes onto styles removed the tier skip *on the nodes* and
  reintroduced it *through the styles*, because the styles bound primitives: one
  tier-skip count went from double digits to thousands. **A new carrier inherits
  its own level, not the level of the things it replaced.** An upstream fix can
  reopen a downstream defect you had closed, and only re-running the contract
  shows it.
- **A coverage claim is only true for the carrier you looked at.** "Zero
  references to non-local variables" was true of the nodes and false of the
  styles in the same file. Every census output should name the carriers it
  covered — `figma-census.js` reports `carriersCovered` and
  `carriersNotCovered`.
- **Count deleted-but-still-bound variables**, which are the sibling and are
  worse. A deleted variable still resolves by id and stays bound to every node
  that used it, while being absent from `getLocalVariablesAsync()` *and* from
  every `collection.variableIds` — so no picker can reach it and nobody can fix
  it by accident. Ask `collection.variableIds` for membership, not the local
  variable list: the two answer different questions, and conflating them files a
  live finding under "remote library", where nobody reads it.
  `figma-census.js` reports these as `variableHealth.deletedStillBound`.
- **Check the props the templates *read* against the props the components
  *declare*.** Neither `figma connect parse` nor `tsc` compares the two: a template
  that calls `getBoolean('Has Icon')` on a component which lost that property months
  ago type-checks, parses and returns `undefined` at runtime. The check is mechanical
  — dump `componentPropertyDefinitions` for every node id cited by a template, diff
  against the property names each template reads — and it found a live defect the
  first time it ran. Note its blind spot, which is one level down: it verifies that a
  property *exists*, never that every **value** of an enum is mapped, and an unmapped
  variant value is the same `undefined` with no diagnostic at all.
- ⚠ **But a check that compares code against a snapshot of the design file ages with
  the snapshot.** The dump above is a file, and the moment you add a property in
  Figma the check starts reporting a false positive against your own new work — which
  reads exactly like a real defect, complete with a node id. Regenerate the snapshot
  **in the same commit** as any Figma property change, and make the check state the
  date of the dump it is reading, or its first credible-looking failure will be spent
  investigating the file.
- **The Figma name describes; the Code Connect `id` references.** Renaming a
  component to follow the code is right, and the reflex to rename its template `id`
  to match is wrong: other templates resolve it by that string
  (`findConnectedInstance('building-blocks-advantage')`), and
  `findConnectedInstance` returns a **truthy ErrorHandle** on failure rather than
  `null` — so the breakage renders as odd output, not as an error. Change the name,
  keep the id, and say why in the file header. An identifier whose only job is to be
  pointed at has no obligation to be descriptive.

## 13. Reference docs

| Doc | When |
|---|---|
| [assets/figma-census.js](assets/figma-census.js) | **Start here for token, page, graph, board or DTCG audits.** Five modes (`file` / `page` / `graph` / `board` / `dtcg`). Paste into `use_figma`, set `CENSUS` and `PAGE_ID`, run |
| [assets/figma-library-census.js](assets/figma-library-census.js) | Library-surface gate kept separate so each script stays below the `use_figma` 50,000-character input limit. Set `PAGE_ID`, optional `ROOT_NODE_ID` and expectations, then run |
| [assets/merge-component-graph.mjs](assets/merge-component-graph.mjs) | After running `CENSUS="graph"` on **every** page. Unions the per-page graphs, then reports orphans, ghost mains, cycles and upward nesting — none of which mean anything per page. Node, no dependencies |
| [assets/dtcg-verify.mjs](assets/dtcg-verify.mjs) | The pipeline's CI gate. Diffs a DTCG export against the code's own token file (`.json` / `.scss` / `.css`) and separates the four divergence classes. Node, no dependencies |
| [component-tiers.md](references/component-tiers.md) | The component ladder, the consume-only-downward rule, tier marking, bottom-up creation order, the dependency-graph census, parity with the code ladder |
| [template-composition.md](references/template-composition.md) | The layout token tier, binding layout grids to variables, the assembly procedure that yields instances, why it fails, the acceptance gate |
| **[board-hygiene.md](references/board-hygiene.md)** | **Run before declaring any round done.** The ten-point tidy gate at section *and* page level, the margin measurement that doubles as an overflow detector, normalise-then-reflow, uniform backgrounds, empty sections, and why none of it is cosmetic |
| [framework-map.md](references/framework-map.md) | Where tokens live per framework (Tailwind v3/v4, Bootstrap, MUI, plain CSS, CSS-in-JS), the breakpoint cross-reference, and each one's characteristic friction with Figma |
| [token-architecture.md](references/token-architecture.md) | Tiers, the naming taxonomy, theming, typography and motion semantics, text styles vs variables, Figma plan limits, DTCG conformance, governance |
| [verification.md](references/verification.md) | Geometry-signature probes, before/after via stash, overflow and clipping detection, proving a zero-shift refactor. Pair it with the screenshot-dimension cross-check in §1 — the geometry API can agree with itself and still disagree with the render |
| [census-recipes.md](references/census-recipes.md) | Ready-made read-only `use_figma` scripts: off-grid spacing, tier-skipping bindings, detached instances, token inventory, shell audit |
| [component-parity.md](references/component-parity.md) | Variant/prop parity, the override census, detached-instance and instance:frame ratios, reading the combined report |
| [library-surface.md](references/library-surface.md) | Target lock; Public vs Internal and tier separation; Assets-panel naming; documentation lanes; annotation policy; safe mutation order; code-backed interactions, states, slots and responsive behaviour |
| [slots.md](references/slots.md) | **Read before offering a slot as an option.** What a slot costs (it replaces a component property, it does not join it), mode vs slot vs variant, `SlotSettings` and its non-enforcing constraints, the slot ⇄ `children` parity mapping |
| [benchmarks.md](references/benchmarks.md) | Measured numbers from real files — the official Material 3 kit, a stale community fork, a production system — to situate a census result instead of guessing |
| [api-coverage.md](references/api-coverage.md) | Audit of the Plugin API against what `figma-use` surfaces: `figma.mixed`, styles as a second token carrier, `skipInvisibleInstanceChildren`, version checkpoints, the Dev Mode surface, publish status |
| [accessibility.md](references/accessibility.md) | Contrast on token pairs in Figma per mode, the alpha-surface trap, target size, what static checking cannot reach |
| [dtcg-pipeline.md](references/dtcg-pipeline.md) | Generate / apply / verify, the lossy mappings to decide up front, composites, build-vs-buy |

**Related skills**: `design-system-code` for the code side of the same contract;
`figma-generate-library` for building the Figma system; `figma-use` for Plugin
API mechanics; `figma-code-connect` for the mapping that makes parity exact.
