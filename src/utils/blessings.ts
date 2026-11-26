import { WEDDING } from "@/config/wedding";

/* =============================================================================
 *  Wedding Blessings — validation, spam protection & persistent storage
 *
 *  Storage backend (chosen automatically):
 *   • Google Sheet  — when WEDDING.blessings.appsScriptUrl is set (recommended).
 *                     Server-side validation, private contacts, permanent.
 *   • Starter store — built-in hosted store that works with zero setup.
 *                     Contact numbers are encrypted in the visitor's browser with
 *                     the couple's public key, so they are never readable publicly.
 *
 *  Contact numbers are NEVER returned to, or displayed on, the website.
 * ========================================================================== */

export type Blessing = { id: string; name: string; relation: string; message: string; createdAt: number };

export type BlessingInput = {
  name: string;
  relation: string;
  /** Country dialling code, digits only (e.g. "91") */
  dial: string;
  phone: string;
  message: string;
  /** Honeypot field — always empty for real visitors */
  company: string;
  /** When the form was opened (ms since epoch) */
  openedAt: number;
};

export type FieldErrors = Partial<Record<"name" | "relation" | "phone" | "message", string>>;
type ErrorCode = "invalid" | "duplicate" | "rate_limited" | "too_fast" | "network" | "busy" | "server";

export class BlessingError extends Error {
  readonly code: ErrorCode;
  readonly fields?: FieldErrors;
  constructor(code: ErrorCode, message: string, fields?: FieldErrors) {
    super(message);
    this.code = code;
    this.fields = fields;
  }
}

export const LIMITS = {
  name: { min: 2, max: 50 },
  relation: { min: 2, max: 30 },
  message: { min: 5, max: 500 },
} as const;

const COOLDOWN_MS = 45_000; // one blessing per 45 s per browser
const DAILY_MAX = 5; // five blessings per browser per day
const MIN_FILL_MS = 3_000; // humans need a few seconds to fill the form
const REQUEST_TIMEOUT_MS = 15_000;

const MSG = {
  network: "We couldn't reach the blessings server. Please check your internet connection and try again.",
  load: "We couldn't load the blessings right now.",
  send: "We couldn't send your blessing right now. Please try again in a moment.",
  busy: "So many blessings at once! Please try again in a moment.",
  duplicate: "This blessing has already been shared. Thank you! ❤️",
  cooldown: "You've just sent a blessing — please wait a minute before sending another.",
  daily: "You've already sent several blessings today. Thank you so much for your love! ❤️",
  tooFast: "Please take a moment to write your blessing before sending.",
  invalid: "Please check the highlighted fields.",
};

/* ------------------------------------------------------------------ Countries */
export type Country = { iso: string; name: string; dial: string; flag: string; min: number; max: number };

