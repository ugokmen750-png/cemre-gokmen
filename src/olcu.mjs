import fs from 'node:fs';
// WebP (VP8) boyutunu dosya başlığından okur
export function imageSize(f) { const b = fs.readFileSync(f); const t = b.toString('ascii', 12, 16);
  if (t === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  if (t === 'VP8X') return { w: b.readUIntLE(24, 3) + 1, h: b.readUIntLE(27, 3) + 1 };
  throw new Error('Bilinmeyen webp: ' + f); }
