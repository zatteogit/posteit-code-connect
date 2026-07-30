# Library surface: public API, internals and safe reorganisation

The component graph answers what consumes what. The library surface answers a
different question: **what should a designer see and use?** Keep these axes
separate.

## Contents

1. Lock the target
2. Classify on two independent axes
3. Name for the Assets panel
4. Lay out the documentation canvas
5. Use annotations sparingly
6. Mutate one dimension at a time
7. Derive interactions from code
8. Use slots and responsive behaviour only where the code does
9. Acceptance gate

## 1. Lock the target

Before any write, state the sync contract:

```text
product:
code root:
showcase/example root:
Figma file:
page:
section or subtree:
```

Verify the file, page and root node in the same read-only call that inventories
the target. A valid node id in the wrong product is still the wrong target.
Refuse a mass write when any identity is uncertain.

## 2. Classify on two independent axes

Do not use one label to answer two questions.

| Axis | Values | Question |
|---|---|---|
| Publish status | Public / Internal | May a product designer use it directly? |
| Composition tier | Element / Atom / Building block / Pattern / Template | What may it consume? |

A public component can be a composite or pattern. An atom can be internal.
“Public, Building blocks, Atoms” is therefore a documentation grouping, not one
component hierarchy.

Use the code and showcase to decide publish status:

- Public: imported or instantiated as an independent API by product code.
- Building block: reused to compose a public component, but not a supported API.
- Atom: smallest governed part, often consumed by building blocks.
- Pattern: domain composition or example assembled from public components.

Remove a Figma component that has no code counterpart unless it is explicitly a
documented Figma-only aid. Add a missing code component before inventing new
examples.

## 3. Name for the Assets panel

**The panel's hierarchy is `page › outermost named container › the component's own
`/` path`** — measured on a production file, and consistent with Figma's own wording
(*"the organization of components mirrors the file's structure … `file > page >
frame`"*). Three consequences that are easy to get backwards:

- **A section or frame wrapping a family is a folder level.** So a container named
  after the family it holds produces a redundant hop — `Cards › Card › bg` instead of
  `Card › bg`. Name the container so it does *not* restate the component prefix: the
  plural, or the name of the group of families it collects (`Tables & figures` over
  `Table/*` plus `Figure/*`).
- **A `/` in a *container* name creates phantom folders.** Documentation shells called
  `Tier / Public components` split into `Tier › Public components`. Use a dash.
- **Pages are listed alphanumerically, not in file order** (*"displays pages in
  alphanumeric order, not the order they are listed in the original file"*). Page
  order and separator pages govern the canvas and the page list only; in the panel the
  order is the *name*. A numeric prefix is the only lever, and it costs readability —
  decide it deliberately rather than discovering it.

And the lever that actually keeps the panel clean is not naming but the private
prefix: **`.`-prefixed components are absent from the panel entirely**, so a lane
holding only `.atom/*` never appears there and exists for the canvas alone. Verified
by exclusion — the two sections missing from a panel listing were exactly the two
whose every component carried the dot.

Do not add the word "component" to any of these levels: in a panel of components it
discriminates nothing. It earns its place in *token* names (`component/table/*`),
where it marks the tier.

Canvas position does not control the panel. Treat a rename and a canvas reflow as
unrelated operations.

- Give every public family the same shape: `Card/...`, `Table/...`,
  `Accordion/...`. Do not mix flat public definitions with foldered families on
  the same page.
- Prefix internal definitions with `.` (or the project's declared private
  prefix): `.building-blocks/...`, `.atom/...`, `.pattern/...`,
  `.context-specific/...`.
- Keep variant names inside their component set; do not repeat the public path on
  each variant.
- Preserve code vocabulary where it carries a real distinction. Normalise only
  presentation casing and separators.
- Audit the publish surface after every rename: visible roots, flat public
  definitions, exposed internal markers and broken instances.

Renaming a main component preserves instances. Reparenting, combining variants
and recreating a component are different and higher-risk operations.

## 4. Lay out the documentation canvas

Use one neutral pattern across component sections:

1. Public components first and visually dominant.
2. Building blocks next, quieter.
3. Atoms next, quieter still.
4. Patterns/examples last.

Keep the same lane surface, border, padding, title treatment and gap tokens
everywhere. Do not design a new classification treatment for each component
family. Canvas order documents importance; naming governs the Assets panel.

## 5. Use annotations sparingly

Annotations create implicit connector lines that become noise after a reflow.

- Annotate public components only when the callout changes correct usage.
- Give building blocks and atoms descriptions by default.
- Add an internal annotation only for a critical constraint that cannot live in
  the description.
- Census annotations before moving components.
- After reflow, verify annotated nodes in a separate call and inspect the whole
  section, not only an isolated node screenshot.

Do not keep annotation callouts in a dense side column connected across a large
library section.

## 6. Mutate one dimension at a time

Use separate write-and-verify passes for:

1. rename and publish visibility;
2. reparenting or lane assignment;
3. canvas restacking and reflow;
4. token rebinding;
5. component-property or slot changes.

Before reparenting or restacking, snapshot each target's parent id, child index,
`x`, `y`, width and height. Reflow inner containers before outer ones. Mutate in
one call and verify in the next; same-call reads are not evidence.

## 7. Derive interactions from code

Classify by the CSS/component contract and affordance, not the HTML tag alone.

| Code shape | Figma component |
|---|---|
| `.btn.btn-default` | Button |
| `.btn.btn-default.btn-link` | Text Button |
| unstyled navigation `<a>` | Link |
| icon-only `.btn` | Icon Button |
| icon-only unstyled `<a>` | Icon Link |
| `.stretched-link` | the underlying Link or Button plus whole-card target behaviour |

Use the canonical icon library component. Preserve the colour role from the
code: for example, a light secondary action may use the brand action colour,
while an icon over a dark surface may be inverted. If an icon is inside a
Button, Link, Icon Button or Icon Link, instance that action component rather
than drawing the icon directly.

Create hover, active and disabled states only when selectors, JavaScript state or
showcase examples prove they exist. Put the state on the lowest component that
owns it: a nested button hover is not a card hover.

## 8. Use slots and responsive behaviour only where the code does

Add a slot only at a real arbitrary-child seam. Do not create one slot per table
cell or one per visually repeated label. For tables, decide whether the code
composes rows, columns or an entire body and slot that collection.

Apply the decision order:

1. mode for a value;
2. auto-layout/reflow for responsive geometry;
3. slot for arbitrary child content;
4. variant for a structural difference.

Do not model every breakpoint as a variant when the code uses one structure that
reflows. Verify at the code's actual media-query boundaries.

## 9. Acceptance gate

Run `assets/figma-library-census.js` before and after library-surface work. Set
`PAGE_ID`, optional `ROOT_NODE_ID` and the expected target fields first. A
completed change must report:

```text
target mismatches = 0
flat public definitions = 0
exposed internal definitions = 0
broken instances = 0
annotation policy violations = 0
lane-order violations = 0
eligible literal carriers = 0 for newly created or migrated components
```

Set `ROOT_NODE_ID` to the section being changed so legacy debt outside the task
does not dilute the result. The census reports rather than silently skipping
unsupported or absent carriers. It is a separate asset because `use_figma`
rejects code payloads over 50,000 characters; do not merge it into the general
census.
