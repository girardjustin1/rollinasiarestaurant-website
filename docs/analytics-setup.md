# Google Analytics and visitor consent

How visits to the [live website](https://rollinasiarestaurant.com) are counted, and how visitors choose.

[← Back to the README](../README.md)

**In short:** nothing is sent to Google until a visitor presses **Accept**. Deny is remembered. The choice can be changed from the footer at any time.

The GA4 web stream is `G-WRPE10PWXQ` for `https://rollinasiarestaurant.com`.
The public measurement ID lives in `src/data/analytics.ts`. It is not a secret and
does not require a server API key or a Vercel environment variable.

## Visitor behavior

- All site pages show a compact red-and-cream panel at the bottom left on desktop
  and tablet, with equally prominent **Accept** and **Deny** buttons.
- Before Accept, the site does not load the Google tag or send analytics requests,
  including cookieless consent pings. This is Google's basic consent-mode approach.
- Accept loads GA4 with analytics storage granted. Advertising storage, advertising
  user data, ad personalization, Google signals, and ad personalization signals remain off.
- Deny is remembered and leaves GA4 unloaded on later page loads.
- The **Analytics preferences** footer button reopens the choice. Revoking consent
  sets Google's GA4 opt-out flag immediately, updates consent, and removes this
  site's `_ga` cookies. It does not change newsletter consent or language settings.
- Preferences sync across tabs. If local storage is blocked, a choice works for
  the current page and visitors are asked again on their next page load.
- The newsletter popup waits until the analytics banner is dismissed.
- The banner and footer control are available in English and Simplified Chinese.

## Measuring pages

GA4 starts only after acceptance, using `gtag('config', measurementId)` once per
document. Page navigation uses normal page loads, so no additional SPA listener
or duplicate manual `page_view` event is needed. The configured page location
excludes query strings and fragments.

Review **Enhanced measurement** in the GA4 web stream to choose which automatic
events you want. This change adds no custom events and sends no newsletter email
addresses, confirmation tokens, or form field values to GA4.

## Preview and release checks

`npm run dev` displays the banner and stores the choice but does not load GA4,
so local design work does not enter the live reports. Production builds, including
Vercel Preview deployments, use the real ID after acceptance.

1. Open a fresh browser session on the Preview deployment. Before choosing, verify
   there are no requests to `googletagmanager.com` or `google-analytics.com`.
2. Choose Deny, then reload and navigate to another page. GA4 should remain absent.
3. Reopen **Analytics preferences**, choose Accept, and check that the Google tag
   loads once and the visit appears in GA4 Realtime or Tag Assistant.
4. Navigate between Menu, Catering, and Our Story. The choice should persist and
   page views should not be duplicated.
5. Reopen preferences and choose Deny. Confirm Google's `ga-disable-G-WRPE10PWXQ`
   flag is true and `_ga` cookies are removed. On reload, no Google tag should load.
6. Check the mobile banner, keyboard focus, and Simplified Chinese wording.

The branch can be reviewed and tested before merging to `main`. The GA4 property
and web stream must exist in the user's Google Analytics account; this code does
not create or change them.

More from Google: [consent mode](https://developers.google.com/tag-platform/security/concepts/consent-mode),
[consent setup](https://developers.google.com/tag-platform/security/guides/consent),
[GA4 opt-out](https://developers.google.com/tag-platform/security/guides/privacy),
and [page views](https://developers.google.com/analytics/devguides/collection/ga4/views).
