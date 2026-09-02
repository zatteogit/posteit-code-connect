// Page: Unknown (ID: ) - Aggiornamento descrizioni componenti
const PAGE_ID = "";
const ENTRIES = [
  [
    "2901:4205",
    "SUPERATO dal set `header` (area=my). Ri-ancorato era un ghost main. Da ritirare dopo la migrazione delle istanze."
  ],
  [
    "10528:22788",
    "Può essere utilizzata per aprire la galleria del dispositivo in uso.\n\n#generali #sistema #multimedia #immagini"
  ]
];

const page = await figma.getNodeByIdAsync(PAGE_ID);
if (page) {
  await figma.setCurrentPageAsync(page);
}

const results = [];
for (const [id, desc] of ENTRIES) {
  const node = await figma.getNodeByIdAsync(id);
  if (!node) {
    results.push({ id, status: 'NOT_FOUND' });
    continue;
  }
  if (node.type === 'COMPONENT' || node.type === 'COMPONENT_SET') {
    node.description = desc;
    results.push({ id, name: node.name, status: 'UPDATED' });
  } else {
    results.push({ id, type: node.type, status: 'SKIPPED_NOT_COMPONENT' });
  }
}

return { page: "Unknown", total: ENTRIES.length, results };
