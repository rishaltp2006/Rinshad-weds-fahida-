import { useEffect, useState } from "react";
import { WEDDING } from "@/config/wedding";
import { cn } from "@/utils/cn";
import { vars } from "@/utils/format";
import { useScrollLock } from "@/hooks/useScrollLock";
import { ArchClip, ArchOutline, Divider, FloralCorner } from "./ornaments";
import { MailOpenIcon } from "./icons";

type Phase = "closed" | "opening" | "gone";

/** Personal greeting via link, e.g.  https://your-site/?to=Ayesha%20Family */
function readGuestName() {
  try {
    const params = new URLSearchParams(window.location.search);
    return (params.get("to") ?? params.get("guest") ?? "").trim().slice(0, 60);
  } catch {
    return "";
  }
}

function Door({ side }: { side: "left" | "right" }) {
  const left = side === "left";
  return (
    <div
      className={cn(
        "door absolute inset-y-0 w-1/2 overflow-hidden bg-forest",
        left ? "door-left left-0" : "door-right right-0"
      )}
    >
      <div className="absolute inset-0 bg-islamic-gold opacity-[0.16]" />
      <div
        className={cn(
          "absolute inset-0 from-forest-night/85 via-forest/10 to-forest-night/50",
          left ? "bg-linear-to-r" : "bg-linear-to-l"
        )}
      />
      <div
        className={cn(
          "absolute inset-y-3 border-y border-gold/40 sm:inset-y-5",
          left ? "left-3 right-0 border-l sm:left-5" : "left-0 right-3 border-r sm:right-5"
        )}
      />
      <div
        className={cn(
          "absolute inset-y-6 border-y border-gold/20 sm:inset-y-9",
          left ? "left-6 right-0 border-l sm:left-9" : "left-0 right-6 border-r sm:right-9"
        )}
      />
      <div
        className={cn(
          "absolute inset-y-0 w-px bg-linear-to-b from-gold/20 via-gold/80 to-gold/20",
          left ? "right-0" : "left-0"
        )}
      />
      <div
        className={cn(
          "absolute top-1/2 size-10 -translate-y-1/2 rounded-full border-2 border-gold/60 shadow-[0_0_24px_rgba(201,164,92,0.35)]",
          left ? "right-3" : "left-3"
        )}
      />
      <FloralCorner className={cn("absolute top-2 w-28 sm:w-44", left ? "left-2" : "right-2 -scale-x-100")} />
      <FloralCorner
        className={cn("absolute bottom-2 w-28 sm:w-44", left ? "left-2 -scale-y-100" : "right-2 -scale-100")}
      />
    </div>
  );
}

export function IntroOverlay({ onOpen }: { onOpen: () => void }) {
  const [phase, setPhase] = useState<Phase>("closed");
  const [guest] = useState(readGuestName);
  useScrollLock(phase !== "gone");

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  const open = () => {
    if (phase !== "closed") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPhase("opening");
    window.setTimeout(onOpen, reduce ? 0 : 600);
    window.setTimeout(() => setPhase("gone"), reduce ? 50 : 2150);
  };

  if (phase === "gone") return null;
  const { groom, bride } = WEDDING;

  return (
    <div
      className={cn("intro fixed inset-0 z-[100] overflow-hidden", phase === "opening" && "is-opening")}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation cover"
    >
      <div className="absolute inset-0 [perspective:2200px]">
        <Door side="left" />
        <Door side="right" />
      </div>
      <div className="intro-burst" />

      <div className="intro-content absolute inset-0 flex items-center justify-center overflow-y-auto px-4 py-8">
        <div className="relative w-full max-w-[25rem] px-7 pb-10 pt-[7.25rem] text-center sm:px-10">
          <ArchClip ratio={0.55} className="absolute inset-0 bg-forest-night/80 backdrop-blur-sm" />
          <ArchOutline ratio={0.55} gap={8} apex="crescent" className="intro-item" style={vars({ "--d": "0.1s" })} />

          <div className="relative">
            <p
              className="intro-item font-arabic text-[1.55rem] leading-relaxed text-gold-light"
              style={vars({ "--d": "0.3s" })}
              lang="ar"
              dir="rtl"
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <p
              className="intro-item mt-3 font-display text-[10px] tracking-[0.4em] text-gold-light/75"
              style={vars({ "--d": "0.5s" })}
            >
              THE WEDDING INVITATION OF
            </p>

            <h2 className="mt-4" aria-label={`${groom.name} and ${bride.name}`}>
              <span className="intro-item block" style={vars({ "--d": "0.7s" })}>
                <span className="text-gold-gradient font-display text-[2rem] font-semibold leading-tight tracking-[0.06em] sm:text-[2.3rem]">
                  {groom.name}
                </span>
              </span>
              <span
                className="intro-item block font-script text-[2.6rem] leading-none text-gold-light"
                style={vars({ "--d": "0.85s" })}
              >
                &amp;
              </span>
              <span className="intro-item block" style={vars({ "--d": "1s" })}>
                <span className="text-gold-gradient font-display text-[2rem] font-semibold leading-tight tracking-[0.06em] sm:text-[2.3rem]">
                  {bride.name}
                </span>
              </span>
            </h2>

            <Divider className="intro-item mx-auto mt-5 w-44" style={vars({ "--d": "1.15s" })} />

            <p
              className="intro-item mt-5 font-serif text-lg italic leading-snug text-ivory/85"
              style={vars({ "--d": "1.3s" })}
            >
              {guest ? (
                <>
                  Dear <span className="font-semibold not-italic text-gold-pale">{guest}</span>,
                </>
              ) : (
                "Dear Family & Friends,"
              )}
              <br />
              you are cordially invited
            </p>

            <div className="intro-item mt-7" style={vars({ "--d": "1.5s" })}>
              <button type="button" onClick={open} className="btn btn-gold pulse-ring" autoFocus>
                <MailOpenIcon className="size-4" />
                Open Invitation
              </button>
            </div>

            <p
              className="intro-item mt-6 font-display text-[10px] tracking-[0.38em] text-gold-light/60"
              style={vars({ "--d": "1.7s" })}
            >
              MANNARKKAD · KERALA
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
