import { business } from './business';
import { categories, menuItems } from './menu';
import { instagramUrl } from './navigation';

export const siteUrl = 'https://rollinasiarestaurant.com';

// schema.org Restaurant details for search engines, built only from confirmed business data.
// Opening hours are left out until they are confirmed in business.ts.
export function restaurantStructuredData() {
  const [street, city, regionAndPostcode] = (business.address ?? '').split(', ');
  const [region, postalCode] = (regionAndPostcode ?? '').split(' ');
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${siteUrl}/#restaurant`,
    name: 'Rollin’ Asia',
    alternateName: 'Rollin Asia',
    slogan: 'Good Food. Good Mood.',
    description:
      'Chinese comfort food, made with Joy. Noodles, dumplings, rice bowls, and crispy favorites for takeout and delivery in Woburn, MA.',
    url: `${siteUrl}/`,
    logo: `${siteUrl}/brand/logo-english.svg`,
    image: [
      `${siteUrl}/images/social/rollinasia-good-food-good-mood-v1.jpg`,
      `${siteUrl}/images/campaign-20.webp`,
    ],
    telephone: business.phone
      ? `+1-${business.phone.replace(/\D/g, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3')}`
      : undefined,
    email: business.email,
    address: business.address
      ? {
          '@type': 'PostalAddress',
          streetAddress: street,
          addressLocality: city,
          addressRegion: region,
          postalCode,
          addressCountry: 'US',
        }
      : undefined,
    hasMap: business.directionsUrl,
    geo: business.geo ? { '@type': 'GeoCoordinates', ...business.geo } : undefined,
    servesCuisine: ['Chinese', 'Noodles', 'Dumplings'],
    sameAs: [instagramUrl],
    hasMenu: {
      '@type': 'Menu',
      url: `${siteUrl}/`,
      hasMenuSection: categories.map((category) => ({
        '@type': 'MenuSection',
        name: category.name,
        hasMenuItem: menuItems
          .filter((item) => item.category === category.id)
          .map((item) => ({
            '@type': 'MenuItem',
            name: item.name,
            description: item.description,
            image: `${siteUrl}/images/${item.image}.webp`,
          })),
      })),
    },
  };
}
