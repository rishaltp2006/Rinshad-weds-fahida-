import { WEDDING } from "@/config/wedding";

/** Public invitation link (personal `?to=` greetings are stripped before sharing). */
export function getInviteUrl() {
  const configured = WEDDING.site.url.trim();
  if (configured) return configured;
  try {
    const url = new URL(window.location.href);
    url.hash = "";
    url.searchParams.delete("to");
    url.searchParams.delete("guest");
    return url.toString();
  } catch {
    return window.location.href;
  }
}

export const getShareMessage = () => `${WEDDING.site.shareText}\n\nView the invitation: ${getInviteUrl()}`;

/** Opens a WhatsApp chat with the family contact number. */
export const whatsappChatUrl = () =>
  `https://wa.me/${WEDDING.contact.whatsappNumber}?text=${encodeURIComponent(WEDDING.contact.whatsappMessage)}`;

/** Shares the invitation through WhatsApp (contact picker). */
export const whatsappShareUrl = () => `https://wa.me/?text=${encodeURIComponent(getShareMessage())}`;
export const facebookShareUrl = () => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getInviteUrl())}`;
export const telegramShareUrl = () =>
  `https://t.me/share/url?url=${encodeURIComponent(getInviteUrl())}&text=${encodeURIComponent(WEDDING.site.shareText)}`;
export const emailShareUrl = () =>
  `mailto:?subject=${encodeURIComponent(WEDDING.site.title)}&body=${encodeURIComponent(getShareMessage())}`;

export async function nativeShare(): Promise<"shared" | "cancelled" | "unsupported"> {
  if (typeof navigator === "undefined" || typeof navigator.share !== "function") return "unsupported";
  try {
    await navigator.share({ title: WEDDING.site.title, text: WEDDING.site.shareText, url: getInviteUrl() });
    return "shared";
  } catch (error) {
    return error instanceof DOMException && error.name === "AbortError" ? "cancelled" : "unsupported";
  }
}

export async function copyText(text: string) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall back below */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}
