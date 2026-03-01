import { useEffect, useState } from "react";

/**
 * Returns an animated count from 0 to target over duration ms using requestAnimationFrame.
 */
export function useCountUp(target: number, duration: number = 1500): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target <= 0) {
      setCount(0);
      return;
    }
    const start = performance.now();
    const startValue = 0;

    let rafId: number;

    const tick = (now: number): void => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - (1 - progress) * (1 - progress);
      const value = Math.round(startValue + (target - startValue) * easeOut);
      setCount(value);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return count;
}
