import type { CardPlacement } from '../../../../types/gaslands-types';

// All in px. Cards narrower than comfortable only happen to keep a hand-made row in one piece.
const cardGap = 16;
const comfortableCard = 330;
const narrowestCard = 300;

const columnsThatFit = (width: number, card: number) => Math.max(1, Math.floor((width + cardGap) / (card + cardGap)));

/** Where a card or gap sits. Columns are half a card wide, so rows of odd and even length can both be centered. */
export interface PlacedCell {
  /** Vehicle id, or absent for a gap. */
  id?: string;
  row: number;
  column: number;
  span: number;
}

export interface CardLayout {
  /** Widest row, in cards. */
  columns: number;
  cells: PlacedCell[];
  /** Some row with gaps in it is too wide for the screen, so it wraps without them. */
  gapsDropped: boolean;
}

/**
 * Lays vehicles out in rows of equal-width cards, each row centered. Every row that fits the width
 * keeps its gaps; one that doesn't drops them and wraps.
 */
export function layoutCards(ids: string[], placements: Record<string, CardPlacement>, width: number): CardLayout {
  const authored: { id?: string; size: number }[][] = [[]];
  ids.forEach((id, i) => {
    const { gapBefore = 0, gapAfter = 0, endsRow } = placements[id] ?? {};
    const row = authored[authored.length - 1];
    if (gapBefore > 0) row.push({ size: gapBefore });
    row.push({ id, size: 1 });
    if (gapAfter > 0) row.push({ size: gapAfter });
    if (endsRow && i < ids.length - 1) authored.push([]);
  });

  const lengthOf = (row: { size: number }[]) => row.reduce((total, cell) => total + cell.size, 0);
  const wrapAt = columnsThatFit(width, comfortableCard);
  let gapsDropped = false;
  const rows = authored.flatMap(row => {
    if (lengthOf(row) <= columnsThatFit(width, narrowestCard)) return [row];
    const cards = row.filter(cell => cell.id);
    if (cards.length < row.length) gapsDropped = true;
    return Array.from({ length: Math.ceil(cards.length / wrapAt) }, (_, i) => cards.slice(i * wrapAt, (i + 1) * wrapAt));
  });

  const columns = Math.max(1, ...rows.map(lengthOf));
  const cells = rows.flatMap((row, r) => {
    let column = columns - lengthOf(row) + 1;
    return row.map(({ id, size }) => {
      const cell = { id, row: r + 1, column, span: size * 2 };
      column += cell.span;
      return cell;
    });
  });
  return { columns, cells, gapsDropped };
}
