import { useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { vars } from "@/utils/format";
import { useElementSize } from "@/hooks/useElementSize";
import { useInView } from "@/hooks/useInView";

const GOLD = "#C9A45C";
const GOLD_SOFT = "#D9B970";

/* =============================================================================
 *  Shared SVG gradients — rendered once by <App/> and referenced via url(#id)
 * ========================================================================== */
export function GoldDefs() {
  return (
    <svg aria-hidden="true" focusable="false" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        <linearGradient id="gold-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6E5B0" />
          <stop offset="0.28" stopColor="#D8B56C" />
          <stop offset="0.55" stopColor="#B88B3F" />
          <stop offset="0.78" stopColor="#E8CD8B" />
          <stop offset="1" stopColor="#A77E37" />
        </linearGradient>
        <radialGradient id="lantern-glow">
          <stop offset="0" stopColor="#FFE4A6" stopOpacity="0.6" />
          <stop offset="0.45" stopColor="#F3C672" stopOpacity="0.2" />
          <stop offset="1" stopColor="#F3C672" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="petal-0" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDE8E3" />
          <stop offset="1" stopColor="#E9B1A6" />
        </linearGradient>
        <linearGradient id="petal-1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFCF4" />
          <stop offset="1" stopColor="#EAD8B8" />
        </linearGradient>
        <linearGradient id="petal-2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F9E9BE" />
          <stop offset="1" stopColor="#C9A45C" />
        </linearGradient>
        <linearGradient id="petal-3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF1EE" />
          <stop offset="1" stopColor="#F1C3BA" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* =============================================================================
 *  Islamic ogee arch — computed in pixels so the arch keeps its proportions
 *  no matter how tall the framed content becomes.
 * ========================================================================== */
export function archPath(w: number, h: number, inset = 0, ratio = 0.5) {
  const x0 = inset;
  const x1 = w - inset;
  const y0 = inset;
  const y1 = h - inset;
  const cw = x1 - x0;
  const mid = w / 2;
  const ah = Math.max(0, Math.min(cw * ratio, (y1 - y0) * 0.7));
  const ys = y0 + ah;
  const f = (n: number) => n.toFixed(2);
  return [
    `M${f(x0)} ${f(y1)}`,
    `L${f(x0)} ${f(ys)}`,
    `C${f(x0)} ${f(ys - ah * 0.55)} ${f(mid - cw * 0.3)} ${f(y0 + ah * 0.3)} ${f(mid - cw * 0.13)} ${f(y0 + ah * 0.15)}`,
    `C${f(mid - cw * 0.05)} ${f(y0 + ah * 0.08)} ${f(mid)} ${f(y0 + ah * 0.05)} ${f(mid)} ${f(y0)}`,
    `C${f(mid)} ${f(y0 + ah * 0.05)} ${f(mid + cw * 0.05)} ${f(y0 + ah * 0.08)} ${f(mid + cw * 0.13)} ${f(y0 + ah * 0.15)}`,
    `C${f(mid + cw * 0.3)} ${f(y0 + ah * 0.3)} ${f(x1)} ${f(ys - ah * 0.55)} ${f(x1)} ${f(ys)}`,
    `L${f(x1)} ${f(y1)}`,
    "Z",
  ].join(" ");
}

type ArchBase = { className?: string; style?: CSSProperties; ratio?: number };

/** Clips its content (image, colour, blur…) to an arch shape. */
export function ArchClip({ className, style, ratio = 0.5, children }: ArchBase & { children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { width, height } = useElementSize(ref);
  const clip = width > 0 && height > 0 ? `path('${archPath(width, height, 0, ratio)}')` : undefined;
  return (
    <div
      ref={ref}
      className={cn("overflow-hidden", className)}
      style={{
        ...style,
        clipPath: clip,
        WebkitClipPath: clip,
        borderTopLeftRadius: clip ? undefined : "50% 30%",
        borderTopRightRadius: clip ? undefined : "50% 30%",
      }}
    >
      {children}
    </div>
  );
}

const CRESCENT = "M2.5 -6.2A6.6 6.6 0 1 0 2.5 6.2A5.4 5.4 0 1 1 2.5 -6.2Z";

/** Double gold arch outline with an optional finial / crescent at the apex. */
export function ArchOutline({
  className,
  style,
  ratio = 0.5,
  inset = 1,
  gap = 8,
  strokeWidth = 1.3,
  double = true,
  apex = "dot",
}: ArchBase & {
  inset?: number;
  gap?: number;
  strokeWidth?: number;
  double?: boolean;
  apex?: "none" | "dot" | "crescent";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { width: w, height: h } = useElementSize(ref);
  return (
    <div ref={ref} className={cn("pointer-events-none absolute inset-0", className)} style={style} aria-hidden="true">
      {w > 0 && h > 0 && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 overflow-visible" fill="none">
          <path d={archPath(w, h, inset, ratio)} stroke="url(#gold-grad)" strokeWidth={strokeWidth} />
          {double && (
            <path
              d={archPath(w, h, inset + gap, ratio)}
              stroke="url(#gold-grad)"
              strokeWidth={strokeWidth * 0.65}
              opacity={0.7}
            />
          )}
          {apex === "dot" && (
            <g transform={`translate(${w / 2} ${inset})`}>
              <path d="M0 0V-7" stroke={GOLD} strokeWidth={1} />
              <circle cy={-10} r={3} fill="url(#gold-grad)" />
            </g>
          )}
          {apex === "crescent" && (
            <g transform={`translate(${w / 2} ${inset})`}>
              <path d="M0 0V-8" stroke={GOLD} strokeWidth={1} />
              <g transform="translate(0 -17) rotate(-28) scale(1.15)">
                <path d={CRESCENT} fill="url(#gold-grad)" />
              </g>
              <circle cx={8} cy={-24} r={1.5} fill={GOLD_SOFT} />
            </g>
          )}
        </svg>
      )}
    </div>
  );
}

/* =============================================================================
 *  Golden floral corner — vines that draw themselves, leaves & blooms that open
 * ========================================================================== */
type Pt = readonly [number, number];
type Seg = readonly [Pt, Pt, Pt, Pt];

const bezierPoint = ([a, b, c, d]: Seg, t: number): [number, number] => {
  const u = 1 - t;
  const k0 = u * u * u;
  const k1 = 3 * u * u * t;
  const k2 = 3 * u * t * t;
  const k3 = t * t * t;
  return [k0 * a[0] + k1 * b[0] + k2 * c[0] + k3 * d[0], k0 * a[1] + k1 * b[1] + k2 * c[1] + k3 * d[1]];
};
const bezierAngle = ([a, b, c, d]: Seg, t: number) => {
  const u = 1 - t;
  const dx = 3 * u * u * (b[0] - a[0]) + 6 * u * t * (c[0] - b[0]) + 3 * t * t * (d[0] - c[0]);
  const dy = 3 * u * u * (b[1] - a[1]) + 6 * u * t * (c[1] - b[1]) + 3 * t * t * (d[1] - c[1]);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
};

const VINE: Seg[] = [
  [[2, 2], [40, 18], [72, 4], [106, 14]],
  [[106, 14], [140, 24], [172, 42], [218, 34]],
];
const vinePath = (mirror: boolean) => {
  const p = (pt: Pt) => (mirror ? `${pt[1]} ${pt[0]}` : `${pt[0]} ${pt[1]}`);
  return `M${p(VINE[0][0])}` + VINE.map((s) => ` C${p(s[1])} ${p(s[2])} ${p(s[3])}`).join("");
};

type Leaf = { x: number; y: number; r: number; s: number; d: number };
const LEAF_SPEC: ReadonlyArray<readonly [number, number, 1 | -1, number]> = [
  [0, 0.3, -1, 0.72],
  [0, 0.52, 1, 0.84],
  [0, 0.78, -1, 0.95],
  [1, 0.16, 1, 0.92],
  [1, 0.4, -1, 0.82],
  [1, 0.62, 1, 0.7],
  [1, 0.84, -1, 0.56],
];
const TOP_LEAVES: Leaf[] = LEAF_SPEC.map(([si, t, side, s], i) => {
  const [x, y] = bezierPoint(VINE[si], t);
  return { x, y, r: bezierAngle(VINE[si], t) + side * 42, s, d: 0.55 + i * 0.17 };
});
const LEAVES: Leaf[] = [
  { x: 52, y: 52, r: 4, s: 1.45, d: 0.3 },
  { x: 52, y: 52, r: 86, s: 1.45, d: 0.3 },
  { x: 52, y: 52, r: 45, s: 1.2, d: 0.4 },
  ...TOP_LEAVES,
  ...TOP_LEAVES.map((l) => ({ ...l, x: l.y, y: l.x, r: 90 - l.r })),
];
const END_ANGLE = bezierAngle(VINE[1], 1);

const LEAF_D = "M0 0C5 -6.5 14 -7.5 22 0C14 7.5 5 6.5 0 0Z";
const ROSE_PETAL = "M0 -5C-9 -9 -12 -20 0 -24C12 -20 9 -9 0 -5Z";
const ROSE_SPIRAL =
  "M0 -2C2.6 -2 3 1.8 0 2.4C-3.8 3 -5 -2.2 -1.2 -5C2.8 -7.8 8 -4 7.4 1.6C6.8 7.6 -1.2 10.4 -6.6 7C-11.4 4 -11.6 -4.2 -7.2 -8.6";
const BLOSSOM_PETAL = "M0 0C-6 -5 -6 -14 0 -18C6 -14 6 -5 0 0Z";
const BUD = "M0 0C-4.5 -4 -4.5 -11 0 -15C4.5 -11 4.5 -4 0 0Z";
const PETAL_ANGLES = [0, 72, 144, 216, 288];

export function FloralCorner({
  className,
  style,
  active = true,
}: {
  className?: string;
  style?: CSSProperties;
  active?: boolean;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "0px" });
  return (
    <div
      ref={ref}
      className={cn("floral pointer-events-none select-none", active && inView && "is-active", className)}
      style={style}
      aria-hidden="true"
    >
      <svg viewBox="-14 -14 248 248" className="floral-svg block h-auto w-full overflow-visible" fill="none">
        <g stroke="url(#gold-grad)" strokeWidth="1.5" strokeLinecap="round">
          <path className="fl-stroke" pathLength={1} d={vinePath(false)} />
          <path className="fl-stroke" pathLength={1} d={vinePath(true)} />
          <path className="fl-stroke" pathLength={1} d="M2 2C14 12 24 22 36 36" />
          <path
            className="fl-stroke"
            pathLength={1}
            d="M218 34c6 -1.5 9 -9.5 4 -12.5c-4 -2.4 -8.4 1.4 -5.8 5"
            style={vars({ "--d": "1.7s" })}
          />
          <path
            className="fl-stroke"
            pathLength={1}
            d="M34 218c-1.5 6 -9.5 9 -12.5 4c-2.4 -4 1.4 -8.4 5 -5.8"
            style={vars({ "--d": "1.7s" })}
          />
          <path className="fl-stroke" pathLength={1} d="M106 14c3 -8 12 -12 17 -7c3.4 3.4 0.4 8.4 -3.6 6.6" style={vars({ "--d": "1.2s" })} />
          <path className="fl-stroke" pathLength={1} d="M14 106c-8 3 -12 12 -7 17c3.4 3.4 8.4 0.4 6.6 -3.6" style={vars({ "--d": "1.2s" })} />
        </g>

        {LEAVES.map((l, i) => (
          <g key={i} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.r.toFixed(1)}) scale(${l.s})`}>
            <path className="fl-fill fl-leaf" d={LEAF_D} fill="url(#gold-grad)" style={vars({ "--d": `${l.d}s` })} />
          </g>
        ))}

        {/* rose */}
        <g transform="translate(52 52)">
          <g className="fl-fill" style={vars({ "--d": "0.15s" })}>
            {PETAL_ANGLES.map((a) => (
              <path
                key={a}
                d={ROSE_PETAL}
                transform={`rotate(${a})`}
                fill="#F3DFA6"
                fillOpacity="0.22"
                stroke="url(#gold-grad)"
                strokeWidth="1.4"
              />
            ))}
          </g>
          <path
            className="fl-stroke"
            pathLength={1}
            d={ROSE_SPIRAL}
            stroke="url(#gold-grad)"
            strokeWidth="1.5"
            strokeLinecap="round"
            style={vars({ "--d": "0.4s" })}
          />
        </g>

        {/* blossoms */}
        {[
          [106, 14],
          [14, 106],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(0.5)`}>
            <g className="fl-fill" style={vars({ "--d": "1.15s" })}>
              {PETAL_ANGLES.map((a) => (
                <path key={a} d={BLOSSOM_PETAL} transform={`rotate(${a})`} fill="url(#gold-grad)" />
              ))}
              <circle r="3.6" fill="#FBF0CF" />
            </g>
          </g>
        ))}

        {/* buds at the vine tips */}
        <g transform={`translate(218 34) rotate(${(END_ANGLE + 90).toFixed(1)})`}>
          <path className="fl-fill" d={BUD} fill="url(#gold-grad)" style={vars({ "--d": "2.1s" })} />
        </g>
        <g transform={`translate(34 218) rotate(${(90 - END_ANGLE + 90).toFixed(1)})`}>
          <path className="fl-fill" d={BUD} fill="url(#gold-grad)" style={vars({ "--d": "2.1s" })} />
        </g>

        {/* berries */}
        {[
          [84, 30],
          [91, 23],
          [78, 39],
          [30, 84],
          [23, 91],
          [39, 78],
        ].map(([x, y], i) => (
          <circle
            key={i}
            className="fl-fill"
            cx={x}
            cy={y}
            r="2.1"
            fill="url(#gold-grad)"
            style={vars({ "--d": `${1.3 + i * 0.08}s` })}
          />
        ))}
      </svg>
    </div>
  );
}

