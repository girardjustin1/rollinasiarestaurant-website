// @vitest-environment node
import { describe, expect, it, vi } from 'vitest';
import { createNewsletterService } from '../../server/newsletter';

const origin = 'https://rollinasiarestaurant.com';
const contactId = 'd5820444-39c7-42b0-aa87-a33ea848060b';
const email = 'subscriber@example.com';

function fixture(
  initial?: {
    unsubscribed: boolean;
    properties: Record<string, string | number | null | undefined>;
  },
  responseShape: 'typed' | 'flat' = 'typed',
) {
  let time = Date.UTC(2026, 9, 16, 12);
  let contact:
    | {
        id: string;
        email: string;
        unsubscribed: boolean;
        properties: Record<string, string | number | null | undefined>;
      }
    | undefined = initial ? { id: contactId, email, ...initial } : undefined;
  const messages: Record<string, unknown>[] = [];
  const memberships = new Set<string>();
  let fail: string | undefined;
  const fetcher = vi.fn(async (input: string | URL | Request, options?: RequestInit) => {
    const path = new URL(String(input)).pathname;
    const method = options?.method ?? 'GET';
    const body = options?.body ? JSON.parse(String(options.body)) : undefined;
    if (path === fail)
      return Response.json({ message: 'Simulated provider failure' }, { status: 500 });
    if (path === '/emails') {
      messages.push(body);
      return Response.json({ id: 'message' });
    }
    if (path === '/contacts' && method === 'POST') {
      contact = {
        id: contactId,
        email: body.email,
        unsubscribed: body.unsubscribed,
        properties: body.properties,
      };
      return Response.json({ id: contactId });
    }
    if (path.includes('/segments/')) {
      memberships.add(path.split('/').at(-1)!);
      return Response.json({ id: contactId });
    }
    if (method === 'GET')
      return contact
        ? Response.json({
            ...contact,
            properties:
              responseShape === 'flat'
                ? contact.properties
                : Object.fromEntries(
                    Object.entries(contact.properties).map(([key, value]) => [
                      key,
                      { value, type: typeof value },
                    ]),
                  ),
          })
        : Response.json({ message: 'Not found' }, { status: 404 });
    if (method === 'PATCH' && contact) {
      contact = { ...contact, ...body, properties: { ...contact.properties, ...body.properties } };
      return Response.json({ id: contactId });
    }
    throw new Error(`Unexpected provider request: ${method} ${path}`);
  });
  const env = { RESEND_API_KEY: 'test-private-key', NEWSLETTER_SITE_URL: origin };
  let service = createNewsletterService({
    env,
    fetcher: fetcher as typeof fetch,
    now: () => time,
  });
  const subscribe = (body: Record<string, unknown> = {}, headers: Record<string, string> = {}) =>
    service.subscribe(
      new Request(`${origin}/api/newsletter`, {
        method: 'POST',
        headers: { Origin: origin, 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ email, language: 'en', source: 'footer', consent: true, ...body }),
      }),
    );
  const token = () => String(messages.at(-1)?.text).match(/token=([^\s]+)/)![1];
  const confirm = (
    value = token(),
    method = 'POST',
    overrides: Record<string, string | null> = {},
  ) => {
    const headers = new Headers({
      Origin: origin,
      'Content-Type': 'application/x-www-form-urlencoded',
    });
    for (const [name, value] of Object.entries(overrides)) {
      if (value === null) headers.delete(name);
      else headers.set(name, value);
    }
    return service.confirm(
      new Request(`${origin}/api/newsletter-confirm${method === 'GET' ? `?token=${value}` : ''}`, {
        method,
        headers,
        ...(method === 'POST' ? { body: new URLSearchParams({ token: value }) } : {}),
      }),
    );
  };
  return {
    service,
    subscribe,
    token,
    confirm,
    messages,
    memberships,
    fetcher,
    contact: () => contact,
    advance: (milliseconds: number) => {
      time += milliseconds;
    },
    fail: (path: string) => {
      fail = path;
    },
    restart: () => {
      service = createNewsletterService({ env, fetcher: fetcher as typeof fetch, now: () => time });
    },
  };
}

