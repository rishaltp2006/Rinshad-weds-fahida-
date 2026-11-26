import { useEffect, useState } from "react";

export type CountdownState = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** Milliseconds remaining (negative once the moment has passed) */
  msLeft: number;
  isPast: boolean;
};

/** Live countdown to `target`. Returns null while no target date is set. */
export function useCountdown(target: Date | null): CountdownState | null {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!target) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (!target) return null;

  const msLeft = target.getTime() - now;
  const ms = Math.max(0, msLeft);

  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    minutes: Math.floor(ms / 60_000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
    msLeft,
    isPast: msLeft <= 0,
  };
}
