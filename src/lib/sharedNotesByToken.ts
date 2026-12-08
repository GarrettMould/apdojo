/**
 * Loads a lesson's sent notes for the no-login texting link (/n/<token>). Server only.
 */
import { db as adminDb } from '@/lib/firebase-admin';
import { TUTORING_BOOKINGS_COLLECTION } from '@/lib/tutoringBookings';
import { TUTORING_LESSONS_COLLECTION, readSharedNotes, type SharedLessonNotes } from '@/lib/tutoringLessons';

export { lessonDateLabel } from '@/lib/tutoringLessons';
import { withBoardLinks } from '@/lib/lessonBoardsServer';

/** Tokens are 18 random bytes, base64url. Anything else isn't one of ours. */
const TOKEN_PATTERN = /^[A-Za-z0-9_-]{24}$/;

export interface LoadedSharedNotes {
  shared: SharedLessonNotes;
  studentFirstName: string | null;
  startTime: string | null;
}

/** The sent notes for a texting link, or null if the link is unknown or turned off. */
export async function loadSharedNotesByToken(
  token: string,
  { withBoards = true }: { withBoards?: boolean } = {},
): Promise<LoadedSharedNotes | null> {
  if (!adminDb || !TOKEN_PATTERN.test(token)) return null;
  const match = await adminDb.collection(TUTORING_LESSONS_COLLECTION).where('shareToken', '==', token).limit(1).get();
  const doc = match.docs[0];
  const lesson = doc?.data();
  if (!doc || lesson?.status !== 'shared' || lesson.shareLinkEnabled === false) return null;
  const shared = readSharedNotes(lesson.shared);
  if (!shared) return null;
  const booking = (await adminDb.collection(TUTORING_BOOKINGS_COLLECTION).doc(doc.id).get()).data();
  const name = typeof booking?.attendeeName === 'string' ? booking.attendeeName.trim().split(/\s+/)[0] : null;
  return {
    shared: withBoards ? { ...shared, boards: await withBoardLinks(doc.id, shared.boards) } : shared,
    studentFirstName: name || null,
    startTime: typeof booking?.startTime === 'string' ? booking.startTime : null,
  };
}
