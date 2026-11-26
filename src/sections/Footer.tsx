import { WEDDING } from "@/config/wedding";
import { Divider } from "@/components/ornaments";
import { ArrowUpIcon } from "@/components/icons";

export function Footer() {
  const { groom, bride } = WEDDING;

  return (
    <footer className="relative border-t border-gold/20 bg-[#03170f] px-6 pb-28 pt-14 text-center text-ivory/80 sm:pb-14">
      <div className="bg-islamic-gold pointer-events-none absolute inset-0 opacity-[0.04]" />
      <div className="relative">
        <p className="font-serif text-xl">
          Made with Love{" "}
          <span role="img" aria-label="love">
            ❤️
          </span>
        </p>
        <p className="mt-3">
          <span className="text-gold-gradient font-display text-xl font-semibold tracking-[0.18em] md:text-2xl">
            {groom.name} &amp; {bride.name}
          </span>
        </p>
        <Divider className="mx-auto mt-5 w-44" />
        <p className="mt-5 font-serif text-lg italic text-ivory/65">Thank you for being part of our special day.</p>
        <a
          href="#home"
          className="mt-8 inline-flex items-center gap-2 font-display text-[10px] tracking-[0.35em] text-gold-light/75 transition hover:text-gold-light"
        >
          <ArrowUpIcon className="size-4" />
          BACK TO TOP
        </a>
      </div>
    </footer>
  );
}