/** National-number length (without the trunk "0") per country */
export const COUNTRIES: Country[] = [
  { iso: "IN", name: "India", dial: "91", flag: "🇮🇳", min: 10, max: 10 },
  { iso: "AE", name: "United Arab Emirates", dial: "971", flag: "🇦🇪", min: 8, max: 9 },
  { iso: "SA", name: "Saudi Arabia", dial: "966", flag: "🇸🇦", min: 8, max: 9 },
  { iso: "QA", name: "Qatar", dial: "974", flag: "🇶🇦", min: 7, max: 8 },
  { iso: "OM", name: "Oman", dial: "968", flag: "🇴🇲", min: 8, max: 8 },
  { iso: "KW", name: "Kuwait", dial: "965", flag: "🇰🇼", min: 7, max: 8 },
  { iso: "BH", name: "Bahrain", dial: "973", flag: "🇧🇭", min: 8, max: 8 },
  { iso: "GB", name: "United Kingdom", dial: "44", flag: "🇬🇧", min: 9, max: 10 },
  { iso: "US", name: "USA / Canada", dial: "1", flag: "🇺🇸", min: 10, max: 10 },
  { iso: "AU", name: "Australia", dial: "61", flag: "🇦🇺", min: 9, max: 9 },
  { iso: "NZ", name: "New Zealand", dial: "64", flag: "🇳🇿", min: 8, max: 10 },
  { iso: "SG", name: "Singapore", dial: "65", flag: "🇸🇬", min: 8, max: 8 },
  { iso: "MY", name: "Malaysia", dial: "60", flag: "🇲🇾", min: 9, max: 10 },
  { iso: "MV", name: "Maldives", dial: "960", flag: "🇲🇻", min: 7, max: 7 },
  { iso: "LK", name: "Sri Lanka", dial: "94", flag: "🇱🇰", min: 9, max: 9 },
  { iso: "PK", name: "Pakistan", dial: "92", flag: "🇵🇰", min: 10, max: 10 },
  { iso: "BD", name: "Bangladesh", dial: "880", flag: "🇧🇩", min: 10, max: 10 },
  { iso: "NP", name: "Nepal", dial: "977", flag: "🇳🇵", min: 8, max: 10 },
  { iso: "DE", name: "Germany", dial: "49", flag: "🇩🇪", min: 7, max: 13 },
  { iso: "FR", name: "France", dial: "33", flag: "🇫🇷", min: 9, max: 9 },
  { iso: "IE", name: "Ireland", dial: "353", flag: "🇮🇪", min: 7, max: 9 },
  { iso: "IT", name: "Italy", dial: "39", flag: "🇮🇹", min: 6, max: 11 },
  { iso: "TR", name: "Türkiye", dial: "90", flag: "🇹🇷", min: 10, max: 10 },
  { iso: "EG", name: "Egypt", dial: "20", flag: "🇪🇬", min: 9, max: 10 },
  { iso: "ZA", name: "South Africa", dial: "27", flag: "🇿🇦", min: 9, max: 9 },
];

/** Returns the number in international E.164 format (e.g. "+918129540227") or an error message. */
export function parsePhone(dial: string, raw: string): { e164: string } | { error: string } {
  const typed = raw.trim();
  if (!typed) return { error: "Please enter your contact number." };
  if (/[^\d\s()+\-.]/.test(typed)) return { error: "Please use digits only for your contact number." };

  let digits = typed.replace(/\D/g, "");

  // A full international number typed directly ("+971 50…" or "00971 50…") wins over the dropdown.
  if (typed.startsWith("+") || typed.startsWith("00")) {
    if (typed.startsWith("00")) digits = digits.slice(2);
    if (digits.length < 8 || digits.length > 15 || /^0/.test(digits)) {
      return { error: "Please enter a valid international number." };
    }
    return { e164: `+${digits}` };
  }

  const country = COUNTRIES.find((c) => c.dial === dial);
  digits = digits.replace(/^0+/, ""); // national trunk prefix
  if (country && digits.length > country.max && digits.startsWith(country.dial)) {
    digits = digits.slice(country.dial.length); // country code typed twice
  }
  const min = country?.min ?? 6;
  const max = country?.max ?? 14;
  if (digits.length < min || digits.length > max || /^(\d)\1+$/.test(digits)) {
    const count = min === max ? `${min}` : `${min}–${max}`;
    return { error: country ? `Please enter a valid ${country.name} number (${count} digits).` : "Please enter a valid number." };
  }
  return { e164: `+${dial}${digits}` };
}

/* ----------------------------------------------------------- Text validation */
// Removes control characters, zero-width spaces and bidi overrides (keeps ZWJ/ZWNJ for Malayalam & emoji).
const CONTROL_RE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u200b\u202a-\u202e\u2066-\u2069]/g;
const singleLine = (s: string) => s.normalize("NFC").replace(CONTROL_RE, "").replace(/\s+/g, " ").trim();
const multiLine = (s: string) =>
  s
    .normalize("NFC")
    .replace(CONTROL_RE, "")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t\f\v]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

