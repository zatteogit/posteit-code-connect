# Plugin API traps that cost real time

Read this before writing any `use_figma` script that mutates a file, and
consult the relevant table whenever a write "worked" but the result looks
wrong. Not covered by `figma-use` or `figma-generate-library`, which document
these calls as if they always work.

Contents:

- [The split that matters](#the-split-that-matters)
- [1. Succeeds and lies — verify in a separate call](#1-succeeds-and-lies--verify-in-a-separate-call)
- [2. Fails loudly — read the error, fix, retry](#2-fails-loudly--read-the-error-fix-retry)
- [3. Field notes that soften or extend the tables](#3-field-notes-that-soften-or-extend-the-tables)
- [4. What "one call" actually means](#4-what-one-call-actually-means)
- [5. Turning a main component back into a frame](#5-turning-a-main-component-back-into-a-frame)

## The split that matters

Traps split into two kinds, and the split matters more than the list, because
the mitigations are opposites. A call that **throws** costs one read of the
error — `use_figma` is atomic, so nothing was applied and a corrected retry is
safe. A call that **returns success and lies** costs everything downstream
until something else contradicts it: for that kind, the verification in the
next call **is** the result.

## 1. Succeeds and lies — verify in a separate call

| Trap | What actually happens |
|---|---|
| `maxWidth`/`minWidth` on an instance | Not overridable: `setBoundVariable` returns success, leaves `null`. Fix the main. |
| `clone()` drops `componentPropertyReferences` | Text layers come back with `refs: {}` — properties stop driving them. Re-attach and assert after every clone. |
| `styledTextSegments` shared through a TEXT property | Range styling (`setRangeTextDecoration`…) set on one variant hits every variant sharing the property; node-level fields stay independent. Carry per-variant differences on a **text style**. |
| `stretchChildOnInsert` ignores scripted `appendChild` | The child keeps its own width. Set `layoutSizingHorizontal` explicitly after every append. |
| `absoluteBoundingBox` can lead its own transform | Box reads reconciled while `relativeTransform` still carries the offset — the render is the offset one. Assign `x` explicitly; cross-check the screenshot's pixel dimensions (SKILL §1). |
| A text binding on a node may be the style's | The node reports the *effective* binding. Compare the node's binding id against the style's for the same field, or every styled node reads as per-node work. |
| A hugging TEXT drops its trailing space | `characters` reads back with the space; the render is narrower. Bites when prose is split across sibling TEXT nodes to carry different styles. Restore as `itemSpacing` on the wrapper (the width of a space at that font size), bound to a spacing token. |
| `overriddenFields` marks a binding repoint as `boundVariables` | That runtime value is outside the declared union, so an exhaustive typed switch silently drops binding overrides and files them as "inherited". Exact test: an instance child's id is `I<instance>;<idInMain>` — resolve the last segment and compare the two bindings. |
| `PERCENT` and a `letterSpacing` binding are mutually exclusive | Binding forces `PIXELS`; setting `PERCENT` removes the binding. Decide the unit first, then bind. |
| `setProperties` on *inherited* slot children is mutually exclusive across siblings | Each call silently discards the siblings' overrides. Materialise the slot content first (append or remove one child), or bypass the property system: pre-resolve the TEXT ids before any write and assign `characters` directly. |
| `letterSpacing` binding on TEXT | `boundVariables.letterSpacing` is an **array** and `setBoundVariable` *appends*; the per-range binding stays authoritative. Use `setRangeBoundVariable(0, len, "letterSpacing", v)`, which replaces and collapses. |
| Bound paints and tint | A bound paint cannot also carry an opacity tint. Move alpha to node `opacity` (childless nodes only) or use gradient stops. |
| Creating an instance | Resets paint overrides. Re-check colours after every swap. |
| Reading back anything you just mutated | Same-call state after a write is unreliable (layout not recomputed, `boundVariables` partially stale). **Mutate in one call, verify in the next.** |
| Writing twice into one subtree in one call | Writing to one child invalidates its siblings' ids; re-resolving in the same call does not help. See §4 below. |
| `FILL` in a horizontal multi-child parent | Distributes *remaining* space — a row can collapse. Worst inside a wrap container. |
| `FILL` on text in a tight parent | One character per line. Constrain the container; let the text reflow. |
| `resize()` on a VECTOR after `vectorPaths` | Stretches the geometry. Size first, then set paths. |
| Slot constraints | `minChildren`/`maxChildren`/`allowPreferredValuesOnly` never throw or block — violations only appear in `slot.limitViolations`. They live in `slotSettings`, a nested object on the property definition (not on the SLOT node); a partial object merges; `null` = no limit. |
| Cloning a variant that contains a SLOT yields a FRAME | Render, previews and swaps all still work; it surfaces only in `componentPropertyDefinitions` counts. Re-create with `component.createSlot()` and **run the property census after every variant clone**. |
| `textRangeFills` beats `fills` | A range-level colour binding wins over the node's, and no write API names it. Re-assigning `characters` collapses range styling onto the node — read the string, write it back. |
| `textDecorationOffset: AUTO` is not the browser's underline | The design tool draws it ≈0.21em below the baseline, Chromium ≈0.07em — 2px apart at 14px, at unchanged box, so no geometry gate sees it. Settable per node and per range (`setRangeTextDecorationOffset`), together with `textDecorationThickness`/`Style`/`SkipInk`; on a **text style** the fields read `null`. In `PIXELS` the value *is* the distance below the baseline. |
| A range style survives on the instance and ignores the main | Fixing `textDecorationOffset` (or any range field) on the main leaves every instance whose `characters` were overridden untouched: the range styling travelled with the override. The repointing loop is idempotent and must run until it reports zero — each pass loses the siblings of whatever it just wrote (§4). |
| A mode pinned on a VARIANT beats a mode pinned on an ancestor | Pinning freezes every instance to that mode wherever placed. Acceptable only where the variant covers a single band; a multi-band variant stays unpinned (read the board through previews) or gets split. |
| `createSlot()` per variant mints its own property | On a set, calling it on each variant produces N identically-named slot properties. Create one, then point every other variant's SLOT node at the same key via `componentPropertyReferences = { slotContentId }`, delete the orphans. When the API has no operation, **read a component in the file that already does it**. |
| `slot.clone()` | Returns a `FrameNode` — slot-ness only exists inside its parent component. |
| `createSlot` is a method on the COMPONENT | `figma.createSlot()` throws; the factory lives on the component. Before concluding the API lacks a creator, walk the prototype chain of the node that would own it (`Object.keys(figma)` returns `[]`). |
| Clones land on top of their source | In a `layoutMode: "NONE"` set, `appendChild(clone)` leaves it at the source's coordinates; censuses count right, screenshots show fewer. Lay out explicitly and resize the set. (A GRID-layout set auto-places.) |
| `get_metadata` with no `nodeId` | May return one page of many. Get the page list from `figma.root.children` before fanning out. |
| The user's selection is not readable | `figma.currentPage` resets to the first page per call, so `selection` reads empty — a plausible "nothing selected". Ask for a name or id. |
| An ABSOLUTE child can render offset from its declared `x`/`y` | Re-setting the same value reads back applied and changes nothing; truth is in `absoluteRenderBounds`. Fix by delta: `child.y += parent.absoluteBoundingBox.y − child.absoluteBoundingBox.y`, re-read. Repeated identical exports are evidence about the render, not a stale cache. |
| `layoutSizingHorizontal = 'FILL'` can report FILL and keep the old width | Survives re-applies and `layoutGrow` copies. When a sizing write does not converge, stop tuning and **re-clone from a working original**. |
| `primaryAxisSizingMode = 'FIXED'` freezes the transient size | During NONE→auto-layout conversion the frame has already collapsed to hugged content before padding/absolute children are set. **Set padding, gap and `ABSOLUTE` first; restore the explicit size last with `resize()`.** Baseline parent boxes too, not just leaves. |
| Hugging a variant: the axis depends on layout direction | `counterAxisSizingMode = 'AUTO'` is width on a VERTICAL frame and **height** on a HORIZONTAL one. Check `layoutMode` first. |
| `skipInvisibleInstanceChildren` skips invisible children of INSTANCES, not COMPONENTS | The same index yields different nodes on main vs instance. Check by name, not index, wherever visibility is mode-driven — or turn the flag off for that read. |
| A frame resized to 0 still paints its stroke | Presence is a boolean, not a zero: bind `visible` to a per-mode BOOLEAN *and* fix the width. Tell: the code's rule governs two things at one breakpoint while the model has one knob. |
| Presentation-mode clipping mimics missing content | Rows resolving wider than a fixed variant frame are simply out of bounds — `visible=true`, bindings live. After `setExplicitVariableModeForCollection` on a main, resize/hug the variant frames and the set. |
| Your own alias-resolving census lies next | Resolved output looks like literals, making a live composed collection read as dead duplication. Label resolved output (`->target = value`), count inbound aliases before calling anything a duplicate. |
| `findOne(n => n.type === 'TEXT')` returns the first text in the tree | Often a separator or decoration → false defects on healthy components, and a wrong node makes you *do* wrong work. Search by **name**, and assume the index moves when a variant axis adds leaves. |
| `findAll`/`findAllWithCriteria` do NOT descend into SLOT content | They return **0**, not an error — a census over compositions built on slotted layout shells answers "none" for everything. Walk `.children` explicitly above the slot tier, and before believing any zero, prove the traversal by counting something you know is there. |
| `findOne`/`findAll` descend into nested instances | An idempotency test (`if (findOne(name)) return`) matches a child instance's internals and skips real work silently. Filter with `n.id.indexOf(';') === -1` for anything searched by name. |
| A `DROP_SHADOW` on a node with `fills: []` renders nothing | Shadows are cast by painted pixels; `absoluteRenderBounds` still grows by the blur. **Geometry proofs judge geometry, not paint** — when they disagree with pixels, pixels win. Draw the ring/outline as an ABSOLUTE child with a stroke instead. |
| `resize()` on a layer inside a nested instance succeeds and does nothing | While `child.x = …` on the same node throws. Consequence for modelling: a per-instance value on a nested layer cannot be an override — it has to be a variant. |
| Changing a VARIANT property on an instance re-seeds its slot content | Overrides survive a swap by name only for content the swap keeps; slot content returns to the new variant's default. Re-assert nested properties after any swap, re-resolving ids first (`setProperties` invalidates handles). Tell: N rows with identical heights where the contents differ. |
| A CSS border adds to an auto-height box; an INSIDE stroke does not — **but there is a property for it** | `strokesIncludedInLayout: true` **is** `box-sizing: border-box`, on any frame with `layoutMode !== NONE`. Measured on a case the code renders 250×100 with 200×50 of content: `INSIDE`+flag → box **and** ink 250×100 ✅; `INSIDE` alone → 248×98 on both; **`OUTSIDE` → ink right, box 2 short** — and the box is what the parent lays out, so the deficit compounds by `2 × strokeWeight` per stacked surface. Do **not** emulate with padding-plus-stroke-width, and do not reach for `OUTSIDE`. ⚠ The flag is silently inert when paired with `OUTSIDE`: an incoherent pair is harder to spot than an absence, so census the **pair**, never `strokesIncludedInLayout` alone. ⚠⚠ It also governs the **children's** strokes: a child with an `OUTSIDE` stroke, which Figma normally leaves out of layout, is counted when the *parent* carries the flag — child `bbox` 168, `absoluteRenderBounds` 170, parent **170**. Any "declared size vs sum of `child.width`" audit is therefore off by `2 × strokeWeight` per bordered child, **regularly enough to read as a defect**. |
| An instance carrying the new property and the old geometry | The **third** outcome, next to the silent no-op and the wrong selector: the write landed and the **layout did not reconcile**. `n.height` and `absoluteBoundingBox` both keep the stale value with no override in sight. Distinguish it in one line — **instantiate the main afresh and compare** (a new instance already measures the new value). Repair with `primaryAxisSizingMode` `FIXED` → `AUTO`, **bottom-up**: children before parents, or the parent recomputes on stale children. ⚠ Staleness is **transient**: measured across 14 sections and 24.081 frames a day later, **zero** moved — the file had reconciled itself by being opened and rendered. Prove it on a control (a subtree you already reconciled) before paying for a sweep. |
| The two-step toggle is not atomic inside an instance | Writing `primaryAxisSizingMode` on a node inside an instance can make Figma **rebuild the subtree**, invalidating the node handles collected earlier in the same call; the loop then throws on the *next* node (`Node with id "…" not found`), and whatever node was caught **between `FIXED` and `AUTO` stays `FIXED`**. The no-op chosen *because* it changes nothing is the one thing that changed something — 71 nodes across three sections. Guard the whole per-node body in `try`, and in the `catch` **re-resolve by id and restore**; ids can churn, so expect some unrecoverable. |
| A baseline is an undo only at the granularity you printed it | Per-section counts (`tot/fixed/auto`) told me **how many** nodes I had broken and proved the damage bounded and render-neutral; they could not tell me **which**. The repair that followed had to work by inference ("instance `FIXED`, main `AUTO`") and **over-applied** — it also cleared 23 pre-existing overrides. Print the per-node state whenever the write is a sweep. |
| A clipped-shadow census built on `absoluteRenderBounds` cannot fire | If the node is already clipped, Figma reports the **clipped** bounds, so "render sticks out of the clipper" is false for exactly the nodes you are hunting. Compute the extent from the effect instead — `offset ± (radius + spread)` around the bounding box — which no clipping can launder. Same page, same nodes: **0 cases** with the first form, **9** with the second. |
| `background-position: 50% N` is a CONSTRAINT, not a big frame | A centred, non-repeating background image puts every feature at a fixed offset from the viewport centre (`cx − imageWidth/2`), the same at every width. Model it with `constraints.horizontal = 'CENTER'` on the shapes, not with a frame the size of the source file — the oversized frame forces you to recompute per band what the constraint does for free. |
| A "name restates its value" detector fires on scale starts | `spacing/0 = 0` is a scale start, not a tautology. Exclude the zero point before reporting. |

## 2. Fails loudly — read the error, fix, retry

`use_figma` is **atomic**: a script that throws applied nothing; a corrected
retry is safe.

| Trap | The error / the fix |
|---|---|
| `fills`/`strokes` binding | `setBoundVariable("fills", v)` throws; bind on the *paint*: `figma.variables.setBoundVariableForPaint(paint, "color", v)` returns a **new** paint you must reassign. |
| Setting slot content | `setProperties({[slotKey]: …})` throws. Slot content is set by appending children to the SLOT node. |
| A component property on a slot sublayer | `Cannot set component property references on slot sublayer` — the slot *replaces* the property. This changes which mechanism to choose: → [slots.md](slots.md). |
| `description` on a BOOLEAN property | `editComponentProperty` throws. Works on SLOT properties; for booleans, the explanation lives in the template or component description. |
| `componentPropertyDefinitions` on a variant | Throws — read from the **set**. In a verification block this takes the whole atomic write down with it. |
| Removing nodes from an instance | Impossible — hide them; bind `visible` to a boolean for variable-length content. (A *slot* child in an instance is removable; an inherited child is not.) |
| …but not when the instance sits inside a ghost main | `Removing this node is not allowed`. The direct `characters` write is the only route. The census that separates the populations: does the container id carry an `I…;…` prefix. |
| `appendChild` into a slot inside a ghost main **evaporates** | Reports success, reads back present for several calls, then vanishes. Early tell: its text nodes carry unresolvable ids. A single separate-call verification is NOT enough — re-check some calls later. Escape hatch: `page.appendChild(main)` re-anchors the ghost, after which everything behaves. (A `setProperties` on a *detached* instance does not survive entry into an inherited slot — label after the append with a direct `characters` write.) |
| Reading any property after `remove()` | Throws, and atomicity discards the whole batch including completed removals. **Capture everything you intend to report into a plain object before the destructive call.** |
| Walking up with `.parent` | The getter can **throw** (`Unknown node type`) rather than return null, so `while (p && …)` does not protect you. Wrap each hop in `try`, cap the depth. |
| **A timeout is not a failure** — atomicity does not apply | «tool timed out after 60s» means the answer never came back, not that the script did not run. A sweep over a large subtree can exceed the limit and still commit. **Re-read the state before retrying**, or you redo finished work on a file that is already correct. Related: right after a structural change the file stays busy relaying out and even *reads* time out — drop to a **minimal** read (a handful of heights) instead of insisting with the full probe. |

## 3. Field notes that soften or extend the tables

- `swapComponent` **sticks** inside ghost mains — verified at scale; the
  evaporation trap is specific to `appendChild` into slots.
- A mode can drive a variant axis: a STRING variable whose per-mode values
  match the axis options, bound with
  `setProperties({ Size: figma.variables.createVariableAlias(v) })`. Sibling
  trap: responsive visibility can ride on **deleted** BOOLEAN variables — they
  keep resolving (SKILL §9).
- ⚠ **An alias on a VARIANT property makes every *other* property of that
  instance mode-dependent**: values set while the alias resolves to mode A
  revert to the set's default at modes B and C — the value is stored per
  resolved variant, not per instance. If both a structural change and a
  property value change with the breakpoint, one carrier loses: use more
  variant bands with literal properties instead.
- **Repointing at the wrong level does nothing and reports success.** The
  diagnostic is a loop that never converges (same count every round). Two
  causes, both the carrier rule in disguise: **instance children** (their
  `boundVariables` report what they inherit — filter to ids containing no `;`,
  write to mains, and instances fix themselves) and **text styles**
  (`fontSize`/`lineHeight` on a TEXT is usually the style talking — a handful
  of `textStyle.setBoundVariable` calls ends twenty rounds of "applied").
  Before repointing, ask **who carries it**.
- `figma.loadAllPagesAsync()` is not supported in `use_figma`. A whole-file
  census is always a fan-out, one call per page; rebuild lookup tables inside
  each per-page script (`getLocalVariablesAsync()`, match by name) so no id is
  hand-carried between calls.
- **Never conclude "the API doesn't support X" from a skill's index.** Open
  the reference or grep the generated `plugin-api-standalone.d.ts` — it cannot
  lag.
- **A child that moves with its container does not prove it is in flow.** An
  `ABSOLUTE` child anchored `MAX` travels with the parent exactly like an
  in-flow one; the reading that discriminates is `layoutPositioning`, not the
  observed movement. Cost of the wrong reading: hunting the offset in the
  child while it lives in the parent.
- **`FILL` on the only child of a `HUG` parent is the frozen-height loop.**
  Where the platform's own layout stretches a child (a script writing
  `min-height`, a flex `stretch`), model it as `FILL` **on the instance**,
  whose parent is fixed — never on the main, where the parent hugs.

## 4. What "one call" actually means

The blocking case is **write-after-write inside one subtree**: writing to one
child invalidates its siblings' ids, and neither re-resolving the parent nor
re-deriving from a stable root helps (state read after a write, same call, is
stale too).

**Batch across subtrees, not within one**: different roots do not invalidate
each other, so loop over containers at a fixed child index and take one call
per index:

```
call 1 → child[0] of all 25 containers
call 2 → child[1] of all 25 containers
```

When a node must be created *and* configured, do it while detached — set
properties before `appendChild`, so the write never touches the destination
subtree.

## 5. Turning a main component back into a frame

There is no inverse of `createComponentFromNode`, and
`createInstance()` + `detachInstance()` is wrong twice: it cannot carry
`minWidth`/`maxWidth` bindings (§1 above) and it replaces every descendant
with a copy, putting nested overrides and explicit modes at risk. What works,
verified zero-diff:

1. create a frame and copy the **container's own** properties (layout, sizing,
   padding, gap, alignment, wrap, clips, radius, paints, grids);
2. set explicit variable modes **while the frame is still empty** (the mode
   write is covered by the font-load rule);
3. re-apply the container's bindings (`minWidth`/`maxWidth`, paint bindings
   via `setBoundVariableForPaint`);
4. **move the original children in**:
   `while (src.children.length) frame.appendChild(src.children[0])`;
5. restore each child's `layoutSizing*`, `layoutAlign`, `layoutGrow`,
   `layoutPositioning` from values **recorded before the move**
   (`stretchChildOnInsert` is ignored, §1 above);
6. load every font in the subtree first (`appendChild` throws on unloaded
   fonts).

Moving rather than copying is the point: only the container is new, so the
before/after signature must match exactly. Stamp the baseline with
`setSharedPluginData` so verification needs no hand-copied numbers.
