# Newsletter and deployment setup

What the newsletter signup on the [live website](https://rollinasiarestaurant.com) needs in order to work.

[← Back to the README](../README.md)

**In short:** one secret key in Vercel, four DNS records for Resend, and the domain pointed at Vercel. Visitors are only subscribed after they confirm by email.

Vercel project: [rollinasiarestaurant-website](https://vercel.com/girardjustin1s-projects/rollinasiarestaurant-website)

Resend segment: **Rollin’ Asia Newsletter**. Both website forms use this segment; Storybook remains a simulation and never calls Resend.

## 1. Server credential

In [Vercel environment variables](https://vercel.com/girardjustin1s-projects/rollinasiarestaurant-website/settings/environment-variables), add `RESEND_API_KEY` for **Production** and **Preview**. Use a dedicated Resend key with **full access**, because the integration creates and updates Contacts as well as sending confirmation emails. A sending-only key cannot manage Contacts. Store it as a secret; do not put it in the repository or prefix it with `VITE_`.

Sender, segment ID, and the production site URL have already been configured. A separate `NEWSLETTER_TOKEN_SECRET` can optionally be added; otherwise the confirmation signing key is derived cryptographically from the server API key. Changing either key invalidates outstanding confirmation links.

## 2. Resend DNS verification in Squarespace

The domain’s public nameservers point to Squarespace. In the DNS settings for `rollinasiarestaurant.com`, add these exact records supplied by Resend. Keep the existing Google Workspace MX record (`smtp.google.com`) and existing mail-related records in place. The MX below belongs to the **send** subdomain, not the root domain.

| Type  | Host/name           | Value                                                                                                                                                                                                                        | Priority | TTL          |
| ----- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------ |
| TXT   | `resend._domainkey` | `p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDYDXcrblNO7djlrIftvks73PTvkfj7y49bO0ec8S50M00HX2O4LUbmAn1zSq4+vqd3aPuDZi5REknIah9cymJ6i1Hxm6ml44MGY63ECL5tX2a4vEK8HBHpj2sNd7sRfnccuo4Q5NxjpYpjp+gHRoY+cz5qHi3hN/MMFkeWC50EHwIDAQAB` | —        | Auto/default |
| MX    | `send`              | `feedback-smtp.us-east-1.amazonses.com`                                                                                                                                                                                      | 10       | Auto/default |
| TXT   | `send`              | `v=spf1 include:amazonses.com ~all`                                                                                                                                                                                          | —        | Auto/default |
| CNAME | `rsend`             | `send.forge.rmta.net`                                                                                                                                                                                                        | —        | Auto/default |

After the records are published, start verification for `rollinasiarestaurant.com` in Resend. Receiving is disabled in Resend; Google Workspace continues to receive business mail.

## 3. Website domain on Vercel

The domain is attached to the Vercel project, and Vercel now recognizes its DNS configuration. The published root-domain A record is `216.150.16.1`. Vercel currently recommends these root-domain A records:

| Type | Host/name | Value          |
| ---- | --------- | -------------- |
| A    | `@`       | `216.150.1.1`  |
| A    | `@`       | `216.150.16.1` |

Preserve Google Workspace MX and TXT records when adjusting website DNS. Recheck Vercel’s domain settings before applying records, since Vercel can update its recommendations. DNS caches can take time to catch up after changes.

## Signup behavior

- `POST /api/newsletter` validates the address, explicit newsletter consent, source, and language. It rejects cross-origin submissions and oversized/non-JSON requests and silently discards the hidden bot field.
- A new contact is stored as pending and globally unsubscribed, outside the newsletter segment. Resend sends a branded confirmation email in English or Simplified Chinese.
- The confirmation link expires after 48 hours. Opening it is read-only; the visitor presses **Confirm my signup** to activate the subscription. This prevents email scanners from subscribing people automatically.
- Confirmation uses the signed, expiring token as its authorization, so it works when an email browser omits `Origin` or sends `null`. Explicit foreign origins are rejected. The public signup endpoint continues to require a same-origin request.
- Confirmation adds the contact to the segment, records the confirmation timestamp, clears the token hash, and enables the new subscription.
- Existing confirmed contacts and prior global unsubscribes are preserved. Replaying an old confirmation link cannot reverse an unsubscribe.
- Confirmation requests are limited per email address using persistent Resend properties: at least 60 seconds between attempts and at most three per hour. Resend’s idempotency key deduplicates concurrent sends in the same minute. These are email-level controls, not a distributed IP firewall.
- Resend remains the source of truth for subscriber and unsubscribe state. No Sheet or separate database is used.

The setup uses the existing red-and-cream forms, square buttons, and translations. The public website uses the live Vercel API; isolated Storybook stories retain preview behavior. For local API testing use Vercel Dev with the server variables configured; the ordinary Vite development server only serves the frontend.

A live test with the approved recipient can run after the server key, domain verification, and public confirmation URL are ready.
