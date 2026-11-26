import { useCallback, useMemo, useState } from "react";
import { WEDDING, pexels, type GalleryImage } from "@/config/wedding";
import { cn } from "@/utils/cn";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ArchClip, ArchOutline, FloralCorner } from "@/components/ornaments";
import { ExpandIcon } from "@/components/icons";
import { Lightbox } from "@/components/Lightbox";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

function Tile({ img, index, onOpen }: { img: GalleryImage; index: number; onOpen: (i: number) => void }) {
  const portrait = img.height > img.width;
  const src = img.src ?? pexels(img.id, 800);
  const srcSet = img.src
    ? undefined
    : `${pexels(img.id, 480)} 480w, ${pexels(img.id, 800)} 800w, ${pexels(img.id, 1200)} 1200w`;

  const content = (
    <>
      <img
        src={src}
        srcSet={srcSet}
        sizes="(min-width: 768px) 33vw, 50vw"
        alt={img.alt}
        width={img.width}
        height={img.height}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full bg-forest transition duration-[1.1s] ease-out group-hover:scale-[1.06]"
        style={{ aspectRatio: `${img.width} / ${img.height}` }}
      />
      <div className="absolute inset-0 bg-linear-to-t from-forest-night/85 via-forest-night/5 to-transparent opacity-90 transition duration-500 md:opacity-0 md:group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-3 text-left transition duration-500 md:translate-y-2 md:p-5 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
        <p className="font-display text-[8.5px] tracking-[0.24em] text-gold-light sm:text-[10px] md:text-[11px] md:tracking-[0.3em]">
          {img.title.toUpperCase()}
        </p>
        <p className="hidden font-serif text-base italic text-ivory/85 md:block">{img.caption}</p>
      </div>
      <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-forest-night/55 text-gold-light opacity-0 backdrop-blur transition group-hover:opacity-100">
        <ExpandIcon className="size-4" />
      </span>
    </>
  );

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`View photo: ${img.title}`}
      className={cn(
        "group relative block w-full cursor-zoom-in overflow-hidden text-left",
        portrait ? "rounded-b-2xl" : "rounded-2xl ring-1 ring-gold/25"
      )}
    >
      {portrait ? (
        <>
          <ArchClip ratio={0.5} className="relative">
            {content}
          </ArchClip>
          <ArchOutline
            ratio={0.5}
            inset={7}
            double={false}
            strokeWidth={1.2}
            apex="none"
            className="opacity-0 transition duration-500 group-hover:opacity-100"
          />
        </>
      ) : (
        <>
          {content}
          <span className="pointer-events-none absolute inset-[7px] rounded-xl border border-gold-light/70 opacity-0 transition duration-500 group-hover:opacity-100" />
        </>
      )}
    </button>
  );
}

export function Gallery() {
  const images = WEDDING.gallery;
  const isMd = useMediaQuery("(min-width: 768px)");
  const cols = isMd ? 3 : 2;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const close = useCallback(() => setOpenIndex(null), []);

  // Balanced masonry: tallest photos are placed first into the shortest column,
  // then each column keeps the original gallery order.
  const columns = useMemo(() => {
    const out: { img: GalleryImage; index: number }[][] = Array.from({ length: cols }, () => []);
    const heights = new Array<number>(cols).fill(0);
    images
      .map((img, index) => ({ img, index, h: img.height / img.width }))
      .sort((a, b) => b.h - a.h || a.index - b.index)
      .forEach((item) => {
        const target = heights.indexOf(Math.min(...heights));
        out[target].push(item);
        heights[target] += item.h + 0.08;
      });
    return out.map((col) => col.sort((a, b) => a.index - b.index));
  }, [images, cols]);

  return (
    <section id="gallery" className="relative overflow-hidden bg-forest-deep py-20 text-ivory md:py-28">
      <div className="bg-islamic-gold absolute inset-0 opacity-[0.06]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,164,92,0.18),transparent_55%)]" />
      <FloralCorner className="absolute left-0 top-0 w-32 opacity-80 md:w-52" />
      <FloralCorner className="absolute right-0 top-0 w-32 -scale-x-100 opacity-80 md:w-52" />

      <SectionHeading
        dark
        kicker="Moments of Joy"
        title="Wedding Gallery"
        subtitle="A glimpse of the elegance, traditions and little details that make a wedding unforgettable."
      />

      <div className="relative mx-auto mt-14 flex max-w-6xl gap-3 px-3 sm:px-5 md:gap-5">
        {columns.map((col, ci) => (
          <div key={ci} className="flex flex-1 flex-col gap-3 md:gap-5">
            {col.map(({ img, index }, ri) => (
              <Reveal key={img.id} delay={(ci + ri) * 90} variant="up">
                <Tile img={img} index={index} onOpen={setOpenIndex} />
              </Reveal>
            ))}
          </div>
        ))}
      </div>

      <p className="relative mt-10 text-center font-serif text-sm italic text-ivory/45">
        Wedding-inspired imagery · tap any photo to view it full screen
      </p>

      {openIndex !== null && (
        <Lightbox images={images} index={openIndex} onClose={close} onNavigate={setOpenIndex} />
      )}
    </section>
  );
}
