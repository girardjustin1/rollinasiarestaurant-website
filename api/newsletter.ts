import { createNewsletterService } from '../server/newsletter.js';

export const POST = (request: Request) => createNewsletterService().subscribe(request);
