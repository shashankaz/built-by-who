// Written by buildbywho-art/export.mjs together with the pictures in public/street. Don't edit by hand.

/** Left, top, width and height, as parts of the picture. */
export type Area = [number, number, number, number];

/** The window of each neighbour's shop, where its site plays. */
export const neighbourWindow: Area = [0.12778, 0.38571, 0.52222, 0.37778];

type Places = { board: Area; front: Area; up: Area; sign: Area };

export const street: { wide: Places; tall: Places } = {
  wide: {
    board: [0.47763, 0.3363, 0.3989, 0.13934],
    front: [0.49, 0.5, 0.38, 0.36],
    up: [0.6, 0.04, 0.275, 0.255],
    sign: [0.7919, 0.63675, 0.03417, 0.03006],
  },
  tall: {
    board: [0.06465, 0.3363, 0.87039, 0.13934],
    front: [0.09164, 0.5, 0.82915, 0.36],
    up: [0.33166, 0.04, 0.60004, 0.255],
    sign: [0.75038, 0.63675, 0.07456, 0.03006],
  },
};
