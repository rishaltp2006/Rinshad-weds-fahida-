import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { fetchBlessings, type Blessing } from "@/utils/blessings";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Divider, FloralCorner } from "@/components/ornaments";
import { HeartIcon } from "@/components/icons";
import { BlessingModal } from "@/components/BlessingModal";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const PAGE_SIZE = 9;

function BlessingCard({ blessing, isNew }: { blessing: Blessing; isNew: boolean }) {
  return (
    <article
      className={cn(
        "blessing-card relative overflow-hidden rounded-[1.75rem] border border-gold/35 bg-white/90 px-6 pb-7 pt-14 text-center shadow-[0_30px_60px_-45px_rgba(11,59,44,0.5)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_35px_70px_-38px_rgba(11,59,44,0.55)]",
        isNew && "is-new"
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-jade/[0.07] to-transparent" />
      <div className="pointer-events-none absolute inset-2 rounded-[1.35rem] border border-gold/15" />
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-3 -translate-x-1/2 font-serif text-[4.2rem] leading-none text-gold/55"
      >
        “
      </span>
      {isNew && (
        <span className="absolute right-4 top-4 rounded-full bg-gold px-2.5 py-1 font-display text-[8.5px] font-semibold tracking-[0.25em] text-forest-night">
          NEW
        </span>
      )}
      <p className="relative whitespace-pre-line break-words font-serif text-[1.14rem] italic leading-relaxed text-ink/80">
        {blessing.message}
      </p>
      <Divider className="relative mx-auto mt-5 w-28" />
      <h3 className="relative mt-4 break-words font-display text-[0.95rem] font-semibold uppercase tracking-[0.14em] text-forest">
        {blessing.name}
      </h3>
      {blessing.relation && (
        <p className="relative mt-2.5">
          <span className="inline-block rounded-full border border-gold/30 bg-jade/[0.06] px-3 py-1 font-display text-[9px] font-semibold tracking-[0.26em] text-gold-dark">
            {blessing.relation.toUpperCase()}
          </span>
        </p>
      )}
    </article>
  );
}

export function Blessings() {
  const [items, setItems] = useState<Blessing[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [open, setOpen] = useState(false);
  const [newId, setNewId] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const localAdds = useRef<Blessing[]>([]);
  const isSm = useMediaQuery("(min-width: 640px)");
  const isLg = useMediaQuery("(min-width: 1024px)");
  const cols = isLg ? 3 : isSm ? 2 : 1;

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const list = await fetchBlessings();
      // Keep blessings sent from this browser visible even if the store is still catching up.
      const ids = new Set(list.map((b) => b.id));
      const pending = localAdds.current.filter((b) => !ids.has(b.id));
      setItems([...pending, ...list].sort((a, b) => b.createdAt - a.createdAt));
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const onSubmitted = useCallback((blessing: Blessing | null) => {
    if (!blessing) return;
    localAdds.current = [blessing, ...localAdds.current];
    setItems((prev) => [blessing, ...prev.filter((b) => b.id !== blessing.id)]);
    setNewId(blessing.id);
    setStatus("ready");
  }, []);

  const viewWall = useCallback(() => {
    setOpen(false);
    window.setTimeout(() => {
      const wall = document.getElementById("blessings-wall");
      if (!wall) return;
      const header = document.querySelector("header")?.getBoundingClientRect().height ?? 72;
      window.scrollTo({ top: wall.getBoundingClientRect().top + window.scrollY - header - 16, behavior: "smooth" });
    }, 60);
  }, []);

  // Balanced columns: each blessing goes to the shortest column, newest first.
  const columns = useMemo(() => {
    const out: Blessing[][] = Array.from({ length: cols }, () => []);
    const heights = new Array<number>(cols).fill(0);
    items.slice(0, limit).forEach((b) => {
      const target = heights.indexOf(Math.min(...heights));
      out[target].push(b);
      heights[target] += 1 + b.message.length / 120;
    });
    return out;
  }, [items, limit, cols]);

  const count = items.length;

  return (
    <section id="blessings" className="relative overflow-hidden bg-ivory py-20 md:py-28">
      {/* Decorative background layers — always painted beneath the content (z-10) */}
      <div className="bg-islamic-emerald pointer-events-none absolute inset-0 opacity-[0.045]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(22,101,76,0.08),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-transparent to-cream/70" />
      <FloralCorner className="pointer-events-none absolute left-0 top-0 w-32 md:w-52" />
      <FloralCorner className="pointer-events-none absolute right-0 top-0 w-32 -scale-x-100 md:w-52" />

      <SectionHeading
        solid
        kicker="Heartfelt Duas"
        title="Blessings from Our Loved Ones"
        subtitle="Your love, wishes and blessings make our special day even more beautiful."
      />

      <Reveal solid className="relative z-10 mt-9 px-5 text-center">
        <button type="button" onClick={() => setOpen(true)} className="btn btn-gold pulse-ring px-7 !text-[0.78rem]">
          Add Your Blessings ❤️
        </button>
        {status === "ready" && count > 0 && (
          <p className="mt-5 font-serif text-lg italic text-ink/60">
            {count} {count === 1 ? "blessing" : "blessings"} received with love
          </p>
        )}
      </Reveal>

      <div id="blessings-wall" className="relative z-10 mx-auto mt-12 max-w-6xl px-4 sm:px-6">
        {status === "loading" && count === 0 && (
          <div className="flex flex-col items-center gap-3 py-10 text-gold-dark" role="status">
            <span className="size-9 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
            <span className="font-display text-[10px] tracking-[0.3em]">GATHERING BLESSINGS…</span>
          </div>
        )}

        {status === "error" && count === 0 && (
          <div className="mx-auto max-w-xl rounded-[2rem] border border-gold/35 bg-white/70 px-6 py-10 text-center">
            <p className="font-serif text-xl text-forest">We couldn't load the blessings right now.</p>
            <p className="mt-2 font-serif text-base italic text-ink/60">You can still send yours — it will be saved.</p>
            <button type="button" onClick={() => void load()} className="btn btn-outline-emerald mt-6">
              Try Again
            </button>
          </div>
        )}

        {status === "ready" && count === 0 && (
          <Reveal solid>
            <div className="mx-auto max-w-xl rounded-[2rem] border border-gold/35 bg-white/75 px-6 py-12 text-center shadow-[0_30px_60px_-45px_rgba(11,59,44,0.45)]">
              <span className="float-slow mx-auto grid size-14 place-items-center rounded-full border border-gold/50 bg-jade/[0.07] text-gold-dark">
                <HeartIcon className="size-6" />
              </span>
              <p className="mx-auto mt-5 max-w-sm font-serif text-[1.45rem] leading-snug text-forest">
                Be the first to send your blessings to the happy couple!
              </p>
              <Divider className="mx-auto mt-5 w-32" />
            </div>
          </Reveal>
        )}

        {count > 0 && (
          <div className="flex items-start gap-5 md:gap-6">
            {columns.map((col, ci) => (
              <div key={ci} className="flex min-w-0 flex-1 flex-col gap-5 md:gap-6">
                {col.map((b, ri) => (
                  <Reveal key={b.id} delay={Math.min(ci + ri, 4) * 90}>
                    <BlessingCard blessing={b} isNew={b.id === newId} />
                  </Reveal>
                ))}
              </div>
            ))}
          </div>
        )}

        {count > limit && (
          <div className="mt-10 text-center">
            <button type="button" onClick={() => setLimit((l) => l + PAGE_SIZE)} className="btn btn-outline-emerald">
              Show More Blessings
            </button>
          </div>
        )}
      </div>

      {open && (
        <BlessingModal existing={items} onClose={() => setOpen(false)} onSubmitted={onSubmitted} onViewWall={viewWall} />
      )}
    </section>
  );
}
