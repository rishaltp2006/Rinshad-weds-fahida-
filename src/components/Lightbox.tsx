import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { pexels, type GalleryImage } from "@/config/wedding";
import { cn } from "@/utils/cn";
import { useScrollLock } from "@/hooks/useScrollLock";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "./icons";

export const fullSrc = (img: GalleryImage) => img.src ?? pexels(img.id, 1800);

export function Lightbox({
  images,
  index,
  onClose,
  onNavigate,
}: {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  useScrollLock(true);
  const [loaded, setLoaded] = useState(false);
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = images.length;
  const img = images[index];

  const go = useCallback(
    (dir: 1 | -1) => {
      setLoaded(false);
      onNavigate((index + dir + count) % count);
    },
    [index, count, onNavigate]
  );

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  useEffect(() => {
    [1, -1].forEach((d) => {
      const preload = new Image();
      preload.src = fullSrc(images[(index + d + count) % count]);
    });
  }, [index, images, count]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${count}: ${img.title}`}
      className="fade-in fixed inset-0 z-[90] flex flex-col bg-forest-night/95 backdrop-blur-md"
      onClick={onClose}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-gold-light sm:px-6">
        <span className="font-display text-xs tracking-[0.3em]">
          {index + 1} / {count}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="grid size-11 place-items-center rounded-full border border-gold/40 transition hover:bg-gold/15"
        >
          <XIcon />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-3 sm:px-20">
        {!loaded && (
          <span className="absolute size-10 animate-spin rounded-full border-2 border-gold/30 border-t-gold" aria-hidden="true" />
        )}
        <img
          key={img.id}
          src={fullSrc(img)}
          alt={img.alt}
          onLoad={() => setLoaded(true)}
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "max-h-[70vh] max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-gold/30 transition duration-500 sm:max-h-[74vh]",
            loaded ? "scale-100 opacity-100" : "scale-95 opacity-0"
          )}
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(-1);
          }}
          aria-label="Previous photo"
          className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-gold/40 bg-forest-night/60 text-gold-light backdrop-blur transition hover:bg-gold/20 sm:left-6 sm:size-12"
        >
          <ChevronLeftIcon />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(1);
          }}
          aria-label="Next photo"
          className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-gold/40 bg-forest-night/60 text-gold-light backdrop-blur transition hover:bg-gold/20 sm:right-6 sm:size-12"
        >
          <ChevronRightIcon />
        </button>
      </div>

      <div className="px-6 pb-7 pt-4 text-center" onClick={(e) => e.stopPropagation()}>
        <p className="font-display text-xs tracking-[0.3em] text-gold-light">{img.title.toUpperCase()}</p>
        <p className="mt-1 font-serif text-lg italic text-ivory/75">{img.caption}</p>
      </div>
    </div>,
    document.body
  );
}
