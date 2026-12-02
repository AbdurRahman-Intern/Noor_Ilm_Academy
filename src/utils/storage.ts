/**
 * Safe, namespaced, versioned localStorage wrapper.
 *
 * - Keys look like `academy:v1:language`. Bump VERSION to invalidate old data.
 * - Never throws: private mode, blocked storage and quota errors are swallowed.
 * - Corrupted JSON is removed and the fallback is returned.
 *
 * ONLY store harmless preferences here (language, UI settings). localStorage is
 * readable by any script on the page and is not authentication or secure storage.
 * Never store passwords, tokens or student personal data.
 */
const PREFIX = 'academy';
const VERSION = 'v1';

const fullKey = (name: string) => `${PREFIX}:${VERSION}:${name}`;

function getStore(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    // Accessing localStorage can itself throw (blocked cookies, sandboxed frames)
    return null;
  }
}

export const storage = {
  get<T>(name: string, fallback: T, isValid?: (value: unknown) => value is T): T {
    const store = getStore();
    if (!store) return fallback;
    const key = fullKey(name);
    try {
      const raw = store.getItem(key);
      if (raw === null) return fallback;
      const parsed: unknown = JSON.parse(raw);
      if (isValid && !isValid(parsed)) {
        store.removeItem(key);
        return fallback;
      }
      return parsed as T;
    } catch {
      // Corrupted value: clean it up so it cannot keep failing
      try {
        store.removeItem(key);
      } catch {
        /* ignore */
      }
      return fallback;
    }
  },

  set(name: string, value: unknown): boolean {
    const store = getStore();
    if (!store) return false;
    try {
      store.setItem(fullKey(name), JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },

  remove(name: string): void {
    try {
      getStore()?.removeItem(fullKey(name));
    } catch {
      /* ignore */
    }
  },
};

export const STORAGE_KEYS = {
  language: 'language',
} as const;
