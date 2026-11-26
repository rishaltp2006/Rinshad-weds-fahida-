import { useState } from "react";
import { WEDDING } from "@/config/wedding";
import {
  copyText,
  emailShareUrl,
  facebookShareUrl,
  getInviteUrl,
  nativeShare,
  telegramShareUrl,
  whatsappChatUrl,
  whatsappShareUrl,
} from "@/utils/share";
import { ArchClip, ArchOutline, Monogram } from "@/components/ornaments";
import {
  CheckIcon,
  FacebookIcon,
  LinkIcon,
  MailIcon,
  PhoneIcon,
  ShareIcon,
  TelegramIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Contact() {
  const { groom, bride, contact } = WEDDING;
  const [status, setStatus] = useState("");

  const flash = (message: string) => {
    setStatus(message);
    window.setTimeout(() => setStatus(""), 2600);
  };

  const onShare = async () => {
    const result = await nativeShare();
    if (result === "unsupported") {
      const ok = await copyText(getInviteUrl());
      flash(ok ? "Invitation link copied — share it anywhere!" : "Use the share buttons below 💚");
    }
  };

  const onCopy = async () => {
    const ok = await copyText(getInviteUrl());
    flash(ok ? "Invitation link copied!" : "Could not copy — please copy the address bar link.");
  };

  const shareLinks = [
    { href: whatsappShareUrl(), label: "Share on WhatsApp", icon: <WhatsAppIcon /> },
    { href: facebookShareUrl(), label: "Share on Facebook", icon: <FacebookIcon /> },
    { href: telegramShareUrl(), label: "Share on Telegram", icon: <TelegramIcon /> },
    { href: emailShareUrl(), label: "Share by Email", icon: <MailIcon /> },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-cream py-20 md:py-28">
      {/* Decorative background layers — always painted beneath the content (z-10) */}
      <div className="bg-islamic-emerald pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-ivory via-transparent to-ivory/60" />

      <SectionHeading
        solid
        kicker="Get in Touch"
        title="Contact"
        subtitle="For any queries or assistance, please feel free to reach out — we would love to hear from you."
      />

      <Reveal solid variant="zoom" className="relative z-10 mx-auto mt-14 max-w-2xl px-4">
        <div className="relative px-5 pb-10 pt-[clamp(6rem,24vw,8.5rem)] text-center drop-shadow-[0_35px_45px_rgba(11,59,44,0.18)] sm:px-14">
          <ArchClip ratio={0.42} className="absolute inset-0 bg-ivory">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(231,207,151,0.35),transparent_60%)]" />
          </ArchClip>
          <ArchOutline ratio={0.42} inset={9} gap={6} apex="none" />

          <div className="relative">
            <Monogram tone="light" className="mx-auto size-20 text-2xl" />
            <h3 className="mt-5 font-display text-[1.45rem] font-semibold tracking-[0.12em] text-forest sm:text-3xl">
              {groom.name}
              <br className="sm:hidden" />{" "}
              <span className="font-script text-[1.3em] font-normal tracking-normal text-gold-dark">&amp;</span> {bride.name}
            </h3>

            <p className="mt-6 font-display text-[10px] tracking-[0.35em] text-gold-dark">CONTACT</p>
            <a
              href={contact.phoneHref}
              className="mt-1 inline-block font-serif text-[2rem] font-semibold text-forest transition hover:text-gold-dark"
            >
              {contact.phoneDisplay}
            </a>

            <div className="mx-auto mt-7 grid max-w-md gap-3 sm:grid-cols-3">
              <a href={whatsappChatUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <WhatsAppIcon className="size-4" />
                WhatsApp
              </a>
              <a href={contact.phoneHref} className="btn btn-gold">
                <PhoneIcon className="size-4" />
                Call
              </a>
              <button type="button" onClick={onShare} className="btn btn-emerald">
                <ShareIcon className="size-4" />
                Share
              </button>
            </div>

            <div className="mt-9">
              <p className="font-script text-3xl text-gold-dark">Share the joy</p>
              <div className="mt-3 flex flex-wrap justify-center gap-3">
                {shareLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="share-circle"
                  >
                    {s.icon}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={onCopy}
                  aria-label="Copy invitation link"
                  title="Copy invitation link"
                  className="share-circle"
                >
                  {status ? <CheckIcon /> : <LinkIcon />}
                </button>
              </div>
              <p role="status" aria-live="polite" className="mt-3 min-h-6 font-serif text-base italic text-forest">
                {status}
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
