import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MenuPage } from '../pages/MenuPage';
import { CateringPage } from '../pages/CateringPage';
import { OurStoryPage } from '../pages/OurStoryPage';
import { pageMetadata, routes } from '../data/pages';
import { restaurantStructuredData, siteStructuredData } from '../data/structured-data';
import { menuItems, noodleConcepts } from '../data/menu';
import { cateringGroups } from '../data/catering';

describe('page metadata', () => {
  it('uses the approved titles, descriptions, and canonicals', () => {
    expect(pageMetadata.menu).toEqual({
      canonical: '/',
      title: 'Rollin’ Asia | Chinese Noodles & Dumplings in Woburn, MA',
      shareTitle: 'Chinese Noodles & Dumplings in Woburn | Rollin’ Asia',
      description:
        'Explore Chinese noodles, pork and vegetable dumplings, rice bowls, and katsu at Rollin’ Asia, 486 Main Street in Woburn, MA. View our menu.',
    });
    expect(pageMetadata.catering.title).toBe('Chinese Catering in Woburn, MA | Rollin’ Asia');
    expect(pageMetadata.story.title).toBe('Our Story | Rollin’ Asia Chinese Restaurant in Woburn');
  });

  it('keeps /menu and /home as aliases of the homepage', () => {
    expect(routes['/menu'].canonical).toBe('/');
    expect(routes['/home'].canonical).toBe('/');
  });
});

describe('Restaurant structured data', () => {
  const data = restaurantStructuredData();
  const [menu, catering] = data.hasMenu;
  const listed = menu.hasMenuSection.flatMap((section) =>
    section.hasMenuItem.map((item) => item.name),
  );

  it('keeps the restaurant identity and confirmed contact details', () => {
    expect(data['@id']).toBe('https://rollinasiarestaurant.com/#restaurant');
    expect(data.telephone).toBe('+1-585-406-9138');
    expect(data.address?.streetAddress).toBe('486 Main St');
    expect(data.contactPoint[0].email).toBe('catering@rollinasiarestaurant.com');
  });

  it('lists only confirmed dishes, without regular-menu prices or unconfirmed hours', () => {
    expect(listed).toEqual(menuItems.map((item) => item.name));
    for (const concept of noodleConcepts) expect(listed).not.toContain(concept.name);
    expect(JSON.stringify(menu)).not.toContain('price');
    expect(data).not.toHaveProperty('openingHoursSpecification');
  });

  it('prices catering from the supplied menu', () => {
    const offers = catering.hasMenuSection.flatMap((section) =>
      section.hasMenuItem.flatMap((item) => ('offers' in item ? item.offers : [])),
    );
    const supplied = cateringGroups.flatMap((group) =>
      group.dishes.flatMap((dish) => dish.portions),
    );
    expect(offers.map((offer) => [offer.name, Number(offer.price)])).toEqual(
      supplied.map((portion) => [portion.label, portion.price]),
    );
  });
});

describe('visible local content', () => {
  it('states the location near the menu hero and links to catering and our story', () => {
    render(<MenuPage />);
    expect(
      screen.getByText('Chinese noodles, dumplings, rice bowls, and katsu in Woburn, MA.'),
    ).toBeInTheDocument();
    expect(screen.getByText(/Find us at 486 Main Street in Woburn\./)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explore catering' })).toHaveAttribute(
      'href',
      '/catering',
    );
    expect(screen.getByRole('link', { name: 'Meet our family' })).toHaveAttribute(
      'href',
      '/our-story',
    );
    expect(screen.getByRole('heading', { name: 'Frozen dumpling packs', level: 2 })).toBeVisible();
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByRole('link', { name: '(585) 406-9138' })).toHaveAttribute(
      'href',
      'tel:+15854069138',
    );
  });

  it('names Woburn, office lunches, and the notice on the catering page', () => {
    render(<CateringPage />);
    expect(screen.getByText(/Office lunch and gathering catering in Woburn, MA/)).toBeVisible();
    expect(screen.getByRole('link', { name: 'View our menu' })).toHaveAttribute('href', '/');
  });

  it('links the story page back to the menu', () => {
    render(<OurStoryPage />);
    expect(screen.getAllByRole('link', { name: 'View our menu' })[0]).toHaveAttribute('href', '/');
  });
});

describe('site name', () => {
  it('names the site for Google and links it to the restaurant', () => {
    const graph = siteStructuredData()['@graph'];
    const site = graph.find((node) => node['@type'] === 'WebSite');
    expect(site).toMatchObject({
      name: 'Rollin’ Asia Restaurant',
      url: 'https://rollinasiarestaurant.com/',
      publisher: { '@id': 'https://rollinasiarestaurant.com/#restaurant' },
    });
    expect(site?.alternateName).toContain('Rollin’ Asia');
    expect(graph.find((node) => node['@type'] === 'Restaurant')).not.toHaveProperty('@context');
  });
});
