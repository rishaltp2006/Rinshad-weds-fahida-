import { WEDDING, pexels } from "@/config/wedding";
import { ArchClip, ArchOutline, Divider, FloralCorner } from "@/components/ornaments";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

type Person = typeof WEDDING.groom;

function PersonCard({ person, imageId, from }: { person: Person; imageId: number; from: "left" | "right" }) {
  return (
    <Reveal solid variant={from} className="mx-auto w-full max-w-[20rem] text-center">
      <div className="group relative px-3 pb-3 pt-6">
        <ArchOutline
          ratio={0.5}
          gap={7}
          apex="dot"
          className="transition duration-700 group-hover:drop-shadow-[0_0_12px_rgba(201,164,92,0.6)]"
        />
        <div className="relative">
          {/* Only static layers live inside the clip, so the arch stays crisp during animations */}
          <ArchClip ratio={0.5} className="relative aspect-[3/4] bg-forest">
            {person.photo ? (
              <img
                src={person.photo}
                alt={person.name}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover transition duration-[1.4s] ease-out group-hover:scale-105"
              />
            ) : (
              <>
                {/* Wedding-themed image (replace with a real photo via WEDDING.*.photo) */}
                <img
                  src={pexels(imageId, 600, 800)}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover opacity-60 transition duration-[1.4s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-b from-forest-night/60 via-forest/50 to-forest-night/90" />
                <div className="bg-islamic-gold absolute inset-0 opacity-[0.1]" />
              </>
            )}
          </ArchClip>
          {!person.photo && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-12">
              <div className="float-slow relative grid size-28 place-items-center rounded-full border border-gold/70 bg-forest-night/70 shadow-[0_0_40px_rgba(201,164,92,0.25)] sm:size-32">
                <span className="absolute inset-1.5 rounded-full border border-dashed border-gold/45" />
                <span className="text-gold-gradient px-1 font-display text-5xl font-semibold sm:text-6xl">
                  {person.initial}
                </span>
              </div>
              <Divider tone="light" className="mt-6 w-28" />
            </div>
          )}
        </div>
        <FloralCorner className="absolute -bottom-4 -left-5 w-24 -scale-y-100 sm:w-28" />
        <FloralCorner className="absolute -bottom-4 -right-5 w-24 -scale-100 sm:w-28" />
      </div>

      <p className="mt-7 font-script text-[2.3rem] leading-none text-gold-dark">{person.role}</p>
      <h3 className="mt-2 font-display text-[1.75rem] font-semibold tracking-[0.12em] text-forest sm:text-3xl">
        {person.name}
      </h3>
      {person.parents && <p className="mt-2 font-serif text-base text-ink/70">{person.parents}</p>}
      <p className="mx-auto mt-3 max-w-[17rem] font-serif text-lg italic leading-snug text-ink/65">{person.note}</p>
    </Reveal>
  );
}

export function Couple() {
  const { groom, bride, images } = WEDDING;

  return (
    <section id="couple" className="relative overflow-hidden bg-cream py-20 md:py-28">
      {/* Decorative background layers — always painted beneath the content (z-10) */}
      <div className="bg-islamic-emerald pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-ivory via-transparent to-ivory/70" />

      <SectionHeading
        solid
        kicker="The Blessed Couple"
        title="Groom & Bride"
        subtitle="Two souls brought together by the will of Allah, bound by love, faith and mercy."
      />

      <div className="relative z-10 mx-auto mt-16 grid max-w-5xl items-center gap-12 px-6 md:grid-cols-[1fr_auto_1fr] md:gap-6">
        <PersonCard person={groom} imageId={images.groomCard} from="left" />
        <Reveal solid variant="zoom" className="flex flex-col items-center">
          <span className="hidden h-24 w-px bg-linear-to-b from-transparent to-gold/70 md:block" />
          <span className="font-script text-7xl leading-none text-gold md:my-3 md:text-8xl">&amp;</span>
          <span className="hidden h-24 w-px bg-linear-to-t from-transparent to-gold/70 md:block" />
        </Reveal>
        <PersonCard person={bride} imageId={images.brideCard} from="right" />
      </div>
    </section>
  );
}
