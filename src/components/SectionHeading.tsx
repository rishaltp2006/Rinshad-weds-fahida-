import { cn } from "@/utils/cn";
import { Divider } from "./ornaments";
import { Reveal } from "./Reveal";

export function SectionHeading({
  kicker,
  title,
  subtitle,
  dark = false,
  solid = false,
  className,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  /** Keep the heading at full opacity at all times (motion-only reveal) */
  solid?: boolean;
  className?: string;
}) {
  return (
    // `relative z-10` keeps headings above the decorative background overlays of every section
    <Reveal solid={solid} className={cn("relative z-10 mx-auto max-w-2xl px-5 text-center", className)}>
      <p className={cn("font-script text-[2.6rem] leading-none md:text-6xl", dark ? "text-gold-light" : "text-gold-dark")}>
        {kicker}
      </p>
      <h2
        className={cn(
          "mt-3 font-display text-[1.4rem] font-medium uppercase tracking-[0.13em] sm:text-[1.7rem] md:text-[2.4rem] md:tracking-[0.16em]",
          dark ? "text-ivory" : "text-forest"
        )}
      >
        {title}
      </h2>
      <Divider className="mx-auto mt-5 w-52" />
      {subtitle && (
        <p
          className={cn(
            "mx-auto mt-5 max-w-xl font-serif text-lg italic leading-relaxed md:text-xl",
            dark ? "text-ivory/75" : "text-ink/70"
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