describe('Resend newsletter signup', () => {
  it.each([null, 'null'])(
    'confirms a signed email link when a private email browser sends Origin %j',
    async (originHeader) => {
      const f = fixture();
      await f.subscribe();
      const result = await f.confirm(undefined, 'POST', { Origin: originHeader });
      expect(result.status).toBe(200);
      expect(await result.text()).toContain('You’re on the list.');
      expect(f.contact()?.unsubscribed).toBe(false);
      expect(f.contact()?.properties.ra_status).toBe('confirmed');
      expect(f.memberships.size).toBe(1);
    },
  );

  it.each([null, 'null'])(
    'requires a valid signed token when Origin is %j',
    async (originHeader) => {
      const f = fixture();
      expect((await f.confirm('forged', 'POST', { Origin: originHeader })).status).toBe(410);
      expect(f.fetcher).not.toHaveBeenCalled();
    },
  );

  it('rejects an explicit foreign origin and shows a usable page instead of a blank browser denial', async () => {
    const f = fixture();
    await f.subscribe();
    const calls = f.fetcher.mock.calls.length;
    const result = await f.confirm(undefined, 'POST', { Origin: 'https://other.example' });
    expect(result.status).toBe(403);
    expect(await result.text()).toContain('Back to the website');
    expect(f.fetcher.mock.calls.length).toBe(calls);
    expect(f.contact()?.unsubscribed).toBe(true);
  });

  it('also accepts scalar contact properties when confirming a pending signup', async () => {
    const f = fixture(undefined, 'flat');
    await f.subscribe();
    expect((await f.confirm()).status).toBe(200);
    expect(f.contact()?.unsubscribed).toBe(false);
    expect(f.memberships.size).toBe(1);
  });

  it('keeps new contacts unsubscribed until an explicit confirmation POST, records consent, and does not activate on scanner GETs', async () => {
    const f = fixture();
    expect(
      (
        await f.subscribe({
          email: '  Subscriber@Example.com  ',
          language: 'zh-CN',
          source: 'opening-popup',
        })
      ).status,
    ).toBe(202);
    expect(f.contact()?.email).toBe(email);
    expect(f.contact()?.unsubscribed).toBe(true);
    expect(f.contact()?.properties).toMatchObject({
      ra_language: 'zh-CN',
      ra_source: 'opening-popup',
      ra_status: 'pending',
      ra_request_count: 1,
    });
    expect(f.messages).toHaveLength(1);
    expect(f.messages[0].subject).toContain('确认订阅');
    expect(f.messages[0].text).toContain(`${origin}/api/newsletter-confirm?token=`);
    expect(f.messages[0].text).not.toContain('test-private-key');
    expect(f.memberships.size).toBe(0);
    const page = await f.confirm(undefined, 'GET');
    expect(page.status).toBe(200);
    expect(page.headers.get('Referrer-Policy')).toBe('same-origin');
    expect(await page.text()).toContain('确认订阅');
    expect(f.contact()?.unsubscribed).toBe(true);
    expect(f.memberships.size).toBe(0);
    expect((await f.confirm()).status).toBe(200);
    expect(f.contact()?.unsubscribed).toBe(false);
    expect(f.contact()?.properties.ra_status).toBe('confirmed');
    expect(f.contact()?.properties.ra_confirmed_at).toBe('2026-10-16T12:00:00.000Z');
    expect(f.contact()?.properties.ra_token_hash).toBeNull();
    expect(f.memberships.size).toBe(1);
  });

  it.each([
    { consent: false },
    { email: 'bad-email' },
    { email: 'bad\r\n@example.com' },
    { language: 'other' },
    { source: 'unknown' },
    { email: 'x'.repeat(300) + '@example.com' },
  ])('rejects invalid signup data without contacting Resend: %j', async (body) => {
    const f = fixture();
    expect((await f.subscribe(body)).status).toBe(400);
    expect(f.fetcher).not.toHaveBeenCalled();
  });

  it('rejects cross-origin, non-JSON and oversized requests; silently discards the honeypot', async () => {
    const f = fixture();
    expect((await f.subscribe({}, { Origin: 'https://other.example' })).status).toBe(403);
    expect((await f.subscribe({}, { 'Content-Type': 'text/plain' })).status).toBe(415);
    expect((await f.subscribe({ extra: 'x'.repeat(3000) })).status).toBe(400);
    expect((await f.subscribe({ website: 'spam' })).status).toBe(202);
    expect(f.fetcher).not.toHaveBeenCalled();
  });

  it.each([undefined, 'null'])(
    'still rejects public signup with Origin %j',
    async (originHeader) => {
      const f = fixture();
      const response = await f.service.subscribe(
        new Request(`${origin}/api/newsletter`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(originHeader === undefined ? {} : { Origin: originHeader }),
          },
          body: JSON.stringify({ email, consent: true, language: 'en', source: 'footer' }),
        }),
      );
      expect(response.status).toBe(403);
      expect(f.fetcher).not.toHaveBeenCalled();
    },
  );

  it('persists throttling across instances and limits confirmation sends to three per address per hour', async () => {
    const f = fixture();
    await f.subscribe();
    f.restart();
    await f.subscribe();
    expect(f.messages).toHaveLength(1);
    f.advance(61000);
    await f.subscribe();
    f.advance(61000);
    await f.subscribe();
    f.advance(61000);
    await f.subscribe();
    expect(f.messages).toHaveLength(3);
    expect(f.contact()?.properties.ra_request_count).toBe(3);
  });

  it.each([
    { unsubscribed: true, properties: {} },
    { unsubscribed: true, properties: { ra_status: 'confirmed' } },
    { unsubscribed: false, properties: { ra_status: 'confirmed' } },
  ])('leaves existing subscription preferences unchanged: %j', async (initial) => {
    const f = fixture(initial);
    expect((await f.subscribe()).status).toBe(202);
    expect(f.messages).toHaveLength(0);
    expect(f.contact()?.unsubscribed).toBe(initial.unsubscribed);
    expect(f.fetcher).toHaveBeenCalledTimes(1);
  });

  it('rejects tampered and expired tokens and invalidates older links after a resend', async () => {
    const f = fixture();
    await f.subscribe();
    const first = f.token();
    expect((await f.confirm(first + 'bad')).status).toBe(410);
    f.advance(61000);
    await f.subscribe();
    expect((await f.confirm(first)).status).toBe(410);
    f.advance(48 * 60 * 60 * 1000);
    expect((await f.confirm()).status).toBe(410);
    expect(f.memberships.size).toBe(0);
  });

  it('does not undo an unsubscribe when a previously confirmed link is replayed', async () => {
    const f = fixture();
    await f.subscribe();
    const token = f.token();
    await f.confirm(token);
    f.contact()!.unsubscribed = true;
    const calls = f.fetcher.mock.calls.length;
    await f.confirm(token);
    expect(f.contact()?.unsubscribed).toBe(true);
    expect(f.fetcher.mock.calls.length).toBe(calls + 1);
  });

  it('does not activate contacts if adding segment membership fails, and permits retrying confirmation', async () => {
    const f = fixture();
    await f.subscribe();
    f.fail(`/contacts/${contactId}/segments/faf714f5-28d3-4f38-99e1-50ebf350fc95`);
    expect((await f.confirm()).status).toBe(503);
    expect(f.contact()?.unsubscribed).toBe(true);
    expect(f.contact()?.properties.ra_status).toBe('pending');
  });

  it('reports provider and missing-configuration failures without claiming signup succeeded or exposing secrets', async () => {
    const f = fixture();
    f.fail('/emails');
    const failed = await f.subscribe();
    expect(failed.status).toBe(503);
    expect(await failed.text()).toBe('{"ok":false}');
    const unconfigured = createNewsletterService({ env: {} });
    expect(
      (await unconfigured.subscribe(new Request(`${origin}/api/newsletter`, { method: 'POST' })))
        .status,
    ).toBe(503);
    expect(
      (await unconfigured.confirm(new Request(`${origin}/api/newsletter-confirm?token=bad`)))
        .status,
    ).toBe(503);
  });
});
