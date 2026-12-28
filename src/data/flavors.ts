export type FlavorId = 'classic' | 'shrek' | 'rasp' | 'green' | 'tropical' | 'light';

export type Flavor = {
  id: FlavorId;
  name: string;
  ghost: string;
  note: string;
  can: string;
  width: number;
  height: number;
  alt: string;
  tabHint: string;
};

export const flavors: Flavor[] = [
  {
    id: 'classic',
    name: 'Xtreme Classic',
    ghost: 'Classic',
    note: 'The original energy drink.',
    can: '/cans/can-2.webp',
    width: 587,
    height: 934,
    alt: 'Xtreme Classic 330 ml can, royal blue and metallic silver with an X emblem',
    tabHint: 'Original',
  },
  {
    id: 'shrek',
    name: 'Shrek Attack',
    ghost: 'Attack',
    note: 'Muscat grape.',
    can: '/cans/can-1.webp',
    width: 684,
    height: 876,
    alt: 'Xtreme Shrek Attack can, turquoise and lime with an X emblem',
    tabHint: 'Muscat grape',
  },
  {
    id: 'rasp',
    name: 'Rasp and Furious',
    ghost: 'Furious',
    note: 'Raspberry.',
    can: '/cans/can-3.webp',
    width: 609,
    height: 947,
    alt: 'Xtreme Rasp and Furious can, turquoise and pink with an X emblem',
    tabHint: 'Raspberry',
  },
  {
    id: 'green',
    name: 'Green Maniac',
    ghost: 'Maniac',
    note: 'Green apple.',
    can: '/cans/can-4.webp',
    width: 817,
    height: 1022,
    alt: 'Xtreme Green Maniac can, green and lime with an X emblem',
    tabHint: 'Green apple',
  },
  {
    id: 'tropical',
    name: 'Tropical Orange',
    ghost: 'Orange',
    note: 'Grapefruit and pineapple.',
    can: '/cans/can-5.webp',
    width: 817,
    height: 1052,
    alt: 'Xtreme Tropical Orange can, orange and yellow with an X emblem',
    tabHint: 'Grapefruit and pineapple',
  },
  {
    id: 'light',
    name: 'Xtremely Light',
    ghost: 'Light',
    note: 'The lighter alternative.',
    can: '/cans/can-6.webp',
    width: 719,
    height: 1020,
    alt: 'Xtreme Xtremely Light can, sky blue and silver with an X emblem',
    tabHint: 'Lighter alternative',
  },
];

export const moments = [
  {
    id: 'work',
    title: 'Work',
    line: 'For the last stretch of the day, when the list is still open.',
  },
  {
    id: 'study',
    title: 'Study',
    line: 'For the final chapter before the notes go back on the shelf.',
  },
  {
    id: 'drives',
    title: 'Long drives',
    line: 'For the miles between leaving and getting there.',
  },
  {
    id: 'trail',
    title: 'Trail',
    line: 'For the climb before the view opens up.',
  },
];
