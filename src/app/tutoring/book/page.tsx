import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TUTORING_SESSION_TYPES } from '@/data/tutoring';
import { TutoringCheckout } from '@/components/tutoring/TutoringCheckout';
import { FEATURES } from '@/lib/featureFlags';

export const metadata: Metadata = {
  title: 'Book a Tutoring Session',
  description: 'Choose a time for a live 1-on-1 AP Macro or AP Micro tutoring session over Google Meet.',
  // The tutoring page is the one to rank; this is the checkout step.
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://apdojo.com/tutoring/book' },
};

/** The booking checkout, its own page so the calendar gets the whole screen. */
export default function TutoringBookPage() {
  if (!FEATURES.tutoring) notFound();
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* useSearchParams (?session=) needs a Suspense boundary on a static page. */}
      <Suspense fallback={null}>
        <TutoringCheckout sessions={TUTORING_SESSION_TYPES} />
      </Suspense>
    </div>
  );
}
