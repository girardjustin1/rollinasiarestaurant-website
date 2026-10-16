import { createNewsletterService } from '../server/newsletter.js';

export const GET = (request: Request) => createNewsletterService().confirm(request);
export const POST = GET;
