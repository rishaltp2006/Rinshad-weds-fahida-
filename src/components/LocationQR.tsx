import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { WEDDING } from "@/config/wedding";
import { DownloadIcon } from "./icons";

/** Real, scannable QR code of the exact Google Maps link (black on white). */
const QR_OPTIONS = {
  errorCorrectionLevel: "M" as const,
  margin: 2,
  width: 1024,
  color: { dark: "#000000", light: "#FFFFFF" },
};

export function LocationQR() {
  const url = WEDDING.map.url;
  const [src, setSrc] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(url, QR_OPTIONS)
      .then((dataUrl) => alive && setSrc(dataUrl))
      .catch(() => alive && setSrc(""));
    return () => {
      alive = false;
    };
  }, [url]);

  /** Downloads a print-ready 1200 × 1440 PNG: QR code + "SCAN TO VIEW LOCATION". */
  const download = async () => {
    if (!src || busy) return;
    setBusy(true);
    try {
      const W = 1200;
      const H = 1440;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unsupported");

      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, W, H);

      const qr = new Image();
      qr.src = src;
      await qr.decode();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(qr, 100, 70, 1000, 1000);

      await document.fonts?.ready;
      ctx.fillStyle = "#000000";
      ctx.textAlign = "center";
      ctx.font = '600 58px Cinzel, "Times New Roman", serif';
      ctx.fillText("SCAN TO VIEW LOCATION", W / 2, 1170);
      ctx.font = '500 42px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(`${WEDDING.groom.name} & ${WEDDING.bride.name} · ${WEDDING.event.venueArea}, KERALA`, W / 2, 1245);
      ctx.fillStyle = "#555555";
      ctx.font = '400 30px Arial, Helvetica, sans-serif';
      ctx.fillText(url, W / 2, 1320);

      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      const href = blob ? URL.createObjectURL(blob) : canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = href;
      a.download = "rinshad-fahida-wedding-location-qr.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (blob) window.setTimeout(() => URL.revokeObjectURL(href), 5000);
    } catch {
      // Fallback: open the plain QR image so it can be saved manually.
      window.open(src, "_blank", "noopener");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-gold/40 bg-white p-6 text-center shadow-[0_30px_70px_-40px_rgba(11,59,44,0.45)] sm:p-8">
      <p className="font-display text-[10px] tracking-[0.35em] text-gold-dark">LOCATION QR CODE</p>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="mx-auto mt-4 block w-fit rounded-2xl border border-gold/30 bg-white p-3 transition hover:shadow-[0_0_0_4px_rgba(201,164,92,0.25)]"
        aria-label="Open the wedding location in Google Maps"
      >
        {src ? (
          <img
            src={src}
            alt="QR code — scan to open the wedding location in Google Maps"
            width={220}
            height={220}
            className="block size-[200px] sm:size-[220px]"
          />
        ) : (
          <span className="block size-[200px] animate-pulse rounded-lg bg-cream sm:size-[220px]" />
        )}
      </a>

      <p className="mt-4 font-display text-xs font-semibold tracking-[0.32em] text-black">SCAN TO VIEW LOCATION</p>
      <p className="mt-1 font-serif text-sm italic text-ink/55">Scan with your phone camera · or tap the code</p>

      <button type="button" onClick={download} disabled={!src || busy} className="btn btn-emerald mt-5">
        <DownloadIcon className="size-4" />
        {busy ? "Preparing…" : "Download QR Code"}
      </button>
    </div>
  );
}
