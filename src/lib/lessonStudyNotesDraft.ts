/**
 * Drafts the Lesson Study Notes (a study guide of the lesson's key points) from a session transcript with
 * Gemini. Server only. Runs as its own request beside the lesson notes draft, so a long study guide can't cut
 * off or break the notes. The tutor reviews and edits it before anything is shared.
 */
import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_REASONING_MODEL } from '@/lib/geminiModels';
import { EMPTY_STUDY_NOTES, STUDY_NOTE_FIELDS, type LessonCourse, type StudyNotes } from '@/lib/tutoringLessons';

function buildPrompt(transcript: string, course: LessonCourse | null): string {
  return `You are helping an AP tutor turn a 1-on-1 tutoring session into "Lesson Study Notes": a short study
guide the student will print or save and review before their next lesson and the AP exam.

Course: ${course ?? 'not given; work it out from the transcript'}
The transcript may label speakers by name or as "Me" (the tutor) and "Them" (the student). It may contain
transcription errors; interpret obvious mis-hearings of economics, government or statistics terms sensibly.

Write these fields in plain text (no markdown, no bullet symbols, no numbering; use a new line between items).
Write to the student ("you"), clearly and concisely, the way a good teacher's handout reads:
- title: what the lesson covered, as a short heading (for example "Exchange Rates and the Foreign Exchange Market").
- keyIdeas: the 3-7 most important points of the lesson, one per line, each a complete sentence a student could
  study from.
- keyTerms: the important terms used in the lesson, one per line, each as "Term: short definition".
- graphsAndFormulas: graphs drawn or discussed (which curve shifts, which way, and what happens to price and
  quantity or the other variables) and any formulas used, one per line. Empty if the lesson had none.
- workedExample: one problem actually worked through in the session, solved step by step. The problem on the
  first line, then one step per line (don't number them or write "Step 1"), ending with the answer. Empty if no problem was worked through.
- commonMistakes: mistakes or misconceptions that came up in this session, each with how to avoid it, one per
  line. Phrase them generally ("It's easy to..."), never blaming the student.
- checkYourself: 3-5 short questions that test the key ideas, one per line, each as "Question? A: answer".

Rules:
- Base everything on what was taught in the transcript. You may state standard AP definitions and graph
  results accurately to make the guide complete, but do not add topics the lesson did not cover.
- Be accurate. If the tutor or student said something incorrect in the transcript, use the correct version.
- Keep it about the content: no names, nothing personal, no comments on how the student did.
- If the transcript has no real lesson content, return empty strings.

Respond with JSON only, in exactly this shape:
{"title": "", "keyIdeas": "", "keyTerms": "", "graphsAndFormulas": "", "workedExample": "", "commonMistakes": "", "checkYourself": ""}

Transcript:
"""
${transcript}
"""`;
}

function parseStudyNotes(text: string): StudyNotes {
  const json = text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1);
  const raw = JSON.parse(json) as Record<string, unknown>;
  const notes = { ...EMPTY_STUDY_NOTES };
  for (const { key } of STUDY_NOTE_FIELDS) {
    const value = raw[key];
    notes[key] = typeof value === 'string' ? value.trim() : Array.isArray(value) ? value.map(String).join('\n') : '';
  }
  return notes;
}

export async function draftStudyNotes(transcript: string, course: LessonCourse | null): Promise<StudyNotes> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY is not configured');
  const model = new GoogleGenerativeAI(apiKey).getGenerativeModel({
    model: GEMINI_REASONING_MODEL,
    generationConfig: { temperature: 0.3, maxOutputTokens: 8192, responseMimeType: 'application/json' },
  });
  const result = await model.generateContent(buildPrompt(transcript, course));
  return parseStudyNotes(result.response.text());
}