/** Links, web addresses and HTML are the hallmark of spam — never accepted or displayed. */
const LINK_RE =
  /(https?:\/\/|www\.|<[^>]*>|\[url|\b[a-z0-9-]+\.(?:com|net|org|info|xyz|ru|top|biz|site|online|link|club|shop|app|io|ly)\b)/i;
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u;
const RELATION_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s.&'’()-]*$/u;
const REPEAT_RE = /(.)\1{11,}/u;

type CleanBlessing = { name: string; relation: string; message: string; contact: string };

export function validateBlessing(input: BlessingInput): { errors: FieldErrors; value?: CleanBlessing } {
  const errors: FieldErrors = {};
  const name = singleLine(input.name);
  const relation = singleLine(input.relation);
  const message = multiLine(input.message);

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < LIMITS.name.min || name.length > LIMITS.name.max)
    errors.name = `Your name should be ${LIMITS.name.min}–${LIMITS.name.max} characters.`;
  else if (!NAME_RE.test(name) || LINK_RE.test(name)) errors.name = "Please use letters only in your name.";

  if (!relation) errors.relation = "Please choose your relation to the couple.";
  else if (relation.length < LIMITS.relation.min || relation.length > LIMITS.relation.max || !RELATION_RE.test(relation))
    errors.relation = "Please enter a valid relation (letters only).";

  const phone = parsePhone(input.dial, input.phone);
  if ("error" in phone) errors.phone = phone.error;

  if (!message) errors.message = "Please write your blessing for the couple.";
  else if (message.length < LIMITS.message.min) errors.message = "Please write a little more for the couple. ❤️";
  else if (message.length > LIMITS.message.max)
    errors.message = `Please keep your blessing under ${LIMITS.message.max} characters.`;
  else if (LINK_RE.test(message)) errors.message = "Links and web addresses can't be included in blessings.";
  else if (REPEAT_RE.test(message)) errors.message = "Please write your blessing in your own words.";

  if ("error" in phone || Object.keys(errors).length > 0) return { errors };
  return { errors, value: { name, relation, message, contact: phone.e164 } };
}

/* ------------------------------------------------- Duplicate & rate limiting */
// Letters, marks (Malayalam vowel signs) and digits only — emoji variation selectors are ignored.
const normalizeForCompare = (s: string) =>
  s
    .toLowerCase()
    .replace(/[\ufe00-\ufe0f]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "");

async function fingerprint(name: string, message: string) {
  const text = `${normalizeForCompare(name)}|${normalizeForCompare(message)}`;
  try {
    const subtle = globalThis.crypto?.subtle;
    if (subtle) {
      const digest = await subtle.digest("SHA-256", new TextEncoder().encode(text));
      return [...new Uint8Array(digest)]
        .slice(0, 12)
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
  } catch {
    /* fall back below */
  }
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619);
    h2 = Math.imul(h2 ^ c, 2246822507);
  }
  return (h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0");
}

const SENT_KEY = "rf-blessings-sent-v1";
type SentRecord = { t: number; fp: string };

function readSent(): SentRecord[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(SENT_KEY) || "[]");
    const weekAgo = Date.now() - 7 * 86_400_000;
    return Array.isArray(raw)
      ? raw.filter((r): r is SentRecord => !!r && typeof r.t === "number" && typeof r.fp === "string" && r.t > weekAgo)
      : [];
  } catch {
    return [];
  }
}

function recordSent(fp: string) {
  try {
    localStorage.setItem(SENT_KEY, JSON.stringify([...readSent(), { t: Date.now(), fp }].slice(-30)));
  } catch {
    /* storage unavailable (private mode) */
  }
}

function checkLocalLimits(fp: string) {
  const sent = readSent();
  const now = Date.now();
  if (sent.some((r) => r.fp === fp)) throw new BlessingError("duplicate", MSG.duplicate);
  const last = sent.reduce((max, r) => Math.max(max, r.t), 0);
  if (now - last < COOLDOWN_MS) throw new BlessingError("rate_limited", MSG.cooldown);
  if (sent.filter((r) => now - r.t < 86_400_000).length >= DAILY_MAX) throw new BlessingError("rate_limited", MSG.daily);
}

export function newBlessingId() {
  try {
    return globalThis.crypto.randomUUID().replace(/-/g, "").slice(0, 20);
  } catch {
    return (Date.now().toString(36) + Math.random().toString(36).slice(2, 14)).slice(0, 20);
  }
}

