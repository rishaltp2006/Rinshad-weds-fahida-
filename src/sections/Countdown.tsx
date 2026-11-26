import { useMemo } from "react";
import {
  downloadIcs,
  formatEventDate,
  formatEventTime,
  getEventEnd,
  getEventStart,
  googleCalendarUrl,
  hasTime,
} from "@/utils/format";
import { useCountdown } from "@/hooks/useCountdown";
import { ArchClip, ArchOutline, Lantern } from "@/components/ornaments";
import { CalendarIcon, DownloadIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const UNITS = ["Days", "Hours", "Minutes", "Seconds"] as const;

export function Countdown() {
  const start = useMemo(() => getEventStart(), []);
  const end = useMemo(() => (start ? getEventEnd(start) : null), [start]);
  const cd = useCountdown(start);
  const values = cd ? [cd.days, cd.hours, cd.minutes, cd.seconds] : null;

  return (
    <section id="countdown" className="relative overflow-hidden bg-forest-night py-20 text-ivory md:py-28">
      <div className="bg-islamic-gold absolute inset-0 opacity-[0.07]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,164,92,0.22),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_110%,rgba(22,101,76,0.55),transparent_60%)]" />
      <Lantern className="absolute left-[5%] top-0 w-9 md:left-[10%] md:w-14" chain={30} />
      <Lantern className="absolute right-[5%] top-0 w-9 md:right-[10%] md:w-14" chain={80} delay={1.1} />

      <div className="relative mx-auto max-w-5xl px-4">
        <SectionHeading dark kicker="Save the Date" title="Counting Down" />

        <Reveal className="mt-6 text-center">
          {start ? (
            <p className="font-display text-sm tracking-[0.22em] text-gold-light sm:text-base">
              {formatEventDate(start).toUpperCase()}
              {hasTime() && <span className="block sm:inline"> · {formatEventTime(start)}</span>}
            </p>
          ) : (
            <p className="font-serif text-xl italic text-ivory/80">
              Date &amp; time to be announced, <span className="text-gold-light">In shā’ Allāh</span>
            </p>
          )}
        </Reveal>

        <div
          className="mx-auto mt-10 grid max-w-3xl grid-cols-4 gap-2.5 sm:gap-5"
          role="timer"
          aria-label="Countdown to the wedding"
        >
          {UNITS.map((label, i) => {
            const v = values?.[i];
            const text = v === undefined ? "--" : String(v).padStart(2, "0");
            return (
              <Reveal key={label} delay={i * 110}>
                <div className="relative px-1 pb-4 pt-11 text-center sm:pb-6 sm:pt-16">
                  <ArchClip ratio={0.5} className="absolute inset-0 bg-linear-to-b from-white/[0.09] to-white/[0.02]" />
                  <ArchOutline ratio={0.5} gap={5} strokeWidth={1.1} apex="none" />
                  <div className="relative">
                    <span key={text} className="tick block">
                      <span className="text-gold-gradient px-0.5 font-display text-[clamp(1.6rem,7.5vw,3.75rem)] font-semibold leading-none tabular-nums">
                        {text}
                      </span>
                    </span>
                    <span className="mt-2 block font-display text-[8px] tracking-[0.18em] text-gold-light/80 sm:mt-3 sm:text-[11px] sm:tracking-[0.32em]">
                      {label.toUpperCase()}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mx-auto mt-10 max-w-xl text-center" delay={200}>
          {!start && (
            <div className="rounded-2xl border border-gold/25 bg-white/[0.04] px-6 py-5 backdrop-blur-sm">
              <p className="font-script text-4xl leading-tight text-gold-light">Coming Soon</p>
              <p className="mt-1 font-serif text-lg leading-relaxed text-ivory/80">
                The wedding date will be shared very soon. The countdown begins automatically the moment it is
                confirmed.
              </p>
            </div>
          )}
          {start && cd?.isPast && (
            <p className="font-script text-4xl leading-tight text-gold-light">
              {cd.msLeft > -86_400_000
                ? "Alhamdulillah — the blessed day is here!"
                : "Alhamdulillah — thank you for celebrating with us!"}
            </p>
          )}
          {start && end && cd && !cd.isPast && (
            <div className="flex flex-wrap justify-center gap-3">
              <a href={googleCalendarUrl(start, end)} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                <CalendarIcon className="size-4" />
                Google Calendar
              </a>
              <button type="button" onClick={() => downloadIcs(start, end)} className="btn btn-outline-gold">
                <DownloadIcon className="size-4" />
                Apple / Outlook
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
