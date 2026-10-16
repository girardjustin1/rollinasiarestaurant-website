export type NewsletterDetails = {
  language: 'en' | 'zh-CN';
  source: 'footer' | 'opening-popup';
  consent: boolean;
  website: string;
};

export async function subscribeToNewsletter(email: string, details?: NewsletterDetails) {
  const response = await fetch('/api/newsletter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, ...details }),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok || !(await response.json()).ok) throw new Error('Newsletter signup failed');
}
