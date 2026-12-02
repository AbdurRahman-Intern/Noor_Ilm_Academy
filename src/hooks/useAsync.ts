import { useCallback, useEffect, useState, type DependencyList } from 'react';

interface AsyncState<T> {
  data: T | undefined;
  error: Error | undefined;
  loading: boolean;
}

/**
 * Runs an async function (typically a service call) and exposes
 * loading / error / data states plus a `reload` function.
 * Re-runs whenever `deps` change.
 */
export function useAsync<T>(fn: () => Promise<T>, deps: DependencyList) {
  const [state, setState] = useState<AsyncState<T>>({ data: undefined, error: undefined, loading: true });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: undefined }));
    fn().then(
      (data) => {
        if (!cancelled) setState({ data, error: undefined, loading: false });
      },
      (err: unknown) => {
        if (!cancelled) {
          setState({ data: undefined, error: err instanceof Error ? err : new Error(String(err)), loading: false });
        }
      },
    );
    return () => {
      cancelled = true;
    };
    // `fn` is intentionally excluded: callers pass the values it depends on via `deps`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  const reload = useCallback(() => setTick((n) => n + 1), []);

  return { ...state, reload };
}
