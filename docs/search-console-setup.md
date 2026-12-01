# Google Search Console

How Google finds the pages of the [live website](https://rollinasiarestaurant.com).

[← Back to the README](../README.md)

**In short:** the sitemap lists three pages. Submit it once in Search Console, then use URL inspection to ask Google to look again after big changes.

The production sitemap is https://rollinasiarestaurant.com/sitemap.xml.
It lists the three canonical pages: the menu at `/`, `/catering`, and `/our-story`.
The aliases `/menu` and `/home` point to the menu's canonical URL and are omitted
to avoid submitting duplicates. API endpoints and URL fragments are not pages
in the sitemap. Update `public/sitemap.xml` when adding a new canonical page.

The sitemap is also advertised in https://rollinasiarestaurant.com/robots.txt.
Public pages and assets can be crawled; `/api/` endpoints are excluded.

In the verified Search Console property for `rollinasiarestaurant.com`, open
**Sitemaps**, submit `https://rollinasiarestaurant.com/sitemap.xml`, and check the
processing status. A URL-prefix property may show a field for only `sitemap.xml`.
The site files do not complete Search Console ownership verification or submit
the sitemap to the account automatically.

Use **URL inspection** to inspect the three page URLs and request indexing if
needed. Google determines when to crawl and index the pages.

[Google's sitemap documentation](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
