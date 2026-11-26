/* =============================================================================
 *  💍  WEDDING INVITATION — ALL EDITABLE DETAILS LIVE IN THIS ONE FILE
 * =============================================================================
 *  1. Change any value below.
 *  2. Save the file and rebuild:   npm run build
 *
 *  ⚠️  The wedding DATE, TIME and VENUE NAME are intentionally left EMPTY
 *      until they are confirmed. While empty, guests see "To be announced"
 *      and the countdown politely waits. As soon as a date is entered, the
 *      countdown, the formatted date and the "Add to Calendar" buttons all
 *      switch on automatically.
 * ========================================================================== */

/** Optimised, royalty-free image from the Pexels CDN (auto-compressed + resized). */
export function pexels(id: number, width: number, height?: number) {
  const base = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
  return height ? `${base}&h=${height}&fit=crop` : base;
}

export type GalleryImage = {
  /** Pexels photo id (ignored when `src` is provided) */
  id: number;
  /** Optional: URL of your own photo — overrides the Pexels image */
  src?: string;
  /** Original pixel size — only used to keep the layout stable while loading */
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
};

export type HostIcon = "home" | "heart" | "flower" | "users";
export type Host = {
  /** Small uppercase label, e.g. "FATHER OF THE GROOM" */
  label: string;
  name: string;
  /** home · heart · flower · users */
  icon: HostIcon;
};

