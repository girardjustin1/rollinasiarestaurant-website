import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NewsletterBand, NewsletterSignup, BrandMarquee } from '../components/NewsletterBand';
import { MenuPage } from '../pages/MenuPage';

describe('Newsletter signup', () => {
  it('requires an explicit newsletter opt-in before calling the connected service', async () => {
    const user = userEvent.setup();
    const onSubscribe = vi.fn();
    render(<NewsletterSignup onSubscribe={onSubscribe} />);
    await user.type(screen.getByRole('textbox', { name: 'Email address' }), 'noodle@example.com');
    await user.click(screen.getByRole('button', { name: 'Sign up' }));
    expect(onSubscribe).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent('Please agree to receive the newsletter.');
    expect(screen.getByRole('checkbox')).toHaveFocus();
  });
  it('validates an email and honestly previews signup when no service is connected', async () => {
    const user = userEvent.setup();
    render(<NewsletterBand motion="off" />);
    const input = screen.getByRole('textbox', { name: 'Email address' });
    const submit = screen.getByRole('button', { name: 'Sign up' });
    expect(screen.getByText(/Design preview/)).toBeInTheDocument();
    await user.click(submit);
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid email address.');
    expect(input).toHaveFocus();
    expect(input).toHaveAttribute('aria-invalid', 'true');
    await user.type(input, 'not-an-email');
    await user.click(submit);
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid email address.');
    await user.clear(input);
    await user.type(input, 'noodle@example.com');
    await user.click(submit);
    expect(screen.getByRole('status')).toHaveTextContent('Your email hasn’t been sent or saved.');
    expect(input).toHaveValue('noodle@example.com');
    expect(screen.queryByText(/Thanks for signing up/)).not.toBeInTheDocument();
  });

  it('waits for a connected service, prevents duplicate submission, and reports success', async () => {
    const user = userEvent.setup();
    let finish!: () => void;
    const onSubscribe = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
    );
    render(<NewsletterSignup onSubscribe={onSubscribe} />);
    const input = screen.getByRole('textbox', { name: 'Email address' });
    await user.type(input, 'noodle@example.com');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Sign up' }));
    expect(onSubscribe).toHaveBeenCalledExactlyOnceWith('noodle@example.com', {
      language: 'en',
      source: 'footer',
      consent: true,
      website: '',
    });
    const pending = screen.getByRole('button', { name: 'Signing up…' });
    expect(pending).toBeDisabled();
    expect(input).toHaveAttribute('readonly');
    await user.click(pending);
    expect(onSubscribe).toHaveBeenCalledTimes(1);
    finish();
    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent(
        'Check your inbox to confirm your signup.',
      ),
    );
    expect(input).toHaveValue('');
    expect(screen.getByRole('button', { name: 'Sign up' })).toBeEnabled();
  });

  it('preserves the email after a service error so the visitor can retry', async () => {
    const user = userEvent.setup();
    const onSubscribe = vi
      .fn()
      .mockRejectedValueOnce(new Error('Offline'))
      .mockResolvedValueOnce(undefined);
    render(<NewsletterSignup onSubscribe={onSubscribe} />);
    const input = screen.getByRole('textbox', { name: 'Email address' });
    await user.type(input, 'noodle@example.com');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Sign up' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'We couldn’t sign you up. Please try again.',
    );
    expect(input).toHaveValue('noodle@example.com');
    await user.click(screen.getByRole('button', { name: 'Sign up' }));
    expect(await screen.findByRole('status')).toHaveTextContent(
      'Check your inbox to confirm your signup.',
    );
    expect(onSubscribe).toHaveBeenCalledTimes(2);
  });

  it('sits between the delivery section and the footer on the menu page', () => {
    render(<MenuPage />);
    const delivery = screen.getByRole('region', { name: /Bring a little\s*Joy home\./ });
    const newsletter = screen.getByRole('region', { name: 'Good things are rollin’.' });
    const footer = screen.getByRole('contentinfo');
    expect(
      delivery.compareDocumentPosition(newsletter) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      newsletter.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(screen.getAllByRole('form', { name: 'Newsletter signup' })).toHaveLength(1);
  });
});

describe('The Good Food. Good Mood. marquee', () => {
  it('provides an explicit pause and resume control', async () => {
    const user = userEvent.setup();
    render(<BrandMarquee />);
    expect(screen.getByRole('button', { name: 'Pause scrolling text' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    await user.click(screen.getByRole('button', { name: 'Pause scrolling text' }));
    expect(screen.getByRole('button', { name: 'Resume scrolling text' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await user.click(screen.getByRole('button', { name: 'Resume scrolling text' }));
    expect(screen.getByRole('button', { name: 'Pause scrolling text' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('has a still preview with no misleading playback control', () => {
    render(<BrandMarquee motion="off" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
