import { createHash, timingSafeEqual } from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';

export const dynamic = 'force-dynamic';

const digest = (value: string) => createHash('sha256').update(value).digest();

/**
 * Called by DNMS whenever HR changes People › Careers (a role made Live, edited or removed), so the
 * careers pages show the change on the next visit instead of after the 5-minute refresh.
 *
 * Auth: `Authorization: Bearer <CAREERS_REVALIDATE_SECRET>`, the update key DNMS shows once under
 * Admin › Integrations › Careers website. Hashing both sides first keeps the compare constant-time
 * whatever the lengths.
 */
export async function POST(request: Request) {
  const secret = process.env.CAREERS_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ error: 'CAREERS_REVALIDATE_SECRET is not set.' }, { status: 500 });
  }
  const sent = (request.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
  if (!sent || !timingSafeEqual(digest(sent), digest(secret))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // expire: 0 - the next visitor gets the fresh list, never the old one while it reloads.
  revalidateTag('careers', { expire: 0 });
  revalidatePath('/careers', 'layout');
  revalidatePath('/sitemap.xml');
  return Response.json({ revalidated: true, now: Date.now() });
}
