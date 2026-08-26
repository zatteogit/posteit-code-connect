import json,sys
CH=('color','backgroundColor','textDecorationLine','outlineWidth','outlineColor','borderRadius',
    'borderBottomWidth','borderBottomColor','borderTopWidth','opacity','transform','fontSize')
def r(file,nmax=3):
    d=json.load(open(file))
    print(f"\n##### {file}  su={d.get('su')}  controllo={d['controllo']['stato']}")
    for L,sels in d['esito'].items():
        for sel,rr in sels.items():
            if rr.get('nessuno'): print(f"  [{L}] {sel}: NESSUN NODO"); continue
            print(f"  [{L}] {sel}: n={rr['n']}")
            for c in rr['campioni'][:nmax]:
                if c.get('nonReso'): print(f"    #{c['i']} NON RESO"); continue
                b=c['riposo']
                print(f"    #{c['i']} «{c.get('classi')}» box {b['w']}x{b['h']} color={b['self']['color']} bg={b['self']['backgroundColor']} bb={b['self']['borderBottomWidth']} {b['self']['borderBottomColor']}")
                for st in ('hover','focus','active'):
                    v=c.get(st)
                    if not v: print(f"       {st}: —"); continue
                    diff=[f"{k} {b['self'][k]}→{v['self'][k]}" for k in CH if v['self'][k]!=b['self'][k]]
                    if (v['w'],v['h'])!=(b['w'],b['h']): diff.insert(0,f"box {b['w']}x{b['h']}→{v['w']}x{v['h']}")
                    print(f"       {st}: " + (", ".join(diff) if diff else "NESSUNA DIFFERENZA"))
for f in sys.argv[1:]: r(f)
