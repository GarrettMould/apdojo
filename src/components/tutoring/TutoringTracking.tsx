'use client';

import { useEffect, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { trackEvent } from '@/lib/analytics';

/** The booking checkout page. */
export const TUTORING_BOOK_HREF = '/tutoring/book';

/**
 * Fires `tutoring_page_view` once per visit to /tutoring. Old links to the booking section that used to be
 * on this page (/tutoring#book, /tutoring#calendar) go on to the booking page.
 */
export function TutoringPageView() {
  const router = useRouter();
  useEffect(() => {
    if (window.location.hash === '#book' || window.location.hash === '#calendar') {
      router.replace(TUTORING_BOOK_HREF);
      return;
    }
    void trackEvent('tutoring_page_view');
  }, [router]);
  return null;
}

/** "Book a session" link to the booking page that fires `tutoring_book_click`. */
export function TutoringBookLink({
  source,
  className,
  children,
  href = TUTORING_BOOK_HREF,
}: {
  source: string;
  className?: string;
  children: ReactNode;
  href?: string;
}) {
  return (
    <Link href={href} className={className} onClick={() => void trackEvent('tutoring_book_click', { source })}>
      {children}
    </Link>
  );
}
