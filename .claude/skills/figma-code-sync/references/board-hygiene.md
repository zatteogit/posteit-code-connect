# Board hygiene: the tidy-up that never happens

The step everyone skips, including me, every time — because the write "worked"
and the census was green. A file can pass every token, tier and geometry check
and still be the thing a designer opens and calls a mess. This is the checklist
that turns "tidy" from taste into arithmetic.

Run it **before declaring any round of work done**, not at the end of a session.

---

## 0. Why it is not cosmetic

Three reasons it earns its place next to the correctness checks:

- **A canvas is not auto-layout.** Any write that changes a size changes the
  layout *around* it, and neighbours do not move out of the way. Growing four
  preview columns from a fixed height to `HUG` on one file pushed them straight
  through the row of components below — six overlapping pairs, invisible to every
  per-node census.
- **The disorder hides real defects.** A component sitting outside its section
  and a component sticking *out* of its section are the same measurement, and
  both mean something is wrong that nobody has looked at. One stray component was
  found at `x: 15887, y: -80` — off the edge of everything — by this check and by
  nothing else.
- **Nobody trusts a board they cannot read.** A library is consulted, not just
  executed. An unexplained lane of superseded components reads as live material
  to everyone but its author.

---

## 1. The gate, at two levels

The half that gets forgotten is the **page** level: the section you were editing
looks fine from inside it.

### Inside a section

| # | Check | Fails when |
|---|---|---|
| 1 | **No overlapping sibling pairs** | two children intersect |
| 2 | **Nothing outside the parent's bounds** | a child's extent exceeds the section, or is negative |
| 3 | **Uniform margin** on all four sides | the content box is not inset by the same amount everywhere |
| 4 | **No empty sections** | a section with zero children is leftover scaffolding |

### On the page

| # | Check | Fails when |
|---|---|---|
| 5 | **Origin at `(0,0)`** | the first section starts elsewhere — the page opens on emptiness |
| 6 | **One row, all at `y=0`** | a section was resized and left below the row |
| 7 | **Constant gutter** between sections | the set of gaps has more than one value |
| 8 | **Nothing loose at top level** | a child is not a SECTION |
| 9 | **Declared order** | not alphabetical (mirroring the Assets panel), or not the documented exception |
| 10 | **Uniform backgrounds** | more than one fill value where the intent is one |

All ten are arithmetic over `x / y / width / height / fills`. None needs a
screenshot, and none is a matter of opinion.

---

## 2. The measurement that catches two defects at once

**A section's inner margin, computed per side, is also the overflow detector** —
because an overflow is a *negative* margin. One pass gives both.

```js
const k = section.children;
const minX = Math.min(...k.map(c => c.x)),  minY = Math.min(...k.map(c => c.y));
const maxX = Math.max(...k.map(c => c.x + c.width));
const maxY = Math.max(...k.map(c => c.y + c.height));

// [top, right, bottom, left] — CSS order, so it reads like padding
const margin = [minY, section.width - maxX, section.height - maxY, minX];
```

- all four equal → uniform;
- any value negative → **a component is sticking out of its section**;
- values differing → the inconsistency to normalise.

On one real file this single line, run across 8 pages, found **six overflows**
(−177, −84, −40, −16, −9, −1) and **six different margin conventions in use at
once** (0, 40, 64, 80, 100, 120, 160). The −1 and −9 are the interesting ones:
nobody would ever spot them by eye, and they are still components hanging off
the edge of their container.

---

## 3. Normalising: one operation fixes both

Shift the content so the minimum is the target margin, then resize the section to
the content plus that margin. Overflow disappears as a side effect, because a
negative margin becomes the target like any other.

```js
const M = 80;
const dx = M - minX, dy = M - minY;
for (const c of k) { c.x += dx; c.y += dy; }
section.resizeWithoutConstraints(maxX + dx + M, maxY + dy + M);
```

**Order matters at the page level: normalise every section first, then re-lay the
row.** Normalising changes section widths, so a row laid out before it has the
wrong gutters. Doing it the other way round means doing it twice.

```js
let x = 0;
for (const s of sectionsInDeclaredOrder) { s.x = x; s.y = 0; x += s.width + GUTTER; }
```

### Choosing the margin

Pick the value that belongs to the file's own spacing scale rather than the most
popular one. On a file split evenly between 80 and 100, **80 won because the
scale is 8-based** (`spacing/1` = 8, `spacing/2` = 16) and 100 is not on it. That
is an argument; "there were twelve of each" is not.

Write the chosen numbers down — margin, gutter, order rule — or the next session
invents its own and the census reports six conventions again.

---

## 4. Uniformity of the things that are not geometry

