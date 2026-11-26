import { useEffect, useState, type MouseEvent } from "react";
import { WEDDING } from "@/config/wedding";
import { cn } from "@/utils/cn";
import { whatsappChatUrl } from "@/utils/share";
import { useScrollLock } from "@/hooks/useScrollLock";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { Divider, Monogram } from "./ornaments";
import { MapIcon, MenuIcon, PhoneIcon, WhatsAppIcon, XIcon } from "./icons";

const NAV = [
  { id: "home", label: "Home" },
  { id: "invitation", label: "Invitation" },
  { id: "couple", label: "Couple" },
  { id: "countdown", label: "Countdown" },
  { id: "details", label: "Details" },
  { id: "location", label: "Location" },
  { id: "gallery", label: "Gallery" },
  { id: "blessings", label: "Blessings" },
  { id: "contact", label: "Contact" },
] as const;

const NAV_IDS = NAV.map((n) => n.id);

export function Navbar({ visible }: { visible: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(NAV_IDS);
  useScrollLock(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;
      // Offset by the fixed header so section titles are never hidden beneath it.
      const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 72;
      const top = id === "home" ? 0 : target.getBoundingClientRect().top + window.scrollY - headerHeight + 4;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    }, 30);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700",
          visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0",
          scrolled
            ? "border-b border-gold/15 bg-forest-night/85 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20" aria-label="Main">
          <a href="#home" onClick={(e) => go(e, "home")} className="group flex items-center gap-3" aria-label="Back to top">
            <Monogram className="size-11 text-base transition-transform duration-500 group-hover:rotate-6" />
            <span className="hidden whitespace-nowrap font-display text-[11px] tracking-[0.32em] text-gold-light sm:block lg:hidden min-[71.25rem]:block">
              RINSHAD <span className="font-script text-base tracking-normal">&amp;</span> FAHIDA
            </span>
          </a>

          <ul className="hidden items-center lg:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} className={cn("nav-link", active === n.id && "is-active")}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid size-11 place-items-center rounded-full border border-gold/40 bg-forest-night/40 text-gold-light backdrop-blur transition hover:bg-gold/15 lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <MenuIcon className="size-5" />
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-[70] transition-all duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-forest-night/[0.97]" onClick={() => setOpen(false)} />
        <div className="bg-islamic-gold pointer-events-none absolute inset-0 opacity-[0.07]" />
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute right-4 top-3 z-10 grid size-11 place-items-center rounded-full border border-gold/40 text-gold-light"
          aria-label="Close menu"
          tabIndex={open ? 0 : -1}
        >
          <XIcon />
        </button>

        <div
          className={cn(
            "relative flex h-full flex-col items-center justify-center overflow-y-auto px-8 py-16 transition-transform duration-500",
            open ? "translate-y-0" : "-translate-y-6"
          )}
        >
          <Monogram className="size-20 text-2xl" />
          <Divider className="mt-5 w-40" />
          <ul className="mt-6 text-center">
            {NAV.map((n, i) => (
              <li
                key={n.id}
                className={cn("transition-all duration-500", open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
              >
                <a
                  href={`#${n.id}`}
                  onClick={(e) => go(e, n.id)}
                  tabIndex={open ? 0 : -1}
                  className={cn(
                    "block py-2.5 font-display text-base tracking-[0.32em] transition-colors",
                    active === n.id ? "text-gold-light" : "text-ivory/75 hover:text-gold-light"
                  )}
                >
                  {n.label.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex gap-3">
            <a href={WEDDING.contact.phoneHref} className="share-circle !bg-transparent !text-gold-light" aria-label="Call" tabIndex={open ? 0 : -1}>
              <PhoneIcon />
            </a>
            <a
              href={whatsappChatUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="share-circle !bg-transparent !text-gold-light"
              aria-label="WhatsApp"
              tabIndex={open ? 0 : -1}
            >
              <WhatsAppIcon />
            </a>
            <a
              href={WEDDING.map.url}
              target="_blank"
              rel="noopener noreferrer"
              className="share-circle !bg-transparent !text-gold-light"
              aria-label="View map"
              tabIndex={open ? 0 : -1}
            >
              <MapIcon />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
