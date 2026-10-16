import { createNewsletterService } from '../server/newsletter';

export const POST = (request: Request) => createNewsletterService().subscribe(request);
