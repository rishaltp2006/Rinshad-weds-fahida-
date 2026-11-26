import type { SVGProps } from "react";
import { cn } from "@/utils/cn";

type IconProps = SVGProps<SVGSVGElement>;

function stroke({ className, ...props }: IconProps) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
    className: cn("size-5 shrink-0", className),
  };
}

function solid({ className, ...props }: IconProps) {
  return { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true, ...props, className: cn("size-5 shrink-0", className) };
}

export const PhoneIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);
export const MapPinIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
export const MapIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3-6-3Z" />
    <path d="M9 3v15M15 6v15" />
  </svg>
);
export const NavigationIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M3 11 22 2l-9 19-2-8-8-2Z" />
  </svg>
);
export const CalendarIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);
export const ClockIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);
export const DomeIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M12 1.8v1.7" />
    <path d="M12 3.5c3.4 1.6 5.5 4 5.5 7.5h-11c0-3.5 2.1-5.9 5.5-7.5Z" />
    <path d="M4 11h16M5.5 11v10M18.5 11v10M3 21h18" />
    <path d="M9.5 21v-4.5a2.5 2.5 0 0 1 5 0V21" />
  </svg>
);
export const UserIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);
export const HeartIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);
export const ShareIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
  </svg>
);
export const DownloadIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="m7 10 5 5 5-5M12 15V3" />
  </svg>
);
export const MenuIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M4 7h16M7 12h13M4 17h16" />
  </svg>
);
export const XIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
export const ChevronLeftIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);
export const ChevronRightIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);
export const ArrowUpIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="m5 12 7-7 7 7M12 19V5" />
  </svg>
);
export const LinkIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);
export const CheckIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
export const MailIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);
export const MailOpenIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z" />
    <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" />
  </svg>
);
export const MusicIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </svg>
);
export const ExpandIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
);
/** House with an arched doorway — the family home */
export const HomeIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.2V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.2" />
    <path d="M10 21v-4.5a2 2 0 0 1 4 0V21" />
  </svg>
);
/** Five-petal blossom */
export const FlowerIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse key={a} cx="12" cy="7.3" rx="2.4" ry="3.4" transform={`rotate(${a} 12 12)`} />
    ))}
    <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
  </svg>
);
export const UsersIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
export const SpeakerOffIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M11 5 6 9H2v6h4l5 4V5Z" />
    <path d="m22 9-6 6M16 9l6 6" />
  </svg>
);
export const PlayIcon = (p: IconProps) => (
  <svg {...solid(p)}>
    <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.92-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
  </svg>
);
export const PauseIcon = (p: IconProps) => (
  <svg {...solid(p)}>
    <rect x="6" y="4.5" width="4" height="15" rx="1.2" />
    <rect x="14" y="4.5" width="4" height="15" rx="1.2" />
  </svg>
);
export const WhatsAppIcon = (p: IconProps) => (
  <svg {...solid(p)}>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.59-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35Zm-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.37l-.36-.22-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.43 9.88-9.88 9.88Zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41Z" />
  </svg>
);
export const FacebookIcon = (p: IconProps) => (
  <svg {...solid(p)}>
    <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07Z" />
  </svg>
);
export const TelegramIcon = (p: IconProps) => (
  <svg {...solid(p)}>
    <path d="M11.94 0A12 12 0 1 0 24 12 12 12 0 0 0 11.94 0Zm4.97 7.22c.1 0 .32.02.46.14a.5.5 0 0 1 .17.33c.02.09.04.3.02.47-.18 1.9-.96 6.5-1.36 8.63-.17.9-.5 1.2-.82 1.23-.7.06-1.22-.46-1.9-.9-1.05-.7-1.65-1.13-2.68-1.8-1.18-.78-.41-1.21.26-1.91.18-.18 3.25-2.98 3.3-3.23.02-.03.02-.15-.05-.21-.07-.06-.17-.04-.25-.02-.1.02-1.79 1.14-5.06 3.35-.48.33-.91.49-1.3.48-.43-.01-1.25-.24-1.87-.44-.75-.25-1.35-.38-1.3-.79.03-.22.33-.44.9-.66 3.5-1.53 5.83-2.53 7-3.02 3.33-1.38 4.02-1.62 4.48-1.63Z" />
  </svg>
);
