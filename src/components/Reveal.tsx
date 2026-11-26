import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { useInView } from "@/hooks/useInView";

type Variant = "up" | "left" | "right" | "zoom" | "fade";

/**
 * Slides / fades its children in the first time they scroll into view.
 * `solid` keeps the content at full opacity the whole time (motion only) —
 * used for sections that must never look faded.
 */
export function Reveal({
  children,
  className,
  style,
  delay = 0,
  variant = "up",
  solid = false,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  variant?: Variant;
  solid?: boolean;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn(
        "reveal",
        variant !== "fade" && `reveal--${variant}`,
        solid && "reveal--solid",
        inView && "is-visible",
        className
      )}
      style={{ ...style, transitionDelay: inView ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