**Backgrounds.** Collect the fill of every section and count distinct values. Two
kinds of finding come out:

- **a missing fill** (`fills: []`) where every sibling has one — always a defect,
  always safe to fix;
- **two values one step apart** — `#eeeeee` and `#ededed` on the same page,
  indistinguishable to the eye and different to every tool. This is the specimen
  of the whole category: nobody chose it, nobody can see it, and it is still
  wrong. Unify to the value the rest of the file already uses.

**Do not flatten a deliberate difference.** A grey backdrop under a family of
white components is doing a job — white cards on white are invisible. The test is
whether the difference *carries information*. If it does, keep it and write down
why; if it does not, it is drift. Say which of the two you concluded, so the next
reader is not left guessing.

---

## 4-bis. The half-empty showcase: what a recategorisation leaves behind

The margin check in §2 measures the *bounding box* of a section's content, so it
passes happily on a board that is visibly half empty — the content reaches all
four edges, it just does not fill the middle. On one file a section measured
6391 × 7492 with a **95% area coverage by its immediate child**, and read as
half blank to anyone who opened it.

The emptiness was two levels down: a showcase row of seven columns, of which
**three contained nothing but a heading** — 1122px wide each, 36px tall, next to a
sibling 7172px tall. They were the titles left behind when the components under
them were **recategorised onto another page** months earlier. The move was even
recorded in the project's own log; the headings were not part of the move.

> **A container whose only child is a label is a container whose content went
> somewhere else.** Look for it after any reorganisation that moves components
> between pages or sections — that is the operation that creates them, and the
> component census does not see them because they contain no components.

Detector, and it has to be narrow:

```js
// una colonna di vetrina alta una frazione delle sorelle, e dentro solo testo
for (const row of page.findAllWithCriteria({types:['FRAME']})) {
  if (row.layoutMode !== 'HORIZONTAL' || row.children.length < 3) continue
  const maxH = Math.max(...row.children.map(c => c.height))
  for (const col of row.children)
    if (col.height < maxH * 0.2 && col.children.length &&
        col.children.every(g => g.type === 'TEXT')) report(col)
}
```

⚠ **The obvious version of this detector is useless.** "Any frame wider than
300px whose children are all TEXT" returned ~70 hits on one page, of which
**every single one was a legitimate message body** — a text frame inside the
component being showcased. The signal is not "contains only text", it is
**"is a peer of tall siblings and is not"**. Without the height comparison you
get a list nobody will read, and the three real ones drown in it.

Two corollaries worth keeping:

- **Area coverage is not an emptiness test.** "95% full" was true and useless,
  because it measured the immediate child. Emptiness lives at the level where the
  layout actually distributes space.
- **Removing the three shrank the section from 6391 to 2905** — the fix is its
  own proof, and it is the kind of number to quote in the report.

## 5. Things that belong to hygiene but are not measurements

- **Auto-layout is the default.** A frame with `layoutMode: "NONE"` holds its
  children at coordinates that were true for one content length and nothing
  maintains them afterwards. Decorative layers and floating buttons belong in
  `layoutPositioning: 'ABSOLUTE'` **inside** an auto-layout parent — that is not
  an exception to the rule, it is how the rule is applied. Where two siblings need
  different insets, that is a missing wrapper, not a reason to give up.
  (Trap: setting `primaryAxisSizingMode = 'FIXED'` during the conversion freezes
  the *transient* hugged size — set padding, gap and absolute children first, and
  restore the explicit size last. See SKILL §6a.)
- **Never resurrect a ghost to tidy it.** Re-anchoring a `parent: null` main onto
  the canvas makes writes behave, which is why it is tempting, and it puts back on
  the board a component that was removed on purpose. Migrate the instances
  (`swapComponent` onto the live component) and the ghost dies of having no
  references. Rebuild properly if it is genuinely still needed.
- **Label a lane that holds things on their way out** — or delete them. An
  unexplained row of superseded components is worse than no row.
- **Delete empty sections.** They are scaffolding someone left standing.

---

## 6. The report

State the coverage, not just the result: *which* pages you gated. "All pages are
tidy" is a claim about the pages you measured, and the one you skipped is where
the mess is. The same discipline as `carriersCovered` for censuses (SKILL §12).

A closing report that is worth reading looks like:

> 8 pages gated. Origin `(0,0)` and single row on all 8; margins normalised to 80
> (were 0/40/64/80/100/120/160); **6 overflows fixed** (−177 … −1); 1 loose
> component re-homed; 1 empty section removed; 1 missing fill and 1 near-duplicate
> grey unified. Gutter 200 everywhere, zero overlaps, zero loose material.
