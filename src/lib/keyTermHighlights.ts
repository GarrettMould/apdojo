import { useCallback, useSyncExternalStore } from 'react';

/**
 * Whether key terms in question text are underlined (with definitions on click). On by default; a student
 * who turns it off keeps it off on this device, across pages and tabs.
 */
const STORAGE_KEY = 'apdojo:keyTermHighlights';
const CHANGE_EVENT = 'apdojo:keyTermHighlightsChange';

/** The choice made on this page, used when storage is blocked (e.g. some private browsing modes). */
let memory: boolean | null = null;

function read(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch {
    return memory ?? true;
  }
}

function subscribe(onChange: () => void): () => void {
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && onChange();
  window.addEventListener('storage', onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function useKeyTermHighlights(): [boolean, (on: boolean) => void] {
  // Server render and first paint assume on, matching the default.
  const enabled = useSyncExternalStore(subscribe, read, () => true);
  const setEnabled = useCallback((on: boolean) => {
    memory = on;
    try {
      window.localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
    } catch {
      // Storage blocked: `memory` keeps the choice until the page reloads.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);
  return [enabled, setEnabled];
}
