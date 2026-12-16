import { useEffect, useState } from 'react';
import type { Classification } from '../types';
import { classify } from './api';

/** `result` stays null while loading; `error` says why there is no prediction. */
export function useClassification(text: string | undefined, explain = false) {
  const [state, setState] = useState<{ result: Classification | null; error: string | null }>({ result: null, error: null });

  useEffect(() => {
    if (!text) return;
    let current = true;
    setState({ result: null, error: null });
    classify(text, explain).then(
      result => current && setState({ result, error: null }),
      (error: Error) => current && setState({ result: null, error: error.message }),
    );
    return () => { current = false; };
  }, [text, explain]);

  return state;
}
