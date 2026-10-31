import { business } from './business';
import { cateringContact, cateringGroups } from './catering';
import { categories, menuItems } from './menu';
import { instagramUrl } from './navigation';

export const siteUrl = 'https://rollinasiarestaurant.com';
// The name Google shows above search results; the alternates help it connect other spellings.
export const siteName = 'Rollin’ Asia Restaurant';
const alternateNames = ['Rollin’ Asia', 'Rollin Asia', 'Rollin Asia Restaurant'];

const telephone = (phone: string) =>
  `+1-${phone.replace(/\D/g, '').replace(/^1?(\d{3})(\d{3})(\d{4})$/, '$1-$2-$3')}`;

// schema.org Restaurant details for search engines, built only from the confirmed business data
// that the site also shows visitors. Opening hours and regular-menu prices are left out until
// they are confirmed and displayed; catering prices are the restaurant-supplied menu.
export function restaurantStructuredData() {
  const [street, city, regionAndPostcode] = (business.address ?? '').split(', ');
  const [region, postalCode] = (regionAndPostcode ?? '').split(' ');
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${siteUrl}/#restaurant`,
    name: 'Rollin’ Asia',
    alternateName: alternateNames,
    slogan: 'Good Food. Good Mood.',
    description:
      'Chinese comfort food, made with Joy: noodles, dumplings, rice bowls, and katsu in Woburn, MA, with catering for office lunches and gatherings.',
    url: `${siteUrl}/`,
    logo: `${siteUrl}/brand/logo-english.svg`,
    image: [
      `${siteUrl}/images/social/rollinasia-good-food-good-mood-v1.jpg`,
      `${siteUrl}/images/campaign-20.webp`,
    ],
    telephone: business.phone ? telephone(business.phone) : undefined,
    email: business.email,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'catering',
        email: cateringContact.email,
        telephone: telephone(cateringContact.phone),
      },
    ],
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
    hasMenu: [
      {
        '@type': 'Menu',
        '@id': `${siteUrl}/#menu`,
        name: 'Rollin’ Asia menu',
        url: `${siteUrl}/`,
        hasMenuSection: categories.map((category) => ({
          '@type': 'MenuSection',
          name: category.name,
          url: `${siteUrl}/#${category.id}`,
          hasMenuItem: menuItems
            .filter((item) => item.category === category.id)
            .map((item) => ({
              '@type': 'MenuItem',
              name: item.name,
              description: item.description,
              url: `${siteUrl}/#${item.id}`,
              image: `${siteUrl}/images/${item.image}.webp`,
            })),
        })),
      },
      {
        '@type': 'Menu',
        '@id': `${siteUrl}/catering#menu`,
        name: 'Rollin’ Asia catering menu',
        url: `${siteUrl}/catering`,
        description: `Catering orders need at least ${cateringContact.advanceDays} days’ notice.`,
        hasMenuSection: cateringGroups.map((group) => ({
          '@type': 'MenuSection',
          name: group.name,
          hasMenuItem: group.dishes.map((dish) => ({
            '@type': 'MenuItem',
            name: dish.name,
            description: dish.description,
            offers: dish.portions.map((portion) => ({
              '@type': 'Offer',
              name: portion.label,
              price: portion.price.toFixed(2),
              priceCurrency: 'USD',
            })),
          })),
        })),
      },
    ],
  };
}

// One structured-data block per page: the Restaurant plus the WebSite that names the site.
export function siteStructuredData() {
  const { '@context': context, ...restaurant } = restaurantStructuredData();
  return {
    '@context': context,
    '@graph': [
      restaurant,
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: siteName,
        alternateName: alternateNames,
        url: `${siteUrl}/`,
        inLanguage: ['en-US', 'zh-CN'],
        publisher: { '@id': restaurant['@id'] },
      },
    ],
  };
}
