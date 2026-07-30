/**
 * figma-library-census — read-only audit of the Figma library surface.
 *
 * Paste into `use_figma`, set PAGE_ID and optionally ROOT_NODE_ID and
 * expectations, then run before and after naming, documentation or reflow work.
 * This is deliberately separate from figma-census.js: each asset must remain
 * below the `use_figma` 50,000-character input limit.
 */

// ── SET THESE ───────────────────────────────────────────────────────────────
const PAGE_ID = ""
const ROOT_NODE_ID = ""                     // "" = whole page

const CONFIG = {
  expectedFileName: "",
  expectedPageName: "",
  expectedPublicRoots: [],                  // e.g. ["Accordion", "Card", "Table"]
  privatePrefixes: [".", "_"],
  internalMarkers: ["atom", "building-block", "pattern", "context-specific"],
  laneOrder: ["Public components", "Building blocks", "Atoms", "Patterns"],
  privateAnnotationPolicy: "description-only", // "description-only" | "allow"
  ignoreNumericValues: [0],                 // use [] only if the project explicitly binds zero
  limit: 25,
}

figma.skipInvisibleInstanceChildren = true

const safe = (fn, fallback = null) => {
  try { return fn() } catch { return fallback }
}

function climb(start, test, max = 60) {
  let current = start
  for (let i = 0; i < max; i++) {
    let parent
    try {
      parent = current.parent
      if (!parent) return null
    } catch {
      return null
    }
    const type = safe(() => parent.type)
    if (!type || type === "PAGE" || type === "DOCUMENT") return null
    if (test(parent)) return parent
    current = parent
  }
  return null
}

const insideInstance = node =>
  !!climb(node, parent => parent.type === "INSTANCE")

const pageAncestor = node => {
  let current = node
  for (let i = 0; i < 60; i++) {
    if (safe(() => current.type) === "PAGE") return current
    try {
      current = current.parent
      if (!current) return null
    } catch {
      return null
    }
  }
  return null
}

const page = await figma.getNodeByIdAsync(PAGE_ID)
if (!page || page.type !== "PAGE") {
  return {
    census: "library",
    refused: `PAGE_ID "${PAGE_ID}" did not resolve to a page`,
  }
}
await figma.setCurrentPageAsync(page)

const target = {
  file: figma.root.name,
  page: page.name,
  pageId: page.id,
  rootNodeId: ROOT_NODE_ID || page.id,
  mismatches: [],
}
if (CONFIG.expectedFileName && figma.root.name !== CONFIG.expectedFileName) {
  target.mismatches.push(
    `file: expected "${CONFIG.expectedFileName}", got "${figma.root.name}"`,
  )
}
if (CONFIG.expectedPageName && page.name !== CONFIG.expectedPageName) {
  target.mismatches.push(
    `page: expected "${CONFIG.expectedPageName}", got "${page.name}"`,
  )
}

const root = ROOT_NODE_ID ? await figma.getNodeByIdAsync(ROOT_NODE_ID) : page
if (!root) {
  return {
    census: "library",
    target,
    refused: `ROOT_NODE_ID "${ROOT_NODE_ID}" did not resolve`,
  }
}
const rootPage = pageAncestor(root)
if (!rootPage || rootPage.id !== page.id) {
  target.mismatches.push(`root ${root.id} is not inside page ${page.id}`)
}

const nodes = []
const walk = node => {
  nodes.push(node)
  const children = safe(() => node.children)
  if (Array.isArray(children)) {
    for (const child of children) walk(child)
  }
}
walk(root)

const isPrivate = name =>
  CONFIG.privatePrefixes.some(prefix => name.startsWith(prefix))

// Only component sets and standalone components create Assets-panel definitions.
// Variant components inside a set are not separate publish-surface entries.
const definitions = nodes.filter(node =>
  node.type === "COMPONENT_SET"
  || (
    node.type === "COMPONENT"
    && safe(() => node.parent?.type) !== "COMPONENT_SET"
  ),
)
const definitionRows = definitions.map(node => ({
  id: node.id,
  name: node.name,
  private: isPrivate(node.name),
  root: node.name.includes("/") ? node.name.split("/")[0] : "(flat)",
  hasDescription: !!safe(() => node.description?.trim(), ""),
}))
const publicDefinitions = definitionRows.filter(row => !row.private)
const privateDefinitions = definitionRows.filter(row => row.private)
const flatPublic = publicDefinitions.filter(row => row.root === "(flat)")
const publicRoots = [
  ...new Set(
    publicDefinitions
      .filter(row => row.root !== "(flat)")
      .map(row => row.root),
  ),
].sort()
const missingPublicRoots = CONFIG.expectedPublicRoots.filter(
  name => !publicRoots.includes(name),
)
const unexpectedPublicRoots = CONFIG.expectedPublicRoots.length
  ? publicRoots.filter(name => !CONFIG.expectedPublicRoots.includes(name))
  : []