/* ----------------------------------------------------- Contact encryption */
const toBase64 = (bytes: Uint8Array) => {
  let s = "";
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s);
};

/** RSA-OAEP (SHA-256) — only the couple's private key can decrypt the result. */
async function encryptContact(contact: string): Promise<string | null> {
  try {
    const subtle = globalThis.crypto?.subtle;
    if (!subtle) return null;
    const der = Uint8Array.from(atob(WEDDING.blessings.contactPublicKey), (c) => c.charCodeAt(0));
    const key = await subtle.importKey("spki", der, { name: "RSA-OAEP", hash: "SHA-256" }, false, ["encrypt"]);
    const encrypted = await subtle.encrypt({ name: "RSA-OAEP" }, key, new TextEncoder().encode(contact));
    return toBase64(new Uint8Array(encrypted));
  } catch {
    return null; // never fall back to storing the number in plain text
  }
}

/* ------------------------------------------------------ Public data shaping */
function toBlessing(raw: unknown): Blessing | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const id = typeof r.id === "string" ? r.id.slice(0, 64) : "";
  const name = typeof r.name === "string" ? singleLine(r.name).slice(0, LIMITS.name.max) : "";
  const relation = typeof r.relation === "string" ? singleLine(r.relation).slice(0, LIMITS.relation.max) : "";
  const message = typeof r.message === "string" ? multiLine(r.message).slice(0, LIMITS.message.max) : "";
  const createdAt =
    typeof r.createdAt === "number" ? r.createdAt : typeof r.createdAt === "string" ? Date.parse(r.createdAt) : NaN;
  if (!id || !name || !message || !Number.isFinite(createdAt)) return null;
  if (LINK_RE.test(name) || LINK_RE.test(relation) || LINK_RE.test(message)) return null;
  // Only public fields are kept — contact data never reaches the page.
  return { id, name, relation, message, createdAt };
}

function finalize(list: unknown[]): Blessing[] {
  const hidden = new Set(WEDDING.blessings.hiddenIds);
  const seen = new Set<string>();
  const out: Blessing[] = [];
  for (const raw of list) {
    const b = toBlessing(raw);
    if (!b || hidden.has(b.id) || seen.has(b.id)) continue;
    seen.add(b.id);
    out.push(b);
  }
  return out.sort((a, b) => b.createdAt - a.createdAt); // newest first
}

/* ------------------------------------------------------------- Networking */
const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));
const useSheet = () => WEDDING.blessings.appsScriptUrl.trim().length > 0;

async function request(url: string, init: RequestInit = {}): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, cache: "no-store", signal: controller.signal });
  } catch {
    throw new BlessingError("network", MSG.network);
  } finally {
    window.clearTimeout(timer);
  }
}

/* Starter store — one JSON document, updated with read → merge → write → verify. */
type StarterEntry = Blessing & { fp: string; contact: string | null };
const entryField = (e: unknown, key: string) =>
  e && typeof e === "object" ? (e as Record<string, unknown>)[key] : undefined;

