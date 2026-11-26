import { useState } from "react";
import { WEDDING } from "@/config/wedding";
import { ArchOutline } from "@/components/ornaments";
import { MapIcon, MapPinIcon, NavigationIcon } from "@/components/icons";
import { LocationQR } from "@/components/LocationQR";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Location() {
  const { map, event } = WEDDING;
  const [loaded, setLoaded] = useState(false);
  const venueName = event.venueName.trim();

  return (
    <section id="location" className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div className="bg-islamic-emerald absolute inset-0 opacity-[0.05]" />
      <div className="absolute inset-0 bg-linear-to-b from-ivory via-transparent to-ivory/60" />

      <SectionHeading
        kicker="Find Your Way"
        title="Wedding Location"
        subtitle="Tap the buttons or scan the QR code to open the exact location in Google Maps."
      />

      <div className="relative mx-auto mt-16 grid max-w-6xl gap-8 px-5 lg:grid-cols-[1.35fr_1fr]">
        {/* Interactive map */}
        <Reveal variant="left" className="h-full">
          <div className="relative h-full rounded-[2rem] border border-gold/40 bg-white p-2 shadow-[0_40px_90px_-50px_rgba(11,59,44,0.55)]">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-[1.6rem] bg-sand/40 sm:min-h-[420px]">
              {!loaded && (
                <div className="absolute inset-0 grid place-items-center text-gold-dark">
                  <div className="flex flex-col items-center gap-3">
                    <span className="size-9 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
                    <span className="font-display text-[10px] tracking-[0.3em]">LOADING MAP…</span>
                  </div>
                </div>
              )}
              <iframe
                title="Wedding location map — Mannarkkad, Kerala"
                src={map.embedUrl}
                className="absolute inset-0 size-full"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setLoaded(true)}
              />
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          {/* Location card */}
          <Reveal variant="right">
            <div className="relative overflow-hidden rounded-[2rem] bg-forest p-7 text-ivory shadow-[0_40px_90px_-50px_rgba(4,31,22,0.9)] sm:p-9">
              <div className="bg-islamic-gold absolute inset-0 opacity-[0.1]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgba(231,207,151,0.25),transparent_55%)]" />
              <div className="pointer-events-none absolute -right-10 -top-6 h-48 w-36 opacity-40">
                <ArchOutline ratio={0.5} gap={6} apex="dot" />
              </div>

              <div className="relative">
                <div className="flex items-center gap-4">
                  <span className="pulse-ring grid size-14 shrink-0 place-items-center rounded-full border border-gold/60 bg-forest-night/60 text-gold-light">
                    <MapPinIcon className="size-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-[10px] tracking-[0.35em] text-gold-light/80">WEDDING VENUE</p>
                    <p className="mt-1">
                      <span className="text-gold-gradient break-words font-display text-[1.3rem] font-semibold tracking-[0.08em] sm:text-2xl sm:tracking-[0.12em]">
                        {event.venueArea}
                      </span>
                    </p>
                  </div>
                </div>

                <dl className="mt-6 space-y-3 font-serif text-lg">
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 font-display text-[10px] leading-7 tracking-[0.25em] text-gold-light/70">VENUE</dt>
                    <dd className={venueName ? "text-ivory" : "italic text-ivory/60"}>{venueName || event.tbaText}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 font-display text-[10px] leading-7 tracking-[0.25em] text-gold-light/70">AREA</dt>
                    <dd className="text-ivory/90">
                      {event.venueArea}, {event.venueRegion}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <a href={map.url} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full">
                    <MapIcon className="size-4" />
                    View Map
                  </a>
                  <a href={map.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline-gold w-full">
                    <NavigationIcon className="size-4" />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* QR code */}
          <Reveal variant="right" delay={120}>
            <LocationQR />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
