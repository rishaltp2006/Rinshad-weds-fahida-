import { Fragment } from "react";
import { WEDDING, pexels } from "@/config/wedding";
import { Divider, FloralCorner, Lantern, Monogram } from "@/components/ornaments";
import { Reveal } from "@/components/Reveal";

export function ThankYou() {
  const { groom, bride, conductedBy } = WEDDING;
  // Keep the colon attached to "by", and each name ("Abdul Salam", "Rishal & Family") unbroken.
  const lead = conductedBy.lead.trim().replace(/\s+:$/, "\u00A0:");
  const hostNames = conductedBy.names
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);

  return (
    <section id="thank-you" className="relative overflow-hidden bg-forest-night py-24 text-ivory md:py-32">
      <img
        src={pexels(34808248, 1280)}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-linear-to-b from-forest-night via-forest-night/80 to-forest-night" />
      <div className="bg-islamic-gold absolute inset-0 opacity-[0.07]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,164,92,0.18),transparent_60%)]" />
      <Lantern className="absolute left-[6%] top-0 w-9 md:left-[14%] md:w-14" chain={50} />
      <Lantern className="absolute right-[6%] top-0 w-9 md:right-[14%] md:w-14" chain={20} delay={0.8} />
      <FloralCorner className="absolute bottom-0 left-0 w-32 -scale-y-100 md:w-56" />
      <FloralCorner className="absolute bottom-0 right-0 w-32 -scale-100 md:w-56" />

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <Reveal>
          <p lang="ar" dir="rtl" className="font-arabic text-3xl leading-relaxed text-gold-light md:text-4xl">
            جَزَاكُمُ اللَّهُ خَيْرًا
          </p>
          <p className="mt-2 font-display text-[10px] tracking-[0.4em] text-gold-light/75 md:text-xs">
            JAZAKUMULLAHU KHAIRAN
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h2 className="mt-6">
            <span className="text-gold-gradient inline-block px-4 pb-2 font-script text-[4.2rem] leading-tight md:text-8xl">
              Thank You
            </span>
          </h2>
        </Reveal>

        <Reveal delay={220}>
          <p className="mx-auto mt-4 max-w-xl font-serif text-xl leading-relaxed text-ivory/85 md:text-2xl">
            Your presence, love and heartfelt duas are the most precious gifts we could ever receive. We look forward
            to celebrating this blessed day with you.
          </p>
        </Reveal>

        <Reveal delay={320}>
          <Divider className="mx-auto mt-10 w-52" />
          <p className="mt-8 font-script text-4xl text-gold-pale">With love &amp; duas,</p>
          <p className="mt-3">
            <span className="text-gold-gradient font-display text-2xl font-semibold tracking-[0.14em] md:text-3xl">
              {groom.name} <br className="sm:hidden" />
              &amp; {bride.name}
            </span>
          </p>
          {hostNames.length > 0 && (
            <p className="mt-4 text-balance font-serif text-lg italic leading-relaxed text-ivory/75 md:mt-5 md:text-xl">
              <span className="block sm:inline">{lead}</span>{" "}
              <span className="font-medium text-gold-light">
                {hostNames.map((name, i) => (
                  <Fragment key={name}>
                    {i > 0 && ", "}
                    <span className="whitespace-nowrap">{name}</span>
                  </Fragment>
                ))}
              </span>
            </p>
          )}
          <Monogram className="mx-auto mt-10 size-20 text-2xl" />
        </Reveal>
      </div>
    </section>
  );
}
