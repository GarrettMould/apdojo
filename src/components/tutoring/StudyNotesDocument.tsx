import type { StudyNotes } from '@/lib/tutoringLessons';
import type { StudyNotesReadingLink } from '@/lib/studyNotesReading';

/** A section's lines, without any bullet characters or numbering typed in. */
function lines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.replace(/^\s*(?:[-•*]|\d+[.)])\s+/, '').trim())
    .filter(Boolean);
}

/** "Term: definition" (or "Term - definition"); a line without one is all term. */
function splitTerm(line: string): { term: string; definition: string } {
  const match = line.match(/^(.{1,80}?)\s*(?::|\s[-–—]\s)\s*(.+)$/);
  return match ? { term: match[1], definition: match[2] } : { term: line, definition: '' };
}

/** "Question? A: answer"; a line without an answer is just the question. */
function splitQuestion(line: string): { question: string; answer: string } {
  const match = line.match(/^(.+?)\s+(?:A|Answer):\s*(.+)$/i);
  return match ? { question: match[1], answer: match[2] } : { question: line, answer: '' };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="flex break-after-avoid items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-blue-700">
        <span className="h-px w-5 bg-blue-600" aria-hidden />
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-slate-800">
          <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * The Lesson Study Notes as a printable handout. Used by the family's page and the tutor's preview, so the
 * tutor sees exactly what the student gets.
 */
export default function StudyNotesDocument({
  studyNotes,
  course,
  dateLabel,
  studentFirstName,
  reading,
  tutorName = 'Garrett',
}: {
  studyNotes: StudyNotes;
  course: string | null;
  dateLabel: string | null;
  studentFirstName: string | null;
  reading: StudyNotesReadingLink[];
  tutorName?: string;
}) {
  const keyIdeas = lines(studyNotes.keyIdeas);
  const terms = lines(studyNotes.keyTerms).map(splitTerm);
  const graphs = lines(studyNotes.graphsAndFormulas);
  const [problem, ...rawSteps] = lines(studyNotes.workedExample);
  // The steps are numbered on the page, so drop any "Step 1:" typed in.
  const steps = rawSteps.map((step) => step.replace(/^step\s*\d+\s*[:.)-]\s*/i, ''));
  const mistakes = lines(studyNotes.commonMistakes);
  const questions = lines(studyNotes.checkYourself).map(splitQuestion);
  const hasAnswers = questions.some((q) => q.answer);

  return (
    <article className="mx-auto flex w-full max-w-[8.5in] flex-col gap-8 rounded-[20px] border border-slate-200 bg-white px-6 py-8 shadow-[0_1px_2px_rgba(15,23,42,0.04)] [print-color-adjust:exact] sm:px-12 sm:py-12 print:max-w-none print:gap-6 print:[zoom:0.9] print:rounded-none print:border-0 print:p-0 print:shadow-none print:[&_dl>div]:break-inside-avoid print:[&_li]:break-inside-avoid">
      {/* Page margins for "Save as PDF" and printing. */}
      <style>{'@page { size: letter; margin: 0.6in; }'}</style>
      <header className="flex flex-col gap-2 border-b-2 border-slate-900 pb-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-700">
          {['Lesson Study Notes', course, dateLabel].filter(Boolean).join(' · ')}
        </p>
        <h1 className="text-[28px] font-bold leading-tight tracking-tight text-slate-900 sm:text-[32px]">
          {studyNotes.title.trim() || 'Lesson Study Notes'}
        </h1>
        <p className="text-sm text-slate-500">
          {studentFirstName ? `Prepared for ${studentFirstName} by ${tutorName}` : `Prepared by ${tutorName}`}, AP Dojo tutoring
        </p>
      </header>

      {keyIdeas.length > 0 ? (
        <Section title="Key ideas">
          <Bullets items={keyIdeas} />
        </Section>
      ) : null}

      {terms.length > 0 ? (
        <Section title="Key terms">
          <dl className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200">
            {terms.map((t, i) => (
              <div key={i} className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,11rem)_1fr] sm:gap-5">
                <dt className="text-[15px] font-bold text-slate-900">{t.term}</dt>
                {t.definition ? <dd className="text-[15px] leading-relaxed text-slate-700">{t.definition}</dd> : null}
              </div>
            ))}
          </dl>
        </Section>
      ) : null}

      {graphs.length > 0 ? (
        <Section title="Graphs and formulas">
          <ul className="flex flex-col gap-2 rounded-xl bg-slate-50 px-4 py-4">
            {graphs.map((g, i) => (
              <li key={i} className="text-[15px] leading-relaxed text-slate-800">
                {g}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {problem ? (
        <Section title="Worked example">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 px-4 py-4 sm:px-5">
            <p className="text-[15px] font-semibold leading-relaxed text-slate-900">{problem}</p>
            {steps.length > 0 ? (
              <ol className="flex flex-col gap-2">
                {steps.map((step, i) => (
                  <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-slate-700">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        </Section>
      ) : null}

      {mistakes.length > 0 ? (
        <Section title="Common mistakes">
          <ul className="flex flex-col gap-2 rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-4">
            {mistakes.map((m, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-slate-800">
                <span className="mt-0.5 shrink-0 font-bold text-amber-600" aria-hidden>
                  !
                </span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {questions.length > 0 ? (
        <Section title="Check yourself">
          <ol className="flex flex-col gap-3">
            {questions.map((q, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-slate-800">
                <span className="w-5 shrink-0 font-bold tabular-nums text-slate-400">{i + 1}.</span>
                <span>{q.question}</span>
              </li>
            ))}
          </ol>
          {hasAnswers ? (
            <div className="mt-2 rounded-xl bg-slate-50 px-4 py-3">
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Answers</p>
              <ol className="flex flex-col gap-1">
                {questions.map((q, i) =>
                  q.answer ? (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                      <span className="w-5 shrink-0 font-semibold tabular-nums text-slate-400">{i + 1}.</span>
                      <span>{q.answer}</span>
                    </li>
                  ) : null,
                )}
              </ol>
            </div>
          ) : null}
        </Section>
      ) : null}

      {reading.length > 0 ? (
        <Section title="Learn more">
          <ul className="flex flex-col gap-2">
            {reading.map((r) => (
              <li key={r.href} className="text-[15px] leading-relaxed">
                <a href={r.href} className="font-semibold text-blue-700 underline-offset-2 hover:underline">
                  {r.title}
                </a>
                <span className="text-slate-500"> · {r.kind}</span>
                <span className="hidden text-xs text-slate-500 print:block">apdojo.com{r.href}</span>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <footer className="flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-400">
        <span className="font-semibold text-slate-500">AP Dojo</span>
        <span>apdojo.com</span>
      </footer>
    </article>
  );
}
