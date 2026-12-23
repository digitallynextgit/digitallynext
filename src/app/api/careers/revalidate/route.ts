import { createHmac, timingSafeEqual } from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';

export const dynamic = 'force-dynamic';

/** How far DNMS's clock and ours may drift, and how long a captured call stays usable. */
const MAX_AGE_SECONDS = 300;

/**
 * Called by DNMS whenever HR changes People › Careers (a role made Live, edited or removed), so the
 * careers pages show the change on the next visit instead of after the 5-minute refresh.
 *
 * Auth: DNMS signs `careers-revalidate:<unix seconds>` with DNMS_CAREERS_KEY (HMAC-SHA256) and sends
 * `X-DNMS-Timestamp` and `X-DNMS-Signature`. The key itself never travels, and an old call is
 * refused after five minutes.
 */
export async function POST(request: Request) {
  const key = process.env.DNMS_CAREERS_KEY;
  if (!key) {
    return Response.json({ error: 'DNMS_CAREERS_KEY is not set.' }, { status: 500 });
  }
  const stamp = request.headers.get('x-dnms-timestamp') ?? '';
  const sent = Buffer.from(request.headers.get('x-dnms-signature') ?? '', 'hex');
  const age = Math.abs(Date.now() / 1000 - Number(stamp));
  const expected = createHmac('sha256', key).update(`careers-revalidate:${stamp}`).digest();
  if (
    !/^\d{9,11}$/.test(stamp) ||
    !(age <= MAX_AGE_SECONDS) ||
    sent.length !== expected.length ||
    !timingSafeEqual(sent, expected)
  ) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // expire: 0 - the next visitor gets the fresh list, never the old one while it reloads.
  revalidateTag('careers', { expire: 0 });
  revalidatePath('/careers', 'layout');
  revalidatePath('/sitemap.xml');
  return Response.json({ revalidated: true, now: Date.now() });
}