export const WEDDING = {
  /* ------------------------------------------------------------------ Couple */
  groom: {
    name: "RINSHAD TP",
    initial: "R",
    role: "The Groom",
    /** Optional, e.g. "S/o Mr. ______ & Mrs. ______" — leave "" to hide */
    parents: "",
    /** Optional photo URL — leave "" to show the elegant monogram frame */
    photo: "",
    note: "With a heart full of gratitude, beginning a blessed new chapter.",
  },
  bride: {
    name: "FAHIDA",
    initial: "F",
    role: "The Bride",
    /** Optional, e.g. "D/o Mr. ______ & Mrs. ______" — leave "" to hide */
    parents: "",
    /** Optional photo URL — leave "" to show the elegant monogram frame */
    photo: "",
    note: "With a heart full of love, stepping into a beautiful forever.",
  },

  /* ------------------------------------------------- Thank You sign-off line */
  /** Shown directly under the couple's names in the closing "With love & duas," sign-off */
  conductedBy: {
    lead: "Conducted with love by :",
    /** Comma-separated — each name is kept together on one line */
    names: "Abdul Salam, Ramla, Rinshana, Rishal & Family",
  },

  /* ------------------------------------------------------------------- Event */
  event: {
    title: "Wedding Ceremony",
    /** ← "YYYY-MM-DD", e.g. "2026-12-20". Leave "" until confirmed. */
    date: "",
    /** ← "HH:MM" 24-hour Indian Standard Time, e.g. "11:30". Leave "" until confirmed. */
    time: "",
    /** ← Optional end time "HH:MM" (only used for calendar invites) */
    endTime: "",
    /** ← Venue / auditorium name. Leave "" until confirmed. */
    venueName: "",
    venueArea: "MANNARKKAD",
    venueRegion: "Kerala, India",
    utcOffset: "+05:30",
    timeZone: "Asia/Kolkata",
    timeZoneLabel: "IST",
    tbaText: "To be announced",
  },

  /* ----------------------------------------------------------------- Contact */
  contact: {
    phoneDisplay: "+91 8129540227",
    phoneHref: "tel:+918129540227",
    /** Country code + number, digits only (used for wa.me links) */
    whatsappNumber: "918129540227",
    whatsappMessage: "Assalamu Alaikum! I have received the wedding invitation of RINSHAD TP & FAHIDA.",
  },

  /* --------------------------------------------------------------------- Map */
  map: {
    /** Exact location link — used by VIEW MAP, GET DIRECTIONS and the QR code */
    url: "https://maps.app.goo.gl/Wk8eL83Amq3cenrJA",
    /** Interactive preview of the very same pin (resolved from the link above) */
    embedUrl:
      "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s10.9910474,76.4548481!6i16!3m1!1sen!5m1!1sen",
  },

  /* ----------------------------------------------------------- Site & share */
  site: {
    /** Final website address once deployed (used when sharing). "" = current page URL */
    url: "",
    title: "RINSHAD TP & FAHIDA — Wedding Invitation",
    shareText:
      "Assalamu Alaikum! 💚 With the blessings of Almighty Allah, you are warmly invited to the wedding of RINSHAD TP & FAHIDA in Mannarkkad, Kerala.",
  },

  /* ------------------------------------------------------------------- Music */
  music: {
    /** Background wedding song — any YouTube link format works (youtu.be/…, watch?v=…) */
    youtubeUrl: "https://youtu.be/83LTuNkTFi8?si=dgYNn7-uncTv0ziM",
    /** For reference: "Shukran Laka Rabbi (Muffled)" — Nasheed Harmony */
    title: "Shukran Laka Rabbi",
    /** Playback volume, 0–100 (gently raised from 70) */
    volume: 80,
  },


  /* ------------------------------------------- Hosted by the Groom's Family */
  hosts: {
    pill: "WARM INVITATION",
    title: "Hosted by the Groom’s Family",
    intro:
      "With prayers in our hearts and gratitude to Almighty Allah, this blessed Nikkah ceremony is hosted with boundless love and warm hospitality by:",
    members: [
      { label: "FATHER OF THE GROOM", name: "MR. ABDUL SALAM", icon: "home" },
      { label: "MOTHER OF THE GROOM", name: "MRS. RAMLA", icon: "heart" },
      { label: "SISTER OF THE GROOM", name: "MS. RINSHANA", icon: "flower" },
      { label: "BROTHER OF THE GROOM", name: "MR. RISHAL", icon: "users" },
    ] as Host[],
    closing:
      "Your esteemed presence and sincere prayers (Dua) are the most cherished blessings as our beloved Rinshad and Fahida unite in holy matrimony.",
  },

  /* --------------------------------------------------------------- Blessings */
  blessings: {
    /**
     * OPTIONAL (recommended): your own Google Sheet backend — permanent, private storage with
     * server-side spam checks. Paste your Google Apps Script "Web app" URL (…/exec) here.
     * Setup guide: README → "Wedding Blessings". While empty, the starter store below is used.
     */
    appsScriptUrl: "",
    /** Built-in starter store — works immediately with zero setup */
    starterStoreUrl: "https://textdb.dev/api/data/4a5df81f-4650-4cb8-9b9a-2590c624fbf1",
    /**
     * Public key that encrypts contact numbers in the visitor's browser before they are saved.
     * Only the matching private key (blessings-private-key.pem — never upload it) can read them.
     */
    contactPublicKey:
      "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAmLB5i5qODSXelEnuZDZQQAtDtZ6j7cub8X//L9Jcd2OjvkJIS7x3rK+W3gQZWN5dSv2+0pBhBBvjEXvoEc4gs9Dsly+0tDXXjJ6O15VI7oeSKIUv3rKjQMQIu/AXUIB4PY63cjQG3CFlzsWSzxK8R3HJEe9am7KkTsNzIC4354J6DhT5F72QRGFOw/LATQqUJFFS13CqgCfHwItbDbIFskWJydEzRKcos+tdswKkp51bv5+siFDGCj333wz/WzuTjawDccbnXEcwGGP7jYVa5KRarbul9a0ZMGPGIHCxocfhB75zTQyewQ4MAlNIpgWBOm9N4KCFW7ZLqCYqUcQjVQIDAQAB",
    /** Relation suggestions in the form ("Other" lets guests type their own) */
    relations: [
      "Friend",
      "Best Friend",
      "Cousin",
      "Uncle",
      "Aunt",
      "Brother",
      "Sister",
      "Relative",
      "Colleague",
      "Family Friend",
      "Neighbour",
      "Other",
    ],
    /** Hide a blessing from the website by adding its ID here (the export script lists IDs) */
    hiddenIds: [] as string[],
  },

  /* ------------------------------------------------------------------ Images */
  images: {
    hero: 34079355, // floral wedding stage with chandeliers
    groomCard: 13524236, // golden rings
    brideCard: 4717552, // white & blush roses
    venue: 34808251, // floral arch & ceremony aisle
  },

  gallery: [
    {
      id: 39725718,
      width: 5000,
      height: 3335,
      title: "The Wedding Stage",
      caption: "A graceful stage dressed in white blooms",
      alt: "Elegant wedding stage decorated with white flowers and plush seating",
    },
    {
      id: 33800352,
      width: 4000,
      height: 5328,
      title: "The Nikah Setting",
      caption: "Two seats, one sacred bond",
      alt: "Two elegant chairs and a small table framed by flowers for a Nikah ceremony",
    },
    {
      id: 40347701,
      width: 4672,
      height: 7008,
      title: "Mehndi Moments",
      caption: "Intricate henna, woven with joy",
      alt: "Bridal hands adorned with intricate mehndi designs",
    },
    {
      id: 30232952,
      width: 6240,
      height: 4160,
      title: "Rings of Promise",
      caption: "Two rings, one beautiful promise",
      alt: "Gold wedding rings resting on an elegant floral invitation card",
    },
    {
      id: 34808248,
      width: 3249,
      height: 4549,
      title: "Floral Elegance",
      caption: "An aisle of soft white blossoms",
      alt: "Wedding aisle lined with white floral arrangements",
    },
    {
      id: 11484355,
      width: 4000,
      height: 5328,
      title: "Lantern Glow",
      caption: "Warm light for a blessed celebration",
      alt: "Decorative golden lantern with pink flowers",
    },
    {
      id: 37415974,
      width: 5520,
      height: 3680,
      title: "Garden of Greens",
      caption: "Emerald foliage and timeless white",
      alt: "Wedding venue with white chairs and lush green floral decor",
    },
    {
      id: 26673739,
      width: 6000,
      height: 4000,
      title: "Golden Details",
      caption: "Little treasures, lovingly arranged",
      alt: "Golden glass boxes holding delicate white roses",
    },
    {
      id: 36800669,
      width: 4284,
      height: 5712,
      title: "Timeless Traditions",
      caption: "White roses and a golden welcome",
      alt: "White roses arranged beside an ornate golden tea set",
    },
    {
      id: 32037916,
      width: 6336,
      height: 9504,
      title: "Blessed Beginnings",
      caption: "Henna, a ring and a heartfelt dua",
      alt: "Henna-adorned hand with a ring beside an open holy book",
    },
  ] as GalleryImage[],
};
