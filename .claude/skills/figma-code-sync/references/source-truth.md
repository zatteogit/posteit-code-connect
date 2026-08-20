# Measuring the source of truth, and censuses that under-report in silence

Read this before measuring the code side (rendered pages, CSS, JS) or before
trusting any census count. Every rule here replaced a wrong conclusion on a
real file.

Contents:

- [1. Measurement rules for the rendered DOM](#1-measurement-rules-for-the-rendered-dom)
- [2. Census rules that under-report in silence](#2-census-rules-that-under-report-in-silence)
- [3. Reading the numbers you collected](#3-reading-the-numbers-you-collected)

## 1. Measurement rules for the rendered DOM

- **A reading equal to the start value may be frame zero of a CSS
  transition.** Intermediate values are all plausible. Wait out the declared
  duration, or ask the engine directly: CDP `CSS.getMatchedStylesForNode`
  returns the matched rules in cascade order, pseudo-classes included, and is
  immune to transitions and specificity arithmetic. (An id starting with a
  digit is not a valid selector — use `[id="…"]`; the failure reads like a CDP
  fault.)
- **An empty specific rule is not the absence of a rule** — it is the absence
  of a *specialisation*. The value may arrive from a more generic selector
  further up. Reading the specific selector and finding it empty is the shape
  of evidence most often mistaken for "the code does not do this".
- **Measure every element alone.** Sibling rules (`.a + .b`) make a two-up
  comparison attribute a positional effect to the element itself. The control
  costs one line: invert the order and see whether the difference follows the
  position.
- **Never swallow probe errors.** A `.catch(() => {})` turns "server down" or
  "page name typo" into a clean, plausible `0` — indistinguishable from a real
  absence. Count and print the failures (`0 of 54`), and **discover the corpus
  from the filesystem, never from a hand-typed list**.
- **Three writers race: stylesheet, JS inline styles, `!important`.** JS can
  rewrite styles inline on every tick, and a vendor `!important` can win them
  back. Reading any one layer gives a confident wrong answer; only
  `getComputedStyle` after the scripts have run settles it. Hover needs a real
  `page.hover()` plus a positive control — `forcePseudoState` covers `:focus`,
  not `:hover`, and a "does not exist" obtained with a tool that activated
  nothing is not a proof.
- **`backgroundColor` is `transparent` when the paint is a gradient** — the
  fill lives in `backgroundImage`. A colour census reading one property drops
  every gradient and reports the absence as fact. Read both, always.
- **A class in the CSS is not an element in the DOM.** Rules can exist —
  radius, max-width, media queries — for markup nothing ever creates.
  `querySelector` before modelling anything found only in the stylesheet.
- **Dead rules must not be modelled.** A selector no page markup matches
  renders nothing (e.g. styling `s` where pages use `<del>`: the UA default
  wins). The same class of error hides behind commented-out markup, hidden-*
  utilities and includes no page includes. What renders is what exists;
  `getComputedStyle` on the real element separates CSS fiction from rendered
  fact in one call.
- **Below the fold, measure only after scrolling and waiting for load.** A
  lazy image never brought into the viewport has no height, and the probe
  still returns a plausible number from the DOM. **Two measures that agree do
  not validate each other if they share the probe.**
- **`scrollIntoView()` scrolls every scrollable ancestor**, and
  `overflow:hidden` is scrollable programmatically — leaving inner containers
  scrolled and every offset shifted. `window.scrollTo(0,0)` is not enough:
  reset `scrollLeft`/`scrollTop` on **every** node before reading `x`/`y`.
  Widths stay true; positions do not.
- **`x`/`y` from the DOM are valid only if the page does not scroll** — a page
  overflowing horizontally at small widths reports negative offsets that
  invite false structural conclusions.
- **Ink-to-ink beats box-to-box** when the two sides draw different artwork:
  comparing a glyph's box to an icon's box compares two paddings. Segment the
  element screenshot (`deviceScaleFactor: 4`) into runs of non-background
  columns to get real extents, gaps and pitches. ~Thirty lines of scripting,
  and it answers what no property census can.
- **What you see may be the element's shadow, not the element.** Transparent
  pseudo-elements whose only render is an unblurred `box-shadow` draw a solid
  copy elsewhere: reading the element's numbers describes a figure that is not
  there. Screenshot + pixel sampling close it; derived geometry does not.
- **A transition makes you measure one frame; a two-value comparison of
  downscaled PNGs invents differences** (and hides colour ones — a downscaled
  export is not a colour measurement; sample at full size). The visual pass
  chooses *where* to measure; it never delivers the verdict.

## 2. Census rules that under-report in silence

- **A census rule that filters candidates by an assumption about their shape
  under-reports silently.** A first-token read files `md-lg` under `md` (use a
  membership test, not a prefix test); a "classes contain hyphens" extractor
  drops `.media`, `.table`, `.lever` and reports six correct families as
  unanchored. Both return clean, plausible, *smaller* numbers — no error, no
  warning. Use structural signals (the leading `.`, the `class="…"`
  attribute), never the word's shape. Countermeasure: **run the extractor
  against rows whose answer you already know**, and make any dropping rule
  report *what it dropped*.
- **A regex over a free-text note must be cross-checked against the structured
  data in the same row.** Prose is evidence about one thing said loosely;
  where prose and columns disagree, the columns win — and the rule needs the
  conjunction (dead **only if** also no production markup).
- **When a component is in the wrong place, the clue is the name of the
  place.** Containers outlive what they were named for. Cheap census: group
  components by name prefix and report families spanning more than one page or
  parent frame.
- **A description generator is also a census** — make it *compare* the value
  against the role the name claims instead of printing it, and the
  documentation pass doubles as the defect-finding pass. Keep the count
  honest: "N documented" is not "N correct".
- **A CSS-only census cannot condemn a widget as "invented".** Custom-looking
  parts may be drawn by extra markup plus JS sizing rather than the class's
  own CSS. Read the include markup and the JS before the verdict
  (`querySelector` on the widget's wrapper is the cheapest tell).
- **Divergences written inside code-mapping templates are a real backlog.**
  Some defects are visible only from the code side: a template that resolves
  four of a component's five rows emits nothing for the fifth, and no
  Figma-side verification can see it.

## 3. Reading the numbers you collected

- **Index by value, not only by name.** When a diagnosis's arithmetic checks
  out, verify the locus: ask *who else carries this number* before writing the
  fix — one systematic root cause beats N local slips, and the value index
  finds the siblings.
- **Counterweight: the value index says *where* a number lives, never
  *why*.** A constant difference between two token families is as much the
  signature of a deliberate platform workaround (e.g. Figma has no negative
  margins, so a grid family carries each column both with and without its
  gutter — the with-gutter number is the composable one, deeper nestings must
  be *computed*) as of a systematic error. Before calling a regularity drift,
  look for the constraint that would produce it on purpose — and if the token
  descriptions do not record the rationale, the first defect to fix is the
  documentation.
- **The cheapest decisive evidence is a number absent from the rendered
  DOM.** Measure many widths on production pages: a value the code never
  renders anywhere is a verdict; a value that appears once may be a
  coincidence.
- **Read a set of wrong values together before fixing them one by one.** Two
  values off by the same constant are one systematic mistake, not two slips —
  and knowing which tells you whether to check the rest of the set.
- **An inconsistency between siblings is a stronger signal than any absolute
  value** — two nodes identical by contract that differ in one property need
  no external reference to be judged, and the platform's own conventions
  (e.g. CSS `border-box`) often say which one is right.
- **A commented-out rule describes a state the code does not render** — a
  Figma state modelled from it is an invented state, not a wrong value. When
  what is commented out is a **layout** rule the cost is a whole structure, not
  a value: a `display:flex` + `align-items:center` pair sitting inside `/* */`
  left the block a plain block with an absolutely-positioned icon, and the
  design file modelled the flex row nobody renders. Grep for the selector, then
  check whether the match is inside a comment.
- **A transparent border is still a border.** Framework defaults declare things
  like `border: 1px solid transparent` and the project colours one side: all
  four still occupy box, so the child is 2px narrower and 1px inset on each
  axis. Nothing in the parent's rendered colour says so — the evidence is the
  **child's** measured box against the parent's.
- **Alignment is often inherited, not declared.** `text-align` on an ancestor
  centres inline children that carry no alignment class of their own, so a pass
  that classifies by class name misses exactly the inherited cases. Measure the
  rendered offset (ink left vs ink right inside the content box) and classify
  from that.
- **HTML collapses runs of whitespace; a design tool does not.** Two spaces in
  the markup render as one and copy across as two. The class is invisible to
  every geometry gate on a hugging text and shows as a wrong gap in the image
  diff.
- **When two assets of the same family behave differently, compare their native
  dimensions before reading the CSS.** A rule like `img { width: 310px }` is a
  no-op on the asset that is natively 310 wide and a 2px stretch on its sibling
  at 308 — same rule, same family, one visibly off. The design file that stores
  each asset at its natural size is wrong for the second one only.
