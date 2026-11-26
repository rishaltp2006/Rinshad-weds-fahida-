import type { ReactNode } from "react";
import { WEDDING, pexels } from "@/config/wedding";
import { cn } from "@/utils/cn";
import { formatEventDate, formatEventTime, getEventStart, hasTime } from "@/utils/format";
import { ArchClip, ArchOutline, Divider, FloralCorner } from "@/components/ornaments";
import { CalendarIcon, ClockIcon, DomeIcon, HeartIcon, MapIcon, MapPinIcon, PhoneIcon, UserIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

type Row = { icon: ReactNode; label: string; value: string; sub?: string; href?: string; display?: boolean };

export function EventDetails() {
  const { groom, bride, event, contact, map, images } = WEDDING;
  const start = getEventStart();

  const rows: Row[] = [
    { icon: <UserIcon className="size-[18px]" />, label: "Groom", value: groom.name, display: true },
    { icon: <HeartIcon className="size-[18px]" />, label: "Bride", value: bride.name, display: true },
    { icon: <CalendarIcon className="size-[18px]" />, label: "Date", value: start ? formatEventDate(start) : "" },
    { icon: <ClockIcon className="size-[18px]" />, label: "Time", value: start && hasTime() ? formatEventTime(start) : "" },
    { icon: <DomeIcon className="size-[18px]" />, label: "Venue", value: event.venueName.trim() },
    {
      icon: <MapPinIcon className="size-[18px]" />,
      label: "Venue Location",
      value: event.venueArea,
      sub: event.venueRegion,
      display: true,
    },
    { icon: <PhoneIcon className="size-[18px]" />, label: "Contact", value: contact.phoneDisplay, href: contact.phoneHref },
  ];

  return (
    <section id="details" className="relative overflow-hidden bg-ivory py-20 md:py-28">
      <div className="bg-islamic-emerald absolute inset-0 opacity-[0.04]" />
      <FloralCorner className="absolute right-0 top-0 w-32 -scale-x-100 md:w-52" />
      <FloralCorner className="absolute bottom-0 left-0 w-32 -scale-y-100 md:w-52" />

      <SectionHeading
        kicker="Join Us"
        title="Wedding Details"
        subtitle="Your presence and heartfelt duas would make our celebration complete."
      />

      <div className="relative mx-auto mt-16 grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16">
        {/* Venue imagery */}
        <Reveal variant="left" className="mx-auto w-full max-w-[25rem]">
          <div className="relative px-3 pb-3 pt-7">
            <ArchOutline ratio={0.5} gap={7} apex="crescent" />
            <ArchClip ratio={0.5} className="relative aspect-[4/5] bg-forest">
              <img
                src={pexels(images.venue, 800, 1000)}
                alt="Elegant wedding hall decorated with white flowers"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-forest-night/95 via-forest-night/25 to-forest-night/10" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-center text-ivory">
                <p className="font-script text-4xl leading-none text-gold-light">{event.title}</p>
                <p className="mt-3 font-display text-xs tracking-[0.35em] text-ivory/90">
                  {event.venueArea} · KERALA
                </p>
              </div>
            </ArchClip>
          </div>
        </Reveal>

        {/* Details card */}
        <Reveal variant="right">
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/35 bg-white/80 p-6 shadow-[0_40px_90px_-50px_rgba(11,59,44,0.5)] backdrop-blur sm:p-10">
            <div className="pointer-events-none absolute inset-2.5 rounded-[1.6rem] border border-gold/20" />
            <p className="text-center font-script text-[2.6rem] leading-none text-gold-dark">{event.title}</p>
            <p className="mt-3 text-center font-display text-[11px] tracking-[0.3em] text-forest/70">
              {groom.name} &amp; {bride.name}
            </p>
            <Divider className="mx-auto mt-4 w-40" />

            <dl className="relative mt-6 divide-y divide-gold/20">
              {rows.map((r) => (
                <div key={r.label} className="flex items-start gap-4 py-3.5">
                  <span className="icon-chip">{r.icon}</span>
                  <div className="min-w-0 flex-1">
                    <dt className="font-display text-[10px] tracking-[0.28em] text-gold-dark">{r.label.toUpperCase()}</dt>
                    <dd
                      className={cn(
                        "mt-1 text-forest",
                        r.display ? "font-display text-[1.05rem] tracking-[0.1em]" : "font-serif text-xl"
                      )}
                    >
                      {r.value ? (
                        r.href ? (
                          <a href={r.href} className="underline decoration-gold/40 underline-offset-4 hover:text-gold-dark">
                            {r.value}
                          </a>
                        ) : (
                          r.value
                        )
                      ) : (
                        <span className="font-serif text-xl italic tracking-normal text-ink/45">{event.tbaText}</span>
                      )}
                      {r.sub && <span className="block font-serif text-base tracking-normal text-ink/60">{r.sub}</span>}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="relative mt-7 grid gap-3 sm:grid-cols-2">
              <a href={map.url} target="_blank" rel="noopener noreferrer" className="btn btn-emerald">
                <MapIcon className="size-4" />
                View Map
              </a>
              <a href={contact.phoneHref} className="btn btn-gold">
                <PhoneIcon className="size-4" />
                Call Now
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
