import { WEDDING } from "@/config/wedding";
import { ArchClip, ArchOutline, Divider, FloralCorner } from "@/components/ornaments";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

/** Surah Ar-Rum 30:21 — verified against the Qur'an.com text */
const VERSE_AR =
  "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ";
const VERSE_EN =
  "And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.";

export function Invitation() {
  const { groom, bride } = WEDDING;

  return (
    <section id="invitation" className="relative overflow-hidden bg-ivory py-20 md:py-28">
      <div className="bg-islamic-emerald absolute inset-0 opacity-[0.045]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(252,248,239,0.95)_30%,transparent_75%)]" />
      <FloralCorner className="absolute left-0 top-0 w-32 md:w-56" />
      <FloralCorner className="absolute bottom-0 right-0 w-32 -scale-100 md:w-56" />

      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <Reveal>
          <p lang="ar" dir="rtl" className="font-arabic text-[1.6rem] leading-relaxed text-forest md:text-3xl">
            السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ
          </p>
          <p className="mt-2 font-display text-[9.5px] tracking-[0.28em] text-gold-dark md:text-xs md:tracking-[0.35em]">
            ASSALAMU ALAIKUM WA RAHMATULLAHI WA BARAKATUH
          </p>
        </Reveal>

        <SectionHeading className="mt-12" kicker="You are Invited" title="Wedding Invitation" />

        {/* Qur'an verse */}
        <Reveal className="mx-auto mt-14 max-w-2xl" variant="zoom">
          <figure className="relative rounded-[2rem] border border-gold/35 bg-white/70 px-5 pb-8 pt-10 shadow-[0_30px_80px_-45px_rgba(11,59,44,0.45)] backdrop-blur-sm sm:px-12">
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/35 bg-ivory px-4 py-1 font-display text-[9.5px] tracking-[0.3em] text-gold-dark">
              SURAH AR-RUM · 30:21
            </span>
            <p lang="ar" dir="rtl" className="font-arabic text-[1.4rem] leading-[2.15] text-forest sm:text-[1.75rem]">
              {VERSE_AR}
            </p>
            <blockquote className="mt-5 font-serif text-[1.15rem] italic leading-relaxed text-ink/75 sm:text-xl">
              “{VERSE_EN}”
            </blockquote>
            <figcaption className="mt-4 font-display text-[10px] tracking-[0.3em] text-gold-dark">
              — THE HOLY QUR’AN
            </figcaption>
          </figure>
        </Reveal>

        {/* Invitation message */}
        <Reveal className="mt-16">
          <Divider className="mx-auto w-48" />
          <p className="mx-auto mt-8 max-w-2xl font-serif text-[1.45rem] font-medium leading-relaxed text-forest sm:text-[1.85rem]">
            With the blessings of Almighty Allah and our beloved families, we joyfully invite you to join us as we
            begin our beautiful journey together.
          </p>
        </Reveal>

        {/* Names card */}
        <Reveal className="mt-16" variant="zoom">
          <div className="relative mx-auto w-full max-w-[26rem] px-8 pb-11 pt-[clamp(6.75rem,31vw,8.75rem)] drop-shadow-[0_30px_40px_rgba(11,59,44,0.28)]">
            <ArchClip ratio={0.45} className="absolute inset-0 bg-linear-to-b from-forest to-forest-night">
              <div className="bg-islamic-gold absolute inset-0 opacity-[0.12]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(231,207,151,0.22),transparent_65%)]" />
            </ArchClip>
            <ArchOutline ratio={0.45} inset={9} gap={6} apex="none" />

            <div className="relative">
              <p className="font-display text-[10px] tracking-[0.4em] text-gold-light/80">THE GROOM</p>
              <p className="mt-2">
                <span className="text-gold-gradient font-display text-[1.9rem] font-semibold tracking-[0.08em] sm:text-4xl">
                  {groom.name}
                </span>
              </p>
              <p className="my-2 font-script text-5xl leading-none text-gold-light">&amp;</p>
              <p className="font-display text-[10px] tracking-[0.4em] text-gold-light/80">THE BRIDE</p>
              <p className="mt-2">
                <span className="text-gold-gradient font-display text-[1.9rem] font-semibold tracking-[0.08em] sm:text-4xl">
                  {bride.name}
                </span>
              </p>
              <Divider className="mx-auto mt-6 w-40" />
              <p className="mt-4 font-serif text-lg italic text-ivory/80">Mannarkkad, Kerala, India</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
