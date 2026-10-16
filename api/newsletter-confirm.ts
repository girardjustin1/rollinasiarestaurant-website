import { createNewsletterService } from '../server/newsletter';

export const GET = (request: Request) => createNewsletterService().confirm(request);
export const POST = GET;