/* =============================================================================
 *  Hanging Islamic lantern (fanous)
 * ========================================================================== */
export function Lantern({ className, chain = 70, delay = 0 }: { className?: string; chain?: number; delay?: number }) {
  return (
    <div className={cn("lantern pointer-events-none", className)} style={vars({ "--d": `${delay}s` })} aria-hidden="true">
      <svg viewBox={`0 0 60 ${chain + 124}`} className="block h-auto w-full overflow-visible" fill="none">
        <path d={`M30 0V${chain}`} stroke={GOLD} strokeWidth="1.2" strokeDasharray="4 2.5" />
        <g transform={`translate(0 ${chain})`}>
          <circle cx="30" cy="64" r="46" fill="url(#lantern-glow)" className="lantern-glow" />
          <circle cx="30" cy="4" r="3.5" stroke={GOLD_SOFT} strokeWidth="1.3" />
          <path d="M30 7.5V12" stroke={GOLD_SOFT} strokeWidth="1.3" />
          <path d="M13 28C13 19 23 15 30 11C37 15 47 19 47 28Z" fill="url(#gold-grad)" />
          <rect x="10" y="28" width="40" height="4.5" rx="1.5" fill="url(#gold-grad)" />
          <path
            d="M13 32.5L9 66L16 92H44L51 66L47 32.5Z"
            fill="rgba(255,226,160,0.10)"
            stroke="url(#gold-grad)"
            strokeWidth="1.5"
          />
          <path
            d="M22 42C22 37 26 35 30 32.5C34 35 38 37 38 42V84H22Z"
            fill="rgba(255,221,150,0.28)"
            stroke="url(#gold-grad)"
            strokeWidth="1"
          />
          <path d="M9 66H51" stroke={GOLD} strokeWidth="1" opacity="0.7" />
          <path d="M30 56C33.5 61 34.5 65 30 70C25.5 65 26.5 61 30 56Z" fill="#FFE6A8" className="lantern-flame" />
          <path d="M16 92H44L38 101H22Z" fill="url(#gold-grad)" />
          <path d="M30 101V109" stroke={GOLD} strokeWidth="1.3" />
          <path d="M30 109C33.5 113 33.5 117 30 121C26.5 117 26.5 113 30 109Z" fill="url(#gold-grad)" />
        </g>
      </svg>
    </div>
  );
}

