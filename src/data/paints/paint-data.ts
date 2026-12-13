import type { PaintGroup, PaintRange } from '../../types/paint-types';
import armyPainterWarpaintsRaw from './army_painter_warpaints.txt?raw';

// Text format: "# Group name (white lids)" starts a group, every other non-blank line is a paint.
export function parsePaintList(raw: string): PaintGroup[] {
  const groups: PaintGroup[] = [];

  raw.split(/\r?\n/).forEach(rawLine => {
    const line = rawLine.trim();
    if (!line) return;

    if (line.startsWith('#')) {
      const heading = line.replace(/^#+\s*/, '');
      const match = heading.match(/^(.*?)\s*\(\s*(\w+)\s+lids?\s*\)$/i);
      const name = match ? match[1] : heading;
      groups.push({
        id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name,
        lidColor: match?.[2].toLowerCase(),
        paints: [],
      });
      return;
    }

    groups[groups.length - 1]?.paints.push(line);
  });

  return groups.filter(group => group.paints.length > 0);
}

const paintRanges: PaintRange[] = [
  {
    id: 'army-painter-warpaints',
    brand: 'Army Painter',
    line: 'Warpaints',
    groups: parsePaintList(armyPainterWarpaintsRaw),
  },
];

export default paintRanges;
