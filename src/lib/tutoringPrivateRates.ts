import { TUTORING_SESSION_TYPES, type TutoringSessionType } from '@/data/tutoring';

/**
 * Private tutoring rates, for links like /tutoring/book?rate=<code>. Server only: import this from server
 * components, never from a 'use client' file.
 *
 * TUTORING_PRIVATE_RATES is a comma-separated list of `code|cal-username/event-slug|price in dollars`:
 *   k7p2x9hq|garrett/tutoring-55|55,m3w8r4tz|garrett/tutoring-60|60
 *
 * To add a rate: duplicate the 60-minute event in Cal.com, set its Stripe price, mark it hidden, add an entry
 * with a random code here, and redeploy. The Cal.com event decides what is charged; the price in this list is
 * only what the page displays, so the two must match.
 */
export function privateRateSession(code: string): TutoringSessionType | null {
  const standard = TUTORING_SESSION_TYPES.find((s) => s.id === 'single');
  if (!standard) return null;
  const wanted = cleanCode(code);
  if (!wanted) return null;
  // Forgiving about how the value was pasted: commas, semicolons or new lines between entries, stray quotes,
  // spaces and invisible characters, a "$" on the price, or a full cal.com URL instead of the path.
  for (const entry of (process.env.TUTORING_PRIVATE_RATES ?? '').split(/[,;\n\r]+/)) {
    const [rawCode, rawLink, rawPrice] = entry.split('|');
    if (cleanCode(rawCode ?? '') !== wanted) continue;
    const calLink = (rawLink ?? '')
      .replace(/[\s"'`​-‍﻿]/g, '')
      .replace(/^https?:\/\/(app\.)?cal\.com\//i, '')
      .replace(/\/+$/, '');
    const price = (rawPrice ?? '').match(/\d+(\.\d{2})?/)?.[0];
    if (!calLink || !price) {
      console.error('TUTORING_PRIVATE_RATES: an entry is missing its Cal.com link or has an invalid price');
      return null;
    }
    return { ...standard, id: 'private', price: `$${price}`, calLink };
  }
  console.error(`TUTORING_PRIVATE_RATES: no entry for rate code "${wanted}"`);
  return null;
}

/** Codes are letters and digits only, so anything else around them is paste debris. */
function cleanCode(value: string): string {
  return value.replace(/[^a-zA-Z0-9]/g, '');
}
