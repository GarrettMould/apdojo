import type { Metadata } from 'next';
import Link from 'next/link';
import { cache } from 'react';
import StudyNotesDocument from '@/components/tutoring/StudyNotesDocument';
import StudyNotesToolbar from '@/components/tutoring/StudyNotesToolbar';
import { lessonDateLabel, loadSharedNotesByToken } from '@/lib/sharedNotesByToken';
import { studyNotesReading } from '@/lib/studyNotesReading';

export const dynamic = 'force-dynamic';

/** Loaded once per request for both the metadata and the page. */
const load = cache((token: string) => loadSharedNotesByToken(token, { withBoards: false }));

/** The tab title is also the saved PDF's file name. */
export async function generateMetadata({ params }: { params: Promise<{ token: string }> }): Promise<Metadata> {
  const loaded = await load((await params).token);
  const studyNotes = loaded?.shared.studyNotes;
  const parts = [loaded?.studentFirstName, 'Lesson Study Notes', studyNotes?.title.trim() || null, lessonDateLabel(loaded?.startTime ?? null, false)];
  return {
    title: { absolute: parts.filter(Boolean).join(' - ') },
    robots: { index: false, follow: false },
  };
}

/**
 * The Lesson Study Notes behind a lesson's no-login link: a printable study guide of the lesson, with a
 * "Download PDF" button. Same key as the notes page: the long random link, which the tutor can turn off.
 */
export default async function SharedStudyNotesPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const loaded = await load(token);
  const studyNotes = loaded?.shared.studyNotes;

  if (!loaded || !studyNotes) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 pb-24 pt-16 text-slate-900">
        <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-[20px] border border-slate-200 bg-white p-8 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <h1 className="text-xl font-bold tracking-tight">These study notes aren&apos;t available</h1>
          <p className="text-[15px] leading-relaxed text-slate-600">
            The link may have been turned off. Ask Garrett for a new one, or log in to see your lessons.
          </p>
          <Link href="/my-bookings" className="mt-2 text-sm font-bold text-blue-600 hover:text-blue-700">
            Go to My bookings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col gap-5 bg-slate-50 px-3 pb-20 pt-6 text-slate-900 sm:px-6 sm:pt-10 print:bg-white print:p-0">
      <StudyNotesToolbar backHref={`/n/${token}`} backLabel="Lesson notes" />
      <StudyNotesDocument
        studyNotes={studyNotes}
        course={loaded.shared.course}
        dateLabel={lessonDateLabel(loaded.startTime)}
        studentFirstName={loaded.studentFirstName}
        reading={studyNotesReading(loaded.shared.course, loaded.shared.skills)}
      />
    </div>
  );
}
