export type Paint = {
  // Name as printed on the bottle
  name: string;
  // Current name, when the range has renamed the paint since the bottle was bought
  newName?: string;
};

export type PaintGroup = {
  id: string;
  name: string;
  // Lid color is how the pots are told apart on the shelf, e.g. 'white', 'black'
  lidColor?: string;
  paints: Paint[];
};

export type PaintRange = {
  id: string;
  brand: string;
  line: string;
  groups: PaintGroup[];
};
