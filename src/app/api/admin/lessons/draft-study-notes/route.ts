import { NextResponse } from 'next/server';
import { getAdminUid } from '@/lib/adminAuth';
import { draftStudyNotes } from '@/lib/lessonStudyNotesDraft';
import { MAX_TRANSCRIPT_CHARS, isLessonCourse } from '@/lib/tutoringLessons';

export const runtime = 'nodejs';
export const maxDuration = 60;

/**
 * Admin only. Drafts the Lesson Study Notes from a transcript. Body: `{ transcript, course? }`.
 * Returns `{ studyNotes }` without saving; the tutor reviews it in the editor and saves from there.
 */
export async function POST(req: Request) {
  if (!(await getAdminUid(req))) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  let body: { transcript?: unknown; course?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
  const transcript = typeof body.transcript === 'string' ? body.transcript.trim() : '';
  if (transcript.length < 200) {
    return NextResponse.json({ error: 'Paste a longer transcript first' }, { status: 400 });
  }
  if (transcript.length > MAX_TRANSCRIPT_CHARS) {
    return NextResponse.json({ error: 'Transcript is too long' }, { status: 400 });
  }

  try {
    const studyNotes = await draftStudyNotes(transcript, isLessonCourse(body.course) ? body.course : null);
    return NextResponse.json({ studyNotes });
  } catch (error) {
    console.error('Error drafting study notes:', error);
    return NextResponse.json({ error: "Study notes didn't draft. Try again." }, { status: 502 });
  }
}
