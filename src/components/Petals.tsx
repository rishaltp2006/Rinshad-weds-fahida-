import { useMemo } from "react";
import { vars } from "@/utils/format";

const PETAL_PATH =
  "M10 2.6C8.4 0.9 5 0.8 3.4 3.3C1.3 6.7 3 12.6 10 19.2C17 12.6 18.7 6.7 16.6 3.3C15 0.8 11.6 0.9 10 2.6Z";

/** Softly falling rose petals (pure CSS animation, GPU friendly). */
export function Petals({ active }: { active: boolean }) {
  const petals = useMemo(() => {
    const count = typeof window !== "undefined" && window.innerWidth < 640 ? 10 : 18;
    return Array.from({ length: count }, (_, i) => ({
      left: Math.random() * 100,
      size: 10 + Math.random() * 13,
      fall: 13 + Math.random() * 12,
      delay: Math.random() * 14,
      drift: (Math.random() - 0.3) * 24,
      rot: 240 + Math.random() * 480,
      sway: 18 + Math.random() * 46,
      swayDur: 2.6 + Math.random() * 2.8,
      opacity: 0.55 + Math.random() * 0.4,
      fill: `url(#petal-${i % 4})`,
    }));
  }, []);

  if (!active) return null;

  return (
    <div className="petals pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.fall}s`,
            animationDelay: `${p.delay}s`,
            ...vars({ "--drift": `${p.drift}vw`, "--rot": `${p.rot}deg` }),
          }}
        >
          <span
            className="petal-inner"
            style={{ animationDuration: `${p.swayDur}s`, opacity: p.opacity, ...vars({ "--sway": `${p.sway}px` }) }}
          >
            <svg viewBox="0 0 20 20" className="block size-full">
              <path d={PETAL_PATH} fill={p.fill} />
            </svg>
          </span>
        </span>
      ))}
    </div>
  );
}
