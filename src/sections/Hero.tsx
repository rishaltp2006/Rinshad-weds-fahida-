import { WEDDING, pexels } from "@/config/wedding";
import { cn } from "@/utils/cn";
import { vars } from "@/utils/format";
import { ArchClip, ArchOutline, Divider, FloralCorner, Lantern } from "@/components/ornaments";
import { MapPinIcon } from "@/components/icons";

/** Lantern chains fade in from the top so they never clash with the navigation bar. */
const CHAIN_FADE = "[mask-image:linear-gradient(to_bottom,transparent,#000_72px)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,#000_72px)]";

export function Hero({ ready }: { ready: boolean }) {
  const { groom, bride, images } = WEDDING;
  const id = images.hero;

  return (
    <section
      id="home"
      className={cn(
        "hero relative flex min-h-svh items-center justify-center overflow-hidden bg-forest-night text-ivory",
        ready && "is-ready"
      )}
    >
      {/* Background layers */}
      <img
        src={pexels(id, 1280)}
        srcSet={`${pexels(id, 800)} 800w, ${pexels(id, 1280)} 1280w, ${pexels(id, 1920)} 1920w`}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="hero-bg absolute inset-0 size-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-linear-to-b from-forest-night/85 via-forest/65 to-forest-night" />
      <div className="bg-islamic-gold absolute inset-0 opacity-[0.09]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(240,214,150,0.28),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(2,18,12,0.7)_100%)]" />

      {/* Hanging lanterns */}
      <Lantern
        className={cn("absolute left-[19%] top-0 w-9 sm:left-[16%] sm:w-11 lg:left-[17%] lg:w-14", CHAIN_FADE)}
        chain={110}
      />
      <Lantern
        className={cn("absolute right-[19%] top-0 w-9 sm:right-[16%] sm:w-11 lg:right-[17%] lg:w-14", CHAIN_FADE)}
        chain={150}
        delay={1.3}
      />

      {/* Golden florals (top pair sits just below the navigation bar) */}
      <FloralCorner active={ready} className="absolute left-0 top-14 w-36 sm:w-48 md:top-[4.6rem] lg:w-64" />
      <FloralCorner
        active={ready}
        className="absolute right-0 top-14 w-36 -scale-x-100 sm:w-48 md:top-[4.6rem] lg:w-64"
      />
      <FloralCorner active={ready} className="absolute bottom-0 left-0 w-36 -scale-y-100 sm:w-48 lg:w-64" />
      <FloralCorner active={ready} className="absolute bottom-0 right-0 w-36 -scale-100 sm:w-48 lg:w-64" />

      {/* Arch-framed invitation */}
      <div className="relative z-10 w-full px-4 pb-24 pt-24 md:pb-20">
        <div className="relative mx-auto w-full max-w-[37rem] px-6 pb-11 pt-[clamp(6.25rem,29vw,7rem)] text-center sm:px-14">
          <ArchClip ratio={0.44} className="absolute inset-0 bg-forest-night/40 backdrop-blur-[2px]" />
          <ArchOutline ratio={0.44} gap={9} apex="crescent" className="hero-item" style={vars({ "--d": "0.1s" })} />

          <div className="relative">
            <p
              className="hero-item font-arabic text-[1.45rem] leading-relaxed text-gold-light sm:text-[1.8rem]"
              style={vars({ "--d": "0.25s" })}
              lang="ar"
              dir="rtl"
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <p
              className="hero-item mt-2 font-display text-[9.5px] tracking-[0.36em] text-gold-light/85 sm:text-[11px] sm:tracking-[0.42em]"
              style={vars({ "--d": "0.4s" })}
            >
              BISMILLAHIR RAHMANIR RAHEEM
            </p>
            <Divider className="hero-item mx-auto mt-5 w-44 sm:w-56" style={vars({ "--d": "0.55s" })} />

            <h1 className="mt-6" aria-label={`${groom.name} & ${bride.name}`}>
              <span className="hero-item block" style={vars({ "--d": "0.7s" })}>
                <span className="text-gold-gradient inline-block whitespace-nowrap font-display text-[clamp(2rem,8.6vw,3.5rem)] font-semibold leading-[1.08] tracking-[0.05em]">
                  {groom.name}
                </span>
              </span>
              <span
                className="hero-item block font-script text-[clamp(2.6rem,10vw,3.6rem)] leading-[1.05] text-gold-light"
                style={vars({ "--d": "0.9s" })}
              >
                &amp;
              </span>
              <span className="hero-item block" style={vars({ "--d": "1.05s" })}>
                <span className="text-gold-gradient inline-block whitespace-nowrap font-display text-[clamp(2rem,8.6vw,3.5rem)] font-semibold leading-[1.08] tracking-[0.05em]">
                  {bride.name}
                </span>
              </span>
            </h1>

            <p
              className="hero-item mt-5 font-script text-[clamp(1.8rem,7vw,2.45rem)] leading-tight text-gold-pale"
              style={vars({ "--d": "1.3s" })}
            >
              Two Hearts, One Beautiful Journey
            </p>
            <p
              className="hero-item mx-auto mt-4 max-w-md font-serif text-[1.15rem] leading-relaxed text-ivory/85 sm:text-xl"
              style={vars({ "--d": "1.5s" })}
            >
              Together with our families, we invite you to celebrate our wedding.
            </p>
            <div className="hero-item mt-6" style={vars({ "--d": "1.7s" })}>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest-night/50 px-4 py-2 font-display text-[10px] tracking-[0.3em] text-gold-light sm:text-[11px]">
                <MapPinIcon className="size-3.5" />
                MANNARKKAD · KERALA
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator — decorative only (no longer jumps to the next section) */}
      <div
        aria-hidden="true"
        className="hero-item pointer-events-none absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 select-none flex-col items-center gap-2 text-gold-light/85"
        style={vars({ "--d": "2s" })}
      >
        <span className="scroll-mouse">
          <span className="scroll-dot" />
        </span>
        <span className="font-display text-[9px] tracking-[0.4em]">SCROLL</span>
      </div>

    </section>
  );
}