async function starterRead(): Promise<unknown[]> {
  const res = await request(WEDDING.blessings.starterStoreUrl);
  if (!res.ok) throw new BlessingError("server", MSG.load);
  const text = (await res.text()).trim();
  if (!text) return [];
  try {
    const doc: unknown = JSON.parse(text);
    if (Array.isArray(doc)) return doc;
    const list = entryField(doc, "blessings");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

/** The store only accepts plain ASCII bodies sent as `text/plain`, so non-ASCII characters are \u-escaped. */
const asciiJson = (value: unknown) =>
  JSON.stringify(value).replace(/[\u007f-\uffff]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`);

async function starterWrite(entries: unknown[]) {
  const res = await request(WEDDING.blessings.starterStoreUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: asciiJson({ v: 1, blessings: entries }),
  });
  if (!res.ok) throw new BlessingError("server", MSG.send);
}

async function starterSubmit(entry: StarterEntry) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const current = await starterRead();
    if (current.some((e) => entryField(e, "id") === entry.id)) return; // already saved (safe retry)
    if (current.some((e) => entryField(e, "fp") === entry.fp)) throw new BlessingError("duplicate", MSG.duplicate);

    await starterWrite([...current, entry]);
    await sleep(500 + Math.random() * 500);
    const check = await starterRead();
    if (check.some((e) => entryField(e, "id") === entry.id)) {
      // Safety net: re-add once more if a simultaneous submission overwrote this one moments later.
      window.setTimeout(async () => {
        try {
          const later = await starterRead();
          if (!later.some((e) => entryField(e, "id") === entry.id || entryField(e, "fp") === entry.fp)) {
            await starterWrite([...later, entry]);
          }
        } catch {
          /* best effort */
        }
      }, 4000);
      return;
    }
    await sleep(300 + Math.random() * 700); // lost a race with another guest — try again
  }
  throw new BlessingError("busy", MSG.busy);
}

/* Google Sheet (Apps Script) — see backend/google-apps-script/Code.gs */
async function sheetList(): Promise<unknown[]> {
  const url = new URL(WEDDING.blessings.appsScriptUrl);
  url.searchParams.set("action", "list");
  url.searchParams.set("t", String(Date.now()));
  const res = await request(url.toString());
  const data: unknown = await res.json().catch(() => null);
  const list = entryField(data, "blessings");
  if (!res.ok || entryField(data, "ok") !== true || !Array.isArray(list)) throw new BlessingError("server", MSG.load);
  return list;
}

async function sheetSubmit(payload: Record<string, unknown>): Promise<unknown> {
  // Sent as text/plain (a "simple" request) — Apps Script web apps don't answer CORS preflights.
  const res = await request(WEDDING.blessings.appsScriptUrl, { method: "POST", body: JSON.stringify(payload) });
  const data: unknown = await res.json().catch(() => null);
  if (!data) throw new BlessingError("server", MSG.send);
  if (entryField(data, "ok") !== true) {
    const code = entryField(data, "error");
    const message = entryField(data, "message");
    const known: ErrorCode[] = ["invalid", "duplicate", "rate_limited", "busy"];
    throw new BlessingError(
      known.includes(code as ErrorCode) ? (code as ErrorCode) : "server",
      typeof message === "string" && message ? message : MSG.send
    );
  }
  return entryField(data, "blessing");
}

/* ---------------------------------------------------------------- Public API */
export async function fetchBlessings(): Promise<Blessing[]> {
  return finalize(useSheet() ? await sheetList() : await starterRead());
}

/**
 * Validates, protects and saves a blessing. Resolves with the public blessing
 * (or null when a spam bot was silently discarded).
 */
export async function submitBlessing(input: BlessingInput, existing: Blessing[], id: string): Promise<Blessing | null> {
  if (input.company.trim()) return null; // honeypot filled → bot
  if (Date.now() - input.openedAt < MIN_FILL_MS) throw new BlessingError("too_fast", MSG.tooFast);

  const { errors, value } = validateBlessing(input);
  if (!value) throw new BlessingError("invalid", MSG.invalid, errors);

  const nameKey = normalizeForCompare(value.name);
  const messageKey = normalizeForCompare(value.message);
  if (existing.some((b) => normalizeForCompare(b.name) === nameKey && normalizeForCompare(b.message) === messageKey)) {
    throw new BlessingError("duplicate", MSG.duplicate);
  }

  const fp = await fingerprint(value.name, value.message);
  checkLocalLimits(fp);

  const createdAt = Date.now();
  const publicBlessing: Blessing = { id, name: value.name, relation: value.relation, message: value.message, createdAt };

  let saved = publicBlessing;
  if (useSheet()) {
    const raw = await sheetSubmit({ ...publicBlessing, contact: value.contact, fp, company: "" });
    saved = toBlessing(raw) ?? publicBlessing;
  } else {
    const contact = await encryptContact(value.contact);
    await starterSubmit({ ...publicBlessing, fp, contact });
  }

  recordSent(fp);
  return saved;
}
