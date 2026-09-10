import zlib, struct

# tile 8x8 RGBA: diagonali bianche a 45 gradi, periodo 8, spessore 2 -> tassella senza cuciture
W = H = 8
righe = b''
for y in range(H):
    riga = b'\x00'
    for x in range(W):
        d = (x + y) % 8
        if d < 2:
            riga += bytes((255, 255, 255, 200))
        else:
            riga += bytes((255, 255, 255, 0))
    righe += riga

def chunk(tipo, dati):
    return struct.pack('>I', len(dati)) + tipo + dati + struct.pack('>I', zlib.crc32(tipo + dati) & 0xffffffff)

png = b'\x89PNG\r\n\x1a\n'
png += chunk(b'IHDR', struct.pack('>IIBBBBB', W, H, 8, 6, 0, 0, 0))
png += chunk(b'IDAT', zlib.compress(righe, 9))
png += chunk(b'IEND', b'')
open('scratchpad/overlay/hatch-8.png', 'wb').write(png)
print(len(png))
