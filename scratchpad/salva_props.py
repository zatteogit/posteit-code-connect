import json,sys
d=json.load(open('scratchpad/__props_raw.json'))
json.dump({'props':d['props']}, open('scratchpad/component-props.json','w'), indent=1, ensure_ascii=False)
print('risolti', d['risolti'], 'mancanti', len(d['mancanti']))
