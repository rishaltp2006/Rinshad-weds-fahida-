import { useEffect } from "react";

let activeLocks = 0;

/** Prevents page scrolling while `active` is true (supports nested locks). */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    activeLocks += 1;
    document.documentElement.classList.add("scroll-locked");
    return () => {
      activeLocks = Math.max(0, activeLocks - 1);
      if (activeLocks === 0) document.documentElement.classList.remove("scroll-locked");
    };
  }, [active]);
}
