"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Copies text to clipboard and resets the copied key after a delay, cleaning up on unmount.
 */
export function useCopyToClipboard<T extends string>(resetDelayMs = 1800) {
  const [copiedKey, setCopiedKey] = useState<T | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copy = useCallback(
    async (value: string, key: T) => {
      try {
        await navigator.clipboard.writeText(value);
        setCopiedKey(key);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopiedKey(null), resetDelayMs);
      } catch {
        // Ignore clipboard permission denials
      }
    },
    [resetDelayMs]
  );

  return { copiedKey, copy };
}