/* =============================================================================
 *  Ornamental divider with an 8-point Islamic star
 * ========================================================================== */
export function Divider({
  className,
  style,
  tone = "gold",
}: {
  className?: string;
  style?: CSSProperties;
  tone?: "gold" | "light";
}) {
  const c = tone === "gold" ? GOLD : "#E7CF97";
  return (
    <svg viewBox="0 0 260 24" className={cn("block h-auto w-56", className)} style={style} fill="none" aria-hidden="true">
      <path d="M8 12H100" stroke={c} strokeWidth="0.9" strokeLinecap="round" opacity="0.75" />
      <path d="M160 12H252" stroke={c} strokeWidth="0.9" strokeLinecap="round" opacity="0.75" />
      <circle cx="4" cy="12" r="1.7" fill={c} />
      <circle cx="256" cy="12" r="1.7" fill={c} />
      <path d="M104 12L110 8.5L116 12L110 15.5Z" fill={c} />
      <path d="M144 12L150 8.5L156 12L150 15.5Z" fill={c} />
      <g transform="translate(130 12)" stroke={c} strokeWidth="1">
        <rect x="-7" y="-7" width="14" height="14" />
        <rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" />
        <circle r="3" fill={c} stroke="none" />
      </g>
    </svg>
  );
}

/* =============================================================================
 *  R & F monogram medallion
 * ========================================================================== */
export function Monogram({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <div className={cn("relative grid aspect-square place-items-center", className)} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full">
        <circle cx="60" cy="60" r="58" fill="none" stroke="url(#gold-grad)" strokeWidth="1.4" />
        <circle cx="60" cy="60" r="52" fill="none" stroke="url(#gold-grad)" strokeWidth="0.8" strokeDasharray="1.5 3.5" />
        {[0, 90, 180, 270].map((a) => (
          <circle key={a} cx="60" cy="2" r="2.4" fill="url(#gold-grad)" transform={`rotate(${a} 60 60)`} />
        ))}
      </svg>
      <span
        className={cn(
          "relative flex items-baseline px-1 font-display leading-none",
          tone === "dark" ? "text-gold-gradient" : "text-gold-deep"
        )}
      >
        R<span className="mx-0.5 font-script text-[1.2em]">&amp;</span>F
      </span>
    </div>
  );
}
