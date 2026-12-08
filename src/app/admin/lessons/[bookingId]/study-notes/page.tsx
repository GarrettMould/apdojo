'use client';

import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import StudyNotesDocument from '@/components/tutoring/StudyNotesDocument';
import StudyNotesToolbar from '@/components/tutoring/StudyNotesToolbar';
import { useAuthContext } from '@/contexts/AuthContext';
import { studyNotesReading } from '@/lib/studyNotesReading';
import { hasStudyNotes, lessonDateLabel, type AdminLessonDetail } from '@/lib/tutoringLessons';

/**
 * The tutor's preview of a lesson's study notes, exactly as the family's page shows them: the saved draft, or
 * with `?version=sent` the version the family has.
 */
export default function AdminStudyNotesPreviewPage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const sent = useSearchParams().get('version') === 'sent';
  const { user } = useAuthContext();
  const [lesson, setLesson] = useState<AdminLessonDetail | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!user || !bookingId) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/admin/lessons?bookingId=${encodeURIComponent(bookingId)}`, {
          headers: { Authorization: `Bearer ${await user.getIdToken()}` },
        });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const data = ((await res.json()) as { lesson: AdminLessonDetail }).lesson;
        if (!cancelled) setLesson(data);
      } catch (err) {
        console.error('Failed to load study notes:', err);
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user, bookingId]);

  if (failed) return <p className="font-medium text-slate-700">We couldn&apos;t load these study notes. Refresh to try again.</p>;
  if (!lesson) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 font-semibold text-slate-500">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Loading study notes…
      </div>
    );
  }

  const studyNotes = sent ? lesson.shared?.studyNotes ?? null : lesson.studyNotes;
  const skills = sent ? lesson.shared?.skills ?? [] : lesson.skills;
  const course = sent ? lesson.shared?.course ?? null : lesson.course;
  if (!hasStudyNotes(studyNotes)) {
    return <p className="font-medium text-slate-700">{sent ? 'The sent notes had no study notes.' : 'No study notes are saved for this lesson yet.'}</p>;
  }

  return (
    <div className="flex flex-col gap-5 print:gap-0">
      <p className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-2.5 text-sm font-medium text-blue-900 print:hidden">
        {sent ? 'Preview of the study notes the family has.' : 'Preview of your saved draft. The family sees this once you send the notes.'}
      </p>
      <StudyNotesToolbar backHref={null} backLabel="" />
      <StudyNotesDocument
        studyNotes={studyNotes}
        course={course}
        dateLabel={lessonDateLabel(lesson.startTime)}
        studentFirstName={lesson.studentName?.trim().split(/\s+/)[0] ?? null}
        reading={studyNotesReading(course, skills)}
      />
    </div>
  );
}
