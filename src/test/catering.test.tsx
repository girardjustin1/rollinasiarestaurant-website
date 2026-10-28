import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { CateringPage } from '../pages/CateringPage';
import { CateringMenu } from '../components/CateringMenu';
import { cateringEmailHref } from '../data/catering';

describe('The supplied catering menu', () => {
  it('preserves piece counts, weights, and the menu’s different portion prices', () => {
    render(<CateringMenu />);
    expect(screen.getAllByRole('article')).toHaveLength(11);
    for (const [name, portions] of [
      [
        'Fried chicken wings',
        [
          ['30 pieces', '$40'],
          ['60 pieces', '$80'],
        ],
      ],
      [
        'Fried chive dumplings',
        [
          ['20 pieces', '$20'],
          ['40 pieces', '$40'],
        ],
      ],
      [
        'Chicken larb with salad',
        [
          ['42 oz', '$30'],
          ['Half tray', '$50'],
        ],
      ],
      [
        'Tomato cucumber salad',
        [
          ['42 oz', '$30'],
          ['Half tray', '$60'],
        ],
      ],
      [
        'Grilled lemongrass chicken',
        [
          ['Half tray', '$85'],
          ['Full tray', '$160'],
        ],
      ],
      ['Shaking beef (Loc Lac)', [['48 oz', '$150']]],
      [
        'Yellow Massaman curry',
        [
          ['Half tray', '$90'],
          ['Full tray', '$175'],
        ],
      ],
      [
        'White rice',
        [
          ['Half tray', '$20'],
          ['Full tray', '$40'],
        ],
      ],
    ] as const) {
      const dish = screen.getByRole('article', { name });
      const terms = within(dish).getAllByRole('term');
      const values = within(dish).getAllByRole('definition');
      expect(terms.map((t) => t.textContent)).toEqual(portions.map((p) => p[0]));
      expect(values.map((v) => v.textContent)).toEqual(portions.map((p) => p[1]));
    }
    for (const name of ['Chicken larb with salad', 'Papaya salad']) {
      expect(
        within(screen.getByRole('article', { name })).getByRole('button', {
          name: `Spice icon: Hot for ${name}. Play chili animation`,
        }),
      ).toBeInTheDocument();
    }
    expect(
      within(screen.getByRole('article', { name: 'Green curry' })).getByRole('button', {
        name: 'Spice icon: Mild for Green curry. Play chili animation',
      }),
    ).toBeInTheDocument();
    expect(screen.queryByText('Heat idea')).not.toBeInTheDocument();
  });

  it('keeps noodle sizes and pricing by inquiry, with no invented guest yields', () => {
    render(<CateringMenu />);
    const noodles = screen.getByRole('region', { name: /More noodles/ });
    expect(within(noodles).getByText('Shaanxi mixed noodles')).toBeInTheDocument();
    expect(within(noodles).getByText('Zha jiang mian')).toBeInTheDocument();
    expect(
      within(noodles).getByText(/Tray sizes and pricing are confirmed with your inquiry/),
    ).toBeInTheDocument();
    expect(within(noodles).queryByRole('definition')).not.toBeInTheDocument();
    expect(screen.queryByText(/serves \d+/i)).not.toBeInTheDocument();
  });

  it('uses the supplied contact details and advance notice without a checkout', () => {
    render(<CateringPage />);
    expect(screen.getByRole('link', { name: /Let’s talk catering/ })).toHaveAttribute(
      'href',
      cateringEmailHref,
    );
    const inquiry = screen.getByRole('region', { name: /Got a reason/ });
    expect(within(inquiry).getByRole('link', { name: '(585) 406-9138' })).toHaveAttribute(
      'href',
      'tel:+15854069138',
    );
    expect(
      within(inquiry).getByRole('link', { name: 'catering@rollinasiarestaurant.com' }),
    ).toHaveAttribute('href', 'mailto:catering@rollinasiarestaurant.com');
    expect(
      within(screen.getByRole('complementary', { name: 'Catering advance notice' })).getByText(
        '3 days in advance.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /add to cart|checkout|place order/i }),
    ).not.toBeInTheDocument();
  });
});
