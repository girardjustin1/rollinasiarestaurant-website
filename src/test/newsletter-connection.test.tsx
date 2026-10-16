import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { NewsletterConnection } from '../components/NewsletterBand';
import { OpeningAnnouncement } from '../components/OpeningAnnouncement';
import { subscribeToNewsletter } from '../lib/newsletter';
import { setLanguage } from '../i18n';

afterEach(() => {
  vi.unstubAllGlobals();
  act(() => setLanguage('en'));
});

describe('The website newsletter connection', () => {
  it('connects the footer to the server endpoint with consent and source metadata', async () => {
    const user = userEvent.setup();
    const request = vi.fn().mockResolvedValue(Response.json({ ok: true }, { status: 202 }));
    vi.stubGlobal('fetch', request);
    render(<App />);
    const form = screen.getByRole('form', { name: 'Newsletter signup' });
    await user.type(
      within(form).getByRole('textbox', { name: 'Email address' }),
      'subscriber@example.com',
    );
    await user.click(within(form).getByRole('checkbox'));
    await user.click(within(form).getByRole('button', { name: 'Sign up' }));
    expect(await within(form).findByRole('status')).toHaveTextContent('Check your inbox');
    const [url, options] = request.mock.calls[0];
    expect(url).toBe('/api/newsletter');
    expect(options.method).toBe('POST');
    expect(JSON.parse(options.body)).toEqual({
      email: 'subscriber@example.com',
      language: 'en',
      source: 'footer',
      consent: true,
      website: '',
    });
    expect(form).not.toHaveTextContent('Design preview');
  });

  it('connects the opening popup with its own source and Chinese language, and keeps errors honest', async () => {
    const user = userEvent.setup();
    const request = vi.fn().mockResolvedValue(Response.json({ ok: false }, { status: 503 }));
    vi.stubGlobal('fetch', request);
    act(() => setLanguage('zh-CN'));
    render(
      <NewsletterConnection.Provider value={subscribeToNewsletter}>
        <OpeningAnnouncement preview />
      </NewsletterConnection.Provider>,
    );
    const dialog = await screen.findByRole('dialog');
    const input = within(dialog).getByRole('textbox', { name: '电子邮箱' });
    await user.type(input, 'subscriber@example.com');
    await user.click(within(dialog).getByRole('checkbox'));
    await user.click(within(dialog).getByRole('button', { name: '订阅' }));
    expect(await within(dialog).findByRole('alert')).toHaveTextContent('暂时无法完成订阅');
    expect(input).toHaveValue('subscriber@example.com');
    expect(JSON.parse(request.mock.calls[0][1].body)).toMatchObject({
      language: 'zh-CN',
      source: 'opening-popup',
      consent: true,
    });
  });
});
