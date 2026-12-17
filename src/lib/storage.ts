import { useCallback, useEffect, useState } from 'react';

const STARRED_KEY = 'meridian:starred';
const LAST_TAB_KEY = 'meridian:lastTab';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode / storage blocked: favourites just won't persist */
  }
}

export const getLastTab = () => read<string | null>(LAST_TAB_KEY, null);
export const setLastTab = (id: string) => write(LAST_TAB_KEY, id);

/** Starred outlets, keyed `${tab}:${id}`, shared across tabs and browser tabs. */
export function useStarred() {
  const [starred, setStarred] = useState<Set<string>>(() => new Set(read<string[]>(STARRED_KEY, [])));

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STARRED_KEY) setStarred(new Set(read<string[]>(STARRED_KEY, [])));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggle = useCallback((key: string) => {
    setStarred((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      write(STARRED_KEY, [...next]);
      return next;
    });
  }, []);

  return { starred, toggle };
}
