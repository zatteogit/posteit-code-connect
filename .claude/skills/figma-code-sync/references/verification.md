# Verification — proving a change did what you claim

The goal is always the same: replace "it looks right" with a number that a
reviewer could reproduce.

## Before the change: leave yourself a way back

One call, and it turns a risky bulk edit into a revertible one. Do it before
every migration wave, with the census numbers in the description — so the
version-history entry says what was true when you took it.

```js
await figma.saveVersionHistoryAsync(
  "Before spacing snap — wave 3",
  "off-grid 412 → target 0; 61 boards touched"
)
```

Nothing in `figma-use` suggests this, and it is the cheapest safety net available
on the Figma side. The code-side equivalent is the `git stash` pair below.

## Geometry signature (the workhorse)

Capture the position of every element that renders text, before and after a
change. Text elements are the right probe because they are what moves when
spacing, sizing or wrapping changes, and they are stable to identify by content.

Run this **in the running app** (browser) when validating a code change, and via
`use_figma` when validating a Figma change.

### In the browser

```js
// Reset scroll first: getBoundingClientRect is viewport-relative, so a
// scrolled page produces a huge fake delta and hides the real one.
window.__sigOf = function () {
  document.querySelectorAll('*').forEach(e => { if (e.scrollTop) e.scrollTop = 0 })
  const sig = []
  document.querySelectorAll('body *').forEach(el => {
    const t = [...el.childNodes].filter(n => n.nodeType === 3)
      .map(n => n.textContent.trim()).join('').slice(0, 24)
    if (!t) return
    const r = el.getBoundingClientRect()
    if (!r.width && !r.height) return
    sig.push(`${t}|${Math.round(r.x)}|${Math.round(r.y)}|${Math.round(r.width)}|${Math.round(r.height)}`)
  })
  return sig
}
```

Store the baseline in `localStorage` so it survives the reload after you change
the code, then diff by matching on the text key and comparing coordinates.
Report: elements moved, max ΔY, elements missing, new clipping.

**Interpreting it:**
- `mancanti > 0` — an element disappeared. Always a regression; investigate.
- `nuoviClip > 0` — new truncation. Always a regression.
- `mossi` large but `maxDy` small — a uniform shift. Usually the intended
  loosening/tightening, not a reflow.
- `maxDy` large on a long page — expected if the change adds height; compare
  against the page length, not against zero.

### Before/after without a second branch

```bash
git stash push -- <paths>   # measure "before"
git stash pop               # measure "after"
```

Capture the "after" first (you are already there), then stash, reload, capture
"before". Fewer reloads, and you cannot forget to restore.

## Take the signature even when the delta looks imperceptible

The temptation is to skip it for a change of a fraction of a pixel. **Auto-layout
does not accumulate proportionally to the single delta**: a line-height change of
0.4px per line came out as ~4px on the container holding ten of them, which is
visible, and which a per-node check would have called negligible ten times in a
row. The unit of judgement is the container, not the property — so measure the
container.

## Proving a zero-shift refactor

For refactors that must change *nothing* visually — renaming a scale, replacing
`h-4 w-4` with a named utility, extracting a component — the bar is exact
equality, not "looks the same".

Use a tally rather than a per-element diff, so the proof is one line:

```js
const t = {}
document.querySelectorAll('svg').forEach(s => {
  const r = s.getBoundingClientRect()
  const k = `${Math.round(r.width)}x${Math.round(r.height)}`
  t[k] = (t[k] || 0) + 1
})
```

Identical tally before and after = proof. Do it on several screens; one screen
can miss the case you changed.

## Overflow and clipping

```js
// A node overflows if it exceeds a parent that actually clips.
// Exclude nodes whose truncation is intentional.
const clipped = [...document.querySelectorAll('body *')].filter(e => {
  const cs = getComputedStyle(e)
  if (cs.overflow === 'visible' && cs.overflowX === 'visible') return false
  if (/truncate|line-clamp|overflow-/.test((e.className || '').toString())) return false
  return e.clientWidth > 0 &&
    (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1)
})
```

In Figma the equivalent walks the tree comparing `child.y + child.height` against
`parent.height` where `parent.clipsContent`. Run it **twice**: fixing inner
containers pushes the overflow up to their parents.

**Before resizing anything, check the ratio.** A container that needs to be four
times taller is not overflowing — it is a deliberate crop (`clipsContent` used to
show a slice of a component). Look at it before you "fix" it.

## SVG box vs glyph

When separating an icon's layout box from its drawn size (box on the grid, glyph
at its optical size), verify the glyph is *rendered* smaller and not *clipped*:

