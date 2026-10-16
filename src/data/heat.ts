export type HeatLevel = 1 | 2 | 3 | 'extra-hot';

export const heatLabels: Record<HeatLevel, string> = {
  1: 'Mild',
  2: 'Medium',
  3: 'Hot',
  'extra-hot': 'Extra hot',
};

export const heatReactions: Record<HeatLevel, string> = {
  1: 'A little wiggle. A little warmth.',
  2: 'Two to tango. Things are warming up.',
  3: 'The whole pepper crew came to party.',
  'extra-hot': 'Okay, who invited the tiny volcano?',
};
