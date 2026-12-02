'use client';

import { Underline } from 'lucide-react';
import { useKeyTermHighlights } from '@/lib/keyTermHighlights';

/**
 * Turns key-term underlines in question text on or off. Labeled with its state so it reads as a switch,
 * and remembered on this device (see useKeyTermHighlights).
 */
export function KeyTermsToggle() {
  const [enabled, setEnabled] = useKeyTermHighlights();
  return (
    <button
      type="button"
      onClick={() => setEnabled(!enabled)}
      aria-pressed={enabled}
      title={enabled ? 'Hide key term underlines' : 'Underline key terms (click one for its definition)'}
      className={`flex items-center gap-1.5 rounded border px-2 py-1.5 text-xs font-semibold transition-colors sm:px-3 ${
        enabled
          ? 'border-blue-300 bg-blue-50 text-blue-700 hover:bg-blue-100'
          : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'
      }`}
    >
      <Underline className="h-3.5 w-3.5" aria-hidden />
      <span className="hidden sm:inline">Key terms</span>
      <span className="font-bold">{enabled ? 'On' : 'Off'}</span>
    </button>
  );
}
