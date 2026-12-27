import { useCallback, useEffect, useRef, useState } from "react";

/** Reports inactivity after `delay` ms without a call to `wake`. */
export function useIdle(delay: number): { isIdle: boolean; wake: () => void } {
  const [isIdle, setIsIdle] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const wake = useCallback(() => {
    window.clearTimeout(timer.current);
    setIsIdle(false);
    timer.current = window.setTimeout(() => setIsIdle(true), delay);
  }, [delay]);

  useEffect(() => {
    wake();
    return () => window.clearTimeout(timer.current);
  }, [wake]);

  return { isIdle, wake };
}
