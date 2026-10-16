export type CateringPortion = { label: string; price: number };
export type CateringDish = {
  id: string;
  name: string;
  description?: string;
  chiliCount?: 1 | 3;
  portions: CateringPortion[];
};

// Transcribed from the catering menu supplied by the restaurant.
// Tray capacities and guest yields are not specified; do not infer servings.
export const cateringContact = {
  email: 'catering@rollinasiarestaurant.com',
  phone: '(857) 233-7099',
  phoneHref: 'tel:+18572337099',
  advanceDays: 3,
};

export const cateringGroups: {
  id: 'appetizers' | 'entrees' | 'sides';
  name: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  dishes: CateringDish[];
}[] = [
  {
    id: 'appetizers',
    name: 'Appetizers',
    intro: 'A little of this. A little of that. Plenty to pass around.',
    image: 'catering-appetizers',
    imageAlt: 'Illustrative catering trays of chicken wings, chive dumplings, and fresh salads',
    dishes: [
      {
        id: 'chicken-wings',
        name: 'Fried chicken wings',
        portions: [
          { label: '30 pieces', price: 40 },
          { label: '60 pieces', price: 80 },
        ],
      },
      {
        id: 'chive-dumplings',
        name: 'Fried chive dumplings',
        portions: [
          { label: '20 pieces', price: 20 },
          { label: '40 pieces', price: 40 },
        ],
      },
      {
        id: 'chicken-larb',
        name: 'Chicken larb with salad',
        chiliCount: 3,
        description: 'Ground chicken tossed with mint, shallots, chili, lime, and fish sauce.',
        portions: [
          { label: '42 oz', price: 30 },
          { label: 'Half tray', price: 50 },
        ],
      },
      {
        id: 'tomato-cucumber',
        name: 'Tomato cucumber salad',
        description: 'Cherry tomatoes, Persian cucumbers, shallots, avocado oil, and fish sauce.',
        portions: [
          { label: '42 oz', price: 30 },
          { label: 'Half tray', price: 60 },
        ],
      },
      {
        id: 'fried-eggplant',
        name: 'Fried eggplant',
        description: 'With ginger miso dressing.',
        portions: [
          { label: '42 oz', price: 30 },
          { label: 'Half tray', price: 60 },
        ],
      },
      {
        id: 'papaya-salad',
        name: 'Papaya salad',
        chiliCount: 3,
        portions: [
          { label: '42 oz', price: 30 },
          { label: 'Half tray', price: 60 },
        ],
      },
    ],
  },
  {
    id: 'entrees',
    name: 'Entrées',
    intro: 'The heart of the spread. Made for a table full of good company.',
    image: 'catering-entrees',
    imageAlt: 'Illustrative catering trays of lemongrass chicken, curries, shaking beef, and rice',
    dishes: [
      {
        id: 'lemongrass-chicken',
        name: 'Grilled lemongrass chicken',
        description:
          'Juicy chicken thighs marinated with fresh lemongrass, garlic, ginger, and fish sauce.',
        portions: [
          { label: 'Half tray', price: 85 },
          { label: 'Full tray', price: 160 },
        ],
      },
      {
        id: 'shaking-beef',
        name: 'Shaking beef (Loc Lac)',
        description: 'Marinated chuck-eye cubes, wok-seared with garlic and butter.',
        portions: [{ label: '48 oz', price: 150 }],
      },
      {
        id: 'massaman-curry',
        name: 'Yellow Massaman curry',
        description: 'Chicken or tofu with potatoes and bell peppers. Peanuts optional.',
        portions: [
          { label: 'Half tray', price: 90 },
          { label: 'Full tray', price: 175 },
        ],
      },
      {
        id: 'green-curry',
        name: 'Green curry',
        chiliCount: 1,
        description: 'Chicken or tofu with eggplant, potatoes, bell peppers, and basil.',
        portions: [
          { label: 'Half tray', price: 90 },
          { label: 'Full tray', price: 175 },
        ],
      },
    ],
  },
  {
    id: 'sides',
    name: 'For the table',
    intro: 'A little something to bring it all together.',
    dishes: [
      {
        id: 'white-rice',
        name: 'White rice',
        portions: [
          { label: 'Half tray', price: 20 },
          { label: 'Full tray', price: 40 },
        ],
      },
    ],
  },
];

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});
export const cateringPrice = (price: number) => usd.format(price);
export const cateringEmailHref = `mailto:${cateringContact.email}?subject=${encodeURIComponent('Catering inquiry — Rollin’ Asia')}`;
