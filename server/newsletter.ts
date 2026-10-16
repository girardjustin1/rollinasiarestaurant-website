import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

type Properties = Record<string, string | number | null>;
type Contact = {
  id: string;
  unsubscribed: boolean;
  properties?: Record<
    string,
    string | number | null | { value: string | number | null; type: string }
  >;
};
type Locale = 'en' | 'zh-CN';
type Token = { id: string; language: Locale; issued: number; expires: number };
type Options = {
  env?: Record<string, string | undefined>;
  fetcher?: typeof fetch;
  now?: () => number;
};

const segmentFallback = 'faf714f5-28d3-4f38-99e1-50ebf350fc95';
const apiUrl = 'https://api.resend.com';
const lifetime = 48 * 60 * 60 * 1000;
const accepted = () =>
  Response.json({ ok: true }, { status: 202, headers: { 'Cache-Control': 'no-store' } });
const hash = (value: string) => createHash('sha256').update(value).digest('hex');
// Resend reads return typed property values; writes use the scalar values.
const contactProperties = (contact: Contact): Properties =>
  Object.fromEntries(
    Object.entries(contact.properties ?? {}).map(([key, property]) => [
      key,
      property !== null && typeof property === 'object' ? property.value : property,
    ]),
  );
const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (value) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[value]!,
  );

class ProviderError extends Error {
  constructor(public status: number) {
    super('Newsletter provider request failed');
  }
}

