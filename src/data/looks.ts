/** Outfits for the lookbook. Positions are percentages of the stage; edit them to move a piece or its hotspot. */
export interface LookPiece {
  slug: string;
  color: string;
  /** Left, top and width of the piece image, as a percentage of the stage. */
  box: { left: number; top: number; width: number };
  /** Where the hotspot sits, as a percentage of the stage. */
  spot: { x: number; y: number };
}

export interface Look {
  id: string;
  name: string;
  pieces: LookPiece[];
}

export const looks: Look[] = [
  {
    id: "look-1",
    name: "Easy layers",
    pieces: [
      { slug: "straight-trousers", color: "Sand", box: { left: 5, top: 18.5, width: 90 }, spot: { x: 50, y: 70 } },
      { slug: "linen-overshirt", color: "Olive", box: { left: 8, top: -14.5, width: 84 }, spot: { x: 50, y: 27 } },
    ],
  },
  {
    id: "look-2",
    name: "Weekend hoodie",
    pieces: [
      { slug: "easy-trousers", color: "Ink", box: { left: 5, top: 18.5, width: 90 }, spot: { x: 50, y: 70 } },
      { slug: "pullover-hoodie", color: "Clay", box: { left: 8, top: -14.5, width: 84 }, spot: { x: 50, y: 25 } },
    ],
  },
];
