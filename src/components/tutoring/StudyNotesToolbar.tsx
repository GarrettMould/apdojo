'use client';

import Link from 'next/link';
import { ArrowLeft, Download } from 'lucide-react';

/**
 * The bar above the study notes: back to the notes, and "Download PDF", which opens the browser's print
 * dialog where the student picks "Save as PDF" (or prints). Hidden when printing.
 */
export default function StudyNotesToolbar({ backHref, backLabel }: { backHref: string | null; backLabel: string }) {
  return (
    <div className="mx-auto flex w-full max-w-[8.5in] flex-wrap items-center justify-between gap-3 print:hidden">
      {backHref ? (
        <Link href={backHref} className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition hover:text-slate-900">
          <ArrowLeft className="h-4 w-4" aria-hidden /> {backLabel}
        </Link>
      ) : (
        <span />
      )}
      <div className="flex flex-col items-end gap-1">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Download className="h-4 w-4" aria-hidden /> Download PDF
        </button>
        <span className="text-xs text-slate-500">Choose &ldquo;Save as PDF&rdquo; in the print window.</span>
      </div>
    </div>
  );
}