const exposedInternal = publicDefinitions.filter(row => {
  const firstSegment = row.name.split("/")[0].toLowerCase()
  return CONFIG.internalMarkers.some(marker =>
    firstSegment.includes(marker.toLowerCase()),
  )
})

// Annotation connectors are implicit Figma UI, not CONNECTOR nodes. Count the
// annotations themselves; explicit connector nodes are a separate signal.
const definitionFor = node => {
  let definition = node
  if (definition.type !== "COMPONENT" && definition.type !== "COMPONENT_SET") {
    definition = climb(
      node,
      parent =>
        parent.type === "COMPONENT" || parent.type === "COMPONENT_SET",
    )
  }
  if (!definition) return null
  return (
    definition.type === "COMPONENT"
    && safe(() => definition.parent?.type) === "COMPONENT_SET"
  )
    ? definition.parent
    : definition
}
const annotated = []
for (const node of nodes) {
  const annotations = safe(() => node.annotations, [])
  if (!Array.isArray(annotations) || !annotations.length) continue
  const owner = definitionFor(node)
  annotated.push({
    id: node.id,
    name: node.name,
    annotations: annotations.length,
    owner: owner?.name || "(loose canvas node)",
    ownerPrivate: !!owner && isPrivate(owner.name),
  })
}
const privateAnnotations = annotated.filter(row => row.ownerPrivate)
const explicitConnectors = nodes.filter(node => node.type === "CONNECTOR")

// Canvas order is documentation geometry; `/` naming controls the Assets panel.
// Match containers only so title text does not create duplicate lane hits.
const lanes = nodes
  .map(node => {
    if (node.type !== "FRAME" && node.type !== "SECTION") return null
    const normalName = node.name.trim().toLowerCase()
    const canonicalName = CONFIG.laneOrder.find(name =>
      normalName.includes(name.toLowerCase()),
    )
    return canonicalName
      ? {
          id: node.id,
          name: canonicalName,
          x: node.x,
          y: node.y,
        }
      : null
  })
  .filter(Boolean)
  .sort((a, b) => a.y - b.y || a.x - b.x)
const observedLaneOrder = lanes.map(row => row.name)
const expectedPresentLaneOrder = CONFIG.laneOrder.filter(name =>
  observedLaneOrder.includes(name),
)
const laneOrderViolation =
  observedLaneOrder.join("␟") !== expectedPresentLaneOrder.join("␟")

const instances = nodes.filter(node => node.type === "INSTANCE")
const mains = await Promise.all(
  instances.map(instance =>
    instance.getMainComponentAsync().catch(() => null),
  ),
)
const brokenInstances = instances
  .filter((_, index) => !mains[index])
  .map(instance => ({ id: instance.id, name: instance.name }))

// Inspect editable source nodes only. Instances may correctly inherit bindings
// from their main component. Image paints are not colour literals.
const sourceNodes = nodes.filter(node =>
  node.type !== "INSTANCE"
  && node.type !== "COMPONENT_SET"
  && !insideInstance(node)
  && !!definitionFor(node),
)
const ignoreNumber = number =>
  CONFIG.ignoreNumericValues.some(value => Object.is(value, number))
const layoutFields = [
  "itemSpacing",
  "counterAxisSpacing",
  "paddingLeft",
  "paddingRight",
  "paddingTop",
  "paddingBottom",
  "cornerRadius",
]
const individualRadiusFields = [
  "topLeftRadius",
  "topRightRadius",
  "bottomLeftRadius",
  "bottomRightRadius",
]
const bindings = {
  layout: { bound: 0, literal: 0, mixed: 0, samples: [] },
  colour: { bound: 0, styled: 0, literal: 0, samples: [] },
  effect: { styled: 0, literal: 0, samples: [] },
  typography: { styled: 0, literal: 0, samples: [] },
}
const sample = (bucket, value) => {
  if (bucket.samples.length < CONFIG.limit) bucket.samples.push(value)
}

