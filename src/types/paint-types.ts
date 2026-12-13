export interface PaintGroup {
  id: string;
  name: string;
  // Lid color is how the pots are told apart on the shelf, e.g. 'white', 'black'
  lidColor?: string;
  paints: string[];
}

export interface PaintRange {
  id: string;
  brand: string;
  line: string;
  groups: PaintGroup[];
}
