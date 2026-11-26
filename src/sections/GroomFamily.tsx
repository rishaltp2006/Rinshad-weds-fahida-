import type { ReactNode } from "react";
import { WEDDING, type HostIcon } from "@/config/wedding";
import { Divider, FloralCorner } from "@/components/ornaments";
import { FlowerIcon, HeartIcon, HomeIcon, UsersIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

const ICONS: Record<HostIcon, ReactNode> = {
  home: <HomeIcon className="size-5" />,
  heart: <HeartIcon className="size-5" />,
  flower: <FlowerIcon className="size-5" />,
  users: <UsersIcon className="size-5" />,
};

/** "Hosted by the Groom's Family" — warm invitation from the groom's parents & siblings. */
export function GroomFamily() {
  const { hosts } = WEDDING;

  return (
    <section id="hosts" aria-labelledby="hosts-title" className="relative overflow-hidden bg-ivory py-20 md:py-28">
      {/* Decorative background layers — always painted beneath the content (z-10) */}
      <div className="bg-islamic-emerald pointer-events-none absolute inset-0 opacity-[0.04]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(242,214,207,0.32),transparent_60%)]" />
      <FloralCorner className="pointer-events-none absolute right-0 top-0 w-28 -scale-x-100 sm:w-36 lg:w-52" />
      <FloralCorner className="pointer-events-none absolute bottom-0 left-0 w-28 -scale-y-100 sm:w-36 lg:w-52" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal solid className="mx-auto max-w-4xl text-center">
          <span className="host-pill">
            <HeartIcon className="size-3.5 fill-current" />
            {hosts.pill}
          </span>
          <h2
            id="hosts-title"
            className="mt-6 text-balance px-2 font-script text-[2.9rem] leading-[1.15] text-gold-dark sm:text-[3.5rem] lg:text-[4.2rem]"
          >
            {hosts.title}
          </h2>
          <Divider className="mx-auto mt-5 w-52" />
          <p className="mx-auto mt-6 max-w-2xl font-serif text-[1.2rem] leading-relaxed text-ink/75 md:text-[1.35rem]">
            {hosts.intro}
          </p>
        </Reveal>

        <ul
          aria-label="Hosts of the Nikkah ceremony"
          className="mx-auto mt-12 grid max-w-md auto-rows-fr gap-4 sm:max-w-none sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 xl:gap-6"
        >
          {hosts.members.map((member, i) => (
            <li key={member.label} className="h-full">
              <Reveal solid delay={i * 110} className="h-full">
                <article className="host-card flex h-full flex-col items-center justify-center px-5 py-8 text-center lg:px-4 xl:px-5">
                  <span className="host-icon" aria-hidden="true">
                    {ICONS[member.icon]}
                  </span>
                  <p className="mt-5 font-display text-[10px] font-semibold tracking-[0.26em] text-gold-dark">
                    {member.label}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-3 h-px w-12 bg-linear-to-r from-transparent via-gold/70 to-transparent"
                  />
                  <h3 className="mt-3 text-balance font-display text-[1.3rem] font-semibold leading-snug tracking-[0.08em] text-forest lg:text-[1.1rem] xl:text-[1.25rem]">
                    {member.name}
                  </h3>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal solid className="mx-auto mt-14 max-w-3xl text-center sm:px-10 md:mt-16 lg:px-0">
          <Divider className="mx-auto w-44" />
          <p className="mt-6 text-pretty font-serif text-[1.25rem] italic leading-relaxed text-forest/85 md:text-[1.5rem]">
            “{hosts.closing}”
          </p>
        </Reveal>
      </div>
    </section>
  );
}
