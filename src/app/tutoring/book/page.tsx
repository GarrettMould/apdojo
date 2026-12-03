import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TUTORING_SESSION_TYPES } from '@/data/tutoring';
import { TutoringCheckout } from '@/components/tutoring/TutoringCheckout';
import { FEATURES } from '@/lib/featureFlags';
import { privateRateSession } from '@/lib/tutoringPrivateRates';

export const metadata: Metadata = {
  title: 'Book a Tutoring Session',
  description: 'Choose a time for a live 1-on-1 AP Macro or AP Micro tutoring session over Google Meet.',
  // The tutoring page is the one to rank; this is the checkout step.
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://apdojo.com/tutoring/book' },
};

/**
 * The booking checkout, its own page so the calendar gets the whole screen. `?rate=<code>` is a private link
 * that shows one family's price and calendar (see tutoringPrivateRates).
 */
export default async function TutoringBookPage({
  searchParams,
}: {
  searchParams: Promise<{ rate?: string | string[] }>;
}) {
  if (!FEATURES.tutoring) notFound();
  const { rate } = await searchParams;
  const code = (Array.isArray(rate) ? rate[0] : rate)?.trim();
  const privateSession = code ? privateRateSession(code) : null;
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Suspense fallback={null}>
        <TutoringCheckout
          key={privateSession ? code : 'standard'}
          sessions={privateSession ? [privateSession] : TUTORING_SESSION_TYPES}
          isPrivateRate={!!privateSession}
          invalidRate={!!code && !privateSession}
        />
      </Suspense>
    </div>
  );
}