for (const node of sourceNodes) {
  const boundVariables = safe(() => node.boundVariables, {}) || {}
  if ("layoutMode" in node && node.layoutMode !== "NONE") {
    for (const field of layoutFields) {
      if (!(field in node)) continue
      const value = safe(() => node[field])
      if (value === figma.mixed) {
        bindings.layout.mixed++
        continue
      }
      if (typeof value !== "number" || ignoreNumber(value)) continue
      if (boundVariables[field]) {
        bindings.layout.bound++
      } else {
        bindings.layout.literal++
        sample(bindings.layout, {
          id: node.id,
          name: node.name,
          field,
          value,
        })
      }
    }
    if (
      "cornerRadius" in node
      && safe(() => node.cornerRadius) === figma.mixed
    ) {
      for (const field of individualRadiusFields) {
        const value = safe(() => node[field])
        if (typeof value !== "number" || ignoreNumber(value)) continue
        if (boundVariables[field]) {
          bindings.layout.bound++
        } else {
          bindings.layout.literal++
          sample(bindings.layout, {
            id: node.id,
            name: node.name,
            field,
            value,
          })
        }
      }
    }
  }

  for (const [field, styleField] of [
    ["fills", "fillStyleId"],
    ["strokes", "strokeStyleId"],
  ]) {
    const paints = safe(() => node[field])
    if (!Array.isArray(paints)) continue
    const solidPaints = paints.filter(
      paint => paint?.visible !== false && paint?.type === "SOLID",
    )
    if (!solidPaints.length) continue
    const styleId = safe(() => node[styleField], "")
    if (typeof styleId === "string" && styleId) {
      bindings.colour.styled += solidPaints.length
      continue
    }
    const nodeBinding = safe(() => node.boundVariables?.[field])
    for (const paint of solidPaints) {
      const paintBound = safe(() => !!paint.boundVariables?.color, false)
      if (
        paintBound
        || (Array.isArray(nodeBinding) && nodeBinding.length)
      ) {
        bindings.colour.bound++
      } else {
        bindings.colour.literal++
        sample(bindings.colour, {
          id: node.id,
          name: node.name,
          field,
        })
      }
    }
  }

  const effects = safe(() => node.effects)
  if (
    Array.isArray(effects)
    && effects.some(effect => effect?.visible !== false)
  ) {
    const styleId = safe(() => node.effectStyleId, "")
    if (typeof styleId === "string" && styleId) {
      bindings.effect.styled++
    } else {
      bindings.effect.literal++
      sample(bindings.effect, { id: node.id, name: node.name })
    }
  }

  if (node.type === "TEXT" && safe(() => node.characters.length, 0)) {
    const styleId = safe(() => node.textStyleId, "")
    if (typeof styleId === "string" && styleId) {
      bindings.typography.styled++
    } else {
      bindings.typography.literal++
      sample(bindings.typography, { id: node.id, name: node.name })
    }
  }
}

const eligibleLiterals =
  bindings.layout.literal
  + bindings.colour.literal
  + bindings.effect.literal
  + bindings.typography.literal

const findings = [
  ...(target.mismatches.length
    ? [{ kind: "target", count: target.mismatches.length }]
    : []),
  ...(flatPublic.length
    ? [{ kind: "flat-public-definitions", count: flatPublic.length }]
    : []),
  ...(exposedInternal.length
    ? [{ kind: "exposed-internal-definitions", count: exposedInternal.length }]
    : []),
  ...(missingPublicRoots.length
    ? [{ kind: "missing-public-roots", count: missingPublicRoots.length }]
    : []),
  ...(unexpectedPublicRoots.length
    ? [{ kind: "unexpected-public-roots", count: unexpectedPublicRoots.length }]
    : []),
  ...(brokenInstances.length
    ? [{ kind: "broken-instances", count: brokenInstances.length }]
    : []),
  ...(laneOrderViolation
    ? [{ kind: "lane-order", count: 1 }]
    : []),
  ...(
    CONFIG.privateAnnotationPolicy === "description-only"
    && privateAnnotations.length
      ? [{ kind: "private-annotations", count: privateAnnotations.length }]
      : []
  ),
  ...(eligibleLiterals
    ? [{ kind: "eligible-literal-carriers", count: eligibleLiterals }]
    : []),
]

return {
  census: "library",
  target,
  scope: {
    id: root.id,
    name: root.name,
    type: root.type,
    nodes: nodes.length,
  },
  publishSurface: {
    definitions: definitionRows.length,
    public: publicDefinitions.length,
    private: privateDefinitions.length,
    publicRoots,
    flatPublic: flatPublic.slice(0, CONFIG.limit),
    exposedInternal: exposedInternal.slice(0, CONFIG.limit),
    expectedPublicRoots: CONFIG.expectedPublicRoots,
    missingPublicRoots,
    unexpectedPublicRoots,
    privateWithoutDescription: privateDefinitions
      .filter(row => !row.hasDescription)
      .slice(0, CONFIG.limit),
  },
  documentation: {
    observedLaneOrder,
    expectedPresentLaneOrder,
    laneOrderViolation,
    annotatedNodes: annotated.length,
    privateAnnotations: privateAnnotations.slice(0, CONFIG.limit),
    explicitConnectors: explicitConnectors.length,
  },
  instances: {
    total: instances.length,
    broken: brokenInstances.length,
    brokenSamples: brokenInstances.slice(0, CONFIG.limit),
  },
  bindings: { ...bindings, eligibleLiterals },
  findings,
}