export function createNewsletterService({
  env = process.env,
  fetcher = fetch,
  now = Date.now,
}: Options = {}) {
  function siteOrigin() {
    const origin =
      env.NEWSLETTER_SITE_URL ||
      (env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
        : 'https://rollinasiarestaurant.com');
    const site = new URL(origin);
    if (
      site.protocol !== 'https:' &&
      site.hostname !== 'localhost' &&
      site.hostname !== '127.0.0.1'
    )
      throw new Error('Invalid newsletter URL');
    return site.origin;
  }

  function config() {
    if (!env.RESEND_API_KEY) throw new Error('Newsletter is not configured');
    return {
      key: env.RESEND_API_KEY,
      secret:
        env.NEWSLETTER_TOKEN_SECRET ||
        createHmac('sha256', env.RESEND_API_KEY)
          .update('rollinasia-newsletter-confirmation-v1')
          .digest('hex'),
      site: siteOrigin(),
      from: env.RESEND_FROM_EMAIL || 'Rollin’ Asia <hello@rollinasiarestaurant.com>',
      segment: env.RESEND_NEWSLETTER_SEGMENT_ID || segmentFallback,
    };
  }

  async function api<T>(
    path: string,
    method = 'GET',
    body?: unknown,
    idempotency?: string,
  ): Promise<T> {
    const { key } = config();
    const response = await fetcher(`${apiUrl}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        ...(idempotency ? { 'Idempotency-Key': idempotency } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new ProviderError(response.status);
    return response.json() as Promise<T>;
  }

  function signature(value: string) {
    return createHmac('sha256', config().secret).update(value).digest('base64url');
  }
  function makeToken(token: Token) {
    const value = Buffer.from(JSON.stringify(token)).toString('base64url');
    return `${value}.${signature(value)}`;
  }
  function readToken(value: string): Token | undefined {
    if (value.length > 1024) return;
    const [payload, signed, extra] = value.split('.');
    if (!payload || !signed || extra) return;
    const expected = Buffer.from(signature(payload));
    const supplied = Buffer.from(signed);
    if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return;
    try {
      const token = JSON.parse(Buffer.from(payload, 'base64url').toString()) as Token;
      if (
        !/^[a-f0-9-]{36}$/i.test(token.id) ||
        !['en', 'zh-CN'].includes(token.language) ||
        !Number.isSafeInteger(token.issued) ||
        !Number.isSafeInteger(token.expires) ||
        token.issued > now() ||
        token.expires <= now() ||
        token.expires - token.issued !== lifetime
      )
        return;
      return token;
    } catch {
      return;
    }
  }

  async function readBody(request: Request) {
    const reader = request.body?.getReader();
    if (!reader) return '';
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 2048) {
        await reader.cancel();
        throw new Error('Body too large');
      }
      chunks.push(value);
    }
    return Buffer.concat(chunks).toString('utf8');
  }

  function sameOrigin(request: Request) {
    const origin = request.headers.get('origin');
    const allowed = [new URL(request.url).origin, config().site];
    return !!origin && allowed.includes(origin);
  }

  function landing(
    language: Locale,
    state: 'confirm' | 'success' | 'inactive' | 'invalid' | 'error',
    token = '',
    responseStatus?: number,
  ) {
    const chinese = language === 'zh-CN';
    const copy = {
      confirm: chinese
        ? ['就差最后一步。', '确认订阅，接收开业消息、厨房故事和最新动态。', '确认订阅']
        : [
            'A little Joy is almost yours.',
            'Confirm your email for opening news, kitchen stories, and good things worth sharing.',
            'Confirm my signup',
          ],
      success: chinese
        ? ['欢迎加入！', '您的邮箱已确认。期待与您分享厨房里的好消息。', '看看菜单']
        : [
            'You’re on the list.',
            'Your email is confirmed. We look forward to sharing a little Joy from our kitchen.',
            'Explore the menu',
          ],
      inactive: chinese
        ? [
            '您的订阅偏好已保存。',
            '您的退订状态仍然保留。如需重新订阅，请联系我们：hello@rollinasiarestaurant.com。',
            '返回网站',
          ]
        : [
            'Your email preferences are saved.',
            'Your unsubscribe preference remains in place. Contact hello@rollinasiarestaurant.com if you’d like to rejoin.',
            'Back to the website',
          ],
      invalid: chinese
        ? ['请重新获取链接。', '此确认链接已过期或无效。请返回网站重新注册。', '返回网站']
        : [
            'Let’s get you a fresh link.',
            'This confirmation link has expired or is invalid. Return to the website to sign up again.',
            'Back to the website',
          ],
      error: chinese
        ? ['暂时无法确认。', '我们目前无法确认您的订阅，请稍后重试此链接。', '返回网站']
        : [
            'A little hiccup.',
            'We couldn’t confirm your signup right now. Please try this link again shortly.',
            'Back to the website',
          ],
    }[state];
    let site = 'https://rollinasiarestaurant.com';
    try {
      site = siteOrigin();
    } catch {
      /* Keep the error page usable with incomplete configuration. */
    }
    const arrow =
      '<svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-left:8px"><path d="m11 37 26-26M11 11h26v26"/></svg>';
    const content =
      state === 'confirm'
        ? `<form method="post" action="/api/newsletter-confirm"><input type="hidden" name="token" value="${escapeHtml(token)}"><button type="submit">${copy[2]} ${arrow}</button></form>`
        : `<a href="${site}">${copy[2]} ${arrow}</a>`;
    return new Response(
      `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${copy[0]} — Rollin’ Asia</title><style>body{margin:0;background:#772622;color:#C63B16;font-family:Arial,sans-serif;min-height:100svh;display:grid;place-items:center}main{box-sizing:border-box;margin:24px;padding:clamp(28px,6vw,64px);max-width:640px;background:#F8F0DD;border:1px solid #C63B16}small{font-weight:bold;letter-spacing:.12em}h1{font:clamp(36px,6vw,58px)/1.05 Georgia,serif}p{font-size:18px;line-height:1.6;color:#772622}button,a{display:inline-block;margin-top:18px;background:#C63B16;color:#F8F0DD;border:0;border-radius:0;padding:18px 24px;font:700 16px Arial,sans-serif;text-decoration:none;cursor:pointer}button:hover,a:hover{background:#772622}button:focus-visible,a:focus-visible{outline:3px solid #772622;outline-offset:4px}</style></head><body><main><small>ROLLIN’ ASIA</small><h1>${copy[0]}</h1><p>${copy[1]}</p>${content}</main></body></html>`,
      {
        status: responseStatus ?? (state === 'invalid' ? 410 : state === 'error' ? 503 : 200),
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
          // Keep the same-origin POST's Origin header for CSRF validation; external requests get no referrer.
          'Referrer-Policy': 'same-origin',
          'X-Content-Type-Options': 'nosniff',
          'Content-Security-Policy':
            "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
        },
      },
    );
  }

  async function subscribe(request: Request) {
    if (request.method !== 'POST')
      return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    try {
      config();
      if (!sameOrigin(request)) return new Response(null, { status: 403 });
      if (!request.headers.get('content-type')?.startsWith('application/json'))
        return new Response(null, { status: 415 });
      let data: Record<string, unknown>;
      try {
        data = JSON.parse(await readBody(request));
      } catch {
        return new Response(null, { status: 400 });
      }
      if (!data || typeof data !== 'object' || Array.isArray(data))
        return new Response(null, { status: 400 });
      if (data.website) return accepted();
      const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
      if (
        email.length > 254 ||
        !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
        data.consent !== true ||
        !['en', 'zh-CN'].includes(String(data.language)) ||
        !['footer', 'opening-popup'].includes(String(data.source))
      )
        return new Response(null, { status: 400 });
      let contact: Contact;
      try {
        contact = await api<Contact>(`/contacts/${encodeURIComponent(email)}`);
      } catch (error) {
        if (!(error instanceof ProviderError) || error.status !== 404) throw error;
        try {
          const created = await api<{ id: string }>('/contacts', 'POST', {
            email,
            unsubscribed: true,
            properties: { ra_status: 'pending' },
          });
          contact = { ...created, unsubscribed: true, properties: { ra_status: 'pending' } };
        } catch (error) {
          if (!(error instanceof ProviderError) || error.status !== 409) throw error;
          contact = await api<Contact>(`/contacts/${encodeURIComponent(email)}`);
        }
      }
      const properties = contactProperties(contact);
      // A public signup must never reverse an existing global unsubscribe or reset a confirmed subscription.
      if (
        properties.ra_status === 'confirmed' ||
        (contact.unsubscribed && properties.ra_status !== 'pending')
      )
        return accepted();
      const time = now();
      const hour = Math.floor(time / 3600000);
      const count =
        properties.ra_request_hour === hour ? Number(properties.ra_request_count || 0) : 0;
      if (time - Number(properties.ra_requested_at || 0) < 60000 || count >= 3) return accepted();
      const issued = Math.floor(time / 60000) * 60000;
      const language = data.language as Locale;
      const token = makeToken({ id: contact.id, language, issued, expires: issued + lifetime });
      await api(`/contacts/${contact.id}`, 'PATCH', {
        properties: {
          ra_language: language,
          ra_source: data.source,
          ra_status: 'pending',
          ra_requested_at: time,
          ra_token_hash: hash(token),
          ra_request_hour: hour,
          ra_request_count: count + 1,
        },
      });
      const link = `${config().site}/api/newsletter-confirm?token=${encodeURIComponent(token)}`;
      const chinese = language === 'zh-CN';
      const title = chinese ? '确认订阅，一起分享好心情。' : 'A little Joy is almost yours.';
      const description = chinese
        ? '请确认您的邮箱，接收开业消息、厨房故事和最新动态。此链接将在48小时后失效。'
        : 'Confirm your email for opening news, kitchen stories, and good things worth sharing. This link expires in 48 hours.';
      const button = chinese ? '确认订阅' : 'Confirm my signup';
      const ignore = chinese
        ? '如果您没有申请订阅，请忽略此邮件。'
        : 'If you didn’t request this, simply ignore this email.';
      await api(
        '/emails',
        'POST',
        {
          from: config().from,
          to: [email],
          reply_to: 'hello@rollinasiarestaurant.com',
          subject: chinese
            ? '请确认订阅 Rollin’ Asia 的最新消息'
            : 'Confirm your signup — a little Joy is on the way',
          text: `Rollin’ Asia\n\n${title}\n\n${description}\n\n${button}: ${link}\n\n${ignore}\n486 Main St, Woburn, MA 01801`,
          html: `<!doctype html><html lang="${language}"><body style="margin:0;background:#772622;padding:32px 16px;font-family:Arial,sans-serif"><table role="presentation" style="width:100%;max-width:600px;margin:auto;background:#F8F0DD;color:#C63B16;border-collapse:collapse"><tr><td style="padding:40px"><p style="font-weight:bold;letter-spacing:2px">ROLLIN’ ASIA</p><h1 style="font-family:Georgia,serif;font-size:40px;line-height:1.1">${title}</h1><p style="font-size:17px;line-height:1.6;color:#772622">${description}</p><p style="margin:32px 0"><a href="${escapeHtml(link)}" style="display:inline-block;padding:18px 24px;background:#C63B16;color:#F8F0DD;text-decoration:none;font-weight:bold">${button}</a></p><p style="font-size:13px;line-height:1.6;color:#772622">${ignore}<br>486 Main St, Woburn, MA 01801</p></td></tr></table></body></html>`,
        },
        `newsletter-confirm/${hash(email)}/${issued}`,
      );
      return accepted();
    } catch {
      // Never log recipient addresses, tokens, API keys, or provider response bodies.
      return Response.json(
        { ok: false },
        { status: 503, headers: { 'Cache-Control': 'no-store' } },
      );
    }
  }

  async function confirm(request: Request) {
    if (!['GET', 'POST'].includes(request.method))
      return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } });
    let language: Locale = 'en';
    try {
      config();
      if (request.method === 'POST') {
        // The signed, expiring confirmation token authorizes this action. Email webviews and
        // older open pages may omit Origin or send "null"; reject explicit foreign origins.
        const origin = request.headers.get('origin');
        if (origin && origin !== 'null' && !sameOrigin(request))
          return landing(language, 'invalid', '', 403);
        if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))
          return landing(language, 'invalid', '', 415);
      }
      const raw =
        request.method === 'GET'
          ? (new URL(request.url).searchParams.get('token') ?? '')
          : (new URLSearchParams(await readBody(request)).get('token') ?? '');
      const token = readToken(raw);
      if (!token) return landing(language, 'invalid');
      language = token.language;
      // A GET never changes membership: email scanners and link previews cannot confirm a signup.
      if (request.method === 'GET') return landing(language, 'confirm', raw);
      const contact = await api<Contact>(`/contacts/${token.id}`);
      const properties = contactProperties(contact);
      if (properties.ra_status === 'confirmed')
        return landing(language, contact.unsubscribed ? 'inactive' : 'success');
      if (properties.ra_status !== 'pending' || properties.ra_token_hash !== hash(raw))
        return landing(language, 'invalid');
      await api(`/contacts/${contact.id}/segments/${config().segment}`, 'POST');
      await api(`/contacts/${contact.id}`, 'PATCH', {
        unsubscribed: false,
        properties: {
          ra_status: 'confirmed',
          ra_confirmed_at: new Date(now()).toISOString(),
          ra_token_hash: null,
        },
      });
      return landing(language, 'success');
    } catch {
      return landing(language, 'error');
    }
  }

  return { subscribe, confirm };
}