```js
const cs = getComputedStyle(svg)
const contentBox = parseFloat(cs.width) - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
const bbox = svg.getBBox()          // in viewBox units
// bbox must stay inside the viewBox; contentBox is the rendered size
```

`box-sizing: border-box` is required, or padding adds to the box instead of
insetting the glyph.

## The rendered-image gate

A geometry signature proves the boxes match. It cannot see a wrong colour, a
wrong asset, an underline 2px low, or content pinned to the wrong end of a
container that happens to be the right size. For those, render both sides at
**scale 1** and diff them in blocks. Everything below is about not being lied
to by the render itself.

**A screenshot API can serve you a cached render.** Two different asset URLs
returned the same image while the file had already changed, and the tell was a
metric identical *to the digit* — same lit-block count, same regions, same
sums. The natural reading ("my change didn't land") is the opposite of the
truth, and acting on it undoes correct work. Force a fresh render by changing
the request: a different `maxDimension` is enough.

**But ask for one LARGER than natural, never smaller.** A cap below the node's
natural size rescales the whole page — 16253 requested on 16254 natural moved
every glyph by a sub-pixel and the diff went *up* while the file was getting
closer. A cap above natural does not enlarge, so it is the safe way to bust the
cache. Read `original_width`/`original_height` from the response and compare
with the returned `width`/`height`: if they differ, the image is scaled and is
not a scale-1 gate.

**The check that discriminates is a sliding-offset comparison**, not a total.
Sample a band of rows on both sides at offsets `-10…+10` and sum the absolute
difference: a clean minimum at `dy = 0` says the two sides are aligned; a
minimum elsewhere gives you the offset in pixels, for free, before you open a
single node.

```python
def diff(dy):                       # kit rows vs render rows, shifted by dy
    return sum(abs(a - b)
               for y in range(y0, y1, 4) for x in range(x0, x1, 4)
               for a, b in zip(kit[x, y], fig[x, y + dy]))
```

**Rank regions by the SUM of the difference, not by area.** A wide faint band is
antialiasing; a small saturated one is a defect. And the percentage of lit blocks
is not a score: it is not comparable between pages of different density — a
text-heavy page lights every antialiased glyph. It says *where* to look.

**A thin band under a line of text is not automatically antialiasing.** It is
also exactly what a wrong underline offset looks like, and the box measures
identical to the hundredth either way.

## Rounding a value you just wrote

When a pass computes values from a measurement they come out as `15.99`, not
`16`. Rounding them afterwards is right — but **target the list of nodes you
just touched, not a predicate on the value**. A guard written as
`abs(padding - 15.99) < 0.05` also matched a node that legitimately held `16`,
and changed its other padding: 8px lost on a screen that was already at zero,
and every element below it shifted, which then showed up as twenty false
"element 8px too high" in the next verification.

The cheap protection is that the height gate catches it in one line — a total
that moves by exactly `-8.0002` is not a rounding artefact. Run it after every
pass, not at the end of the session.

## When the gate reads a number that is true and not yet final

A page-level gate reads the page frame. A change deep inside a shared component
reflows its consumers, but the *frame's* box is not necessarily recomputed at
that moment: the gate returns the old number, and it is not wrong — it is
reading a layout that has not settled. Two calls later the same frame reads
something else, and the natural conclusion ("someone else edited the file") is
false.

The signature is three different readings of the same node with no write in
between. A 1px padding added to a component with ~200 instances reported an
unchanged total immediately, then moved one page by 400px once the tree was
touched again.

**Force the recompute before you read**: walk two levels into every frame and
read a descendant's box, then read the frames. Two settled readings that agree
are the proof; one is not. And when a shared-component pass is involved, treat
the gate immediately after it as provisional until you have re-read.

**A correction can be right and still move a page away from the target.** Do not
undo it on that evidence alone — measure the alternative. Here removing the
padding moved the page 400px *further* from the reference, which is what settled
that the padding stays and the page goes back on the work list.

## What not to do

- **Do not measure with a scrolled viewport.** It is the most common way to get a
  meaningless delta.
- **Do not compare screenshots by eye at reduced scale.** Downscaling hides 2px
  differences and invents others.
- **Do not trust a tool result over a measurement.** A write API can report
  success and change nothing (see the `maxWidth` trap). The census is the truth.
- **Do not read a metric identical to the digit as "nothing changed".** It is
  equally the signature of a stale render, a stale dump, or a probe measuring
  the wrong object. Two readings that agree validate each other only if they do
  not share the instrument.
