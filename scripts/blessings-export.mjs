#!/usr/bin/env node
/**
 * Export all wedding blessings — INCLUDING the private contact numbers — from the
 * built-in starter store.
 *
 *   node scripts/blessings-export.mjs
 *
 * Needs  blessings-private-key.pem  in the project root (keep it safe, never upload it).
 * Saves  blessings-export.csv  (opens in Excel / Google Sheets) and  blessings-backup.json.
 *
 * Using the Google Sheet backend instead? Everything is already in your sheet.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { constants, privateDecrypt } from "node:crypto";

const root = new URL("../", import.meta.url);
const config = readFileSync(new URL("src/config/wedding.ts", root), "utf8");
const storeUrl = process.argv[2] || (config.match(/starterStoreUrl:\s*"([^"]+)"/) || [])[1];
const keyFile = new URL("blessings-private-key.pem", root);

if (!storeUrl) {
  console.error("Could not find starterStoreUrl in src/config/wedding.ts");
  process.exit(1);
}
const privateKey = existsSync(keyFile) ? readFileSync(keyFile, "utf8") : null;
if (!privateKey) console.warn("⚠  blessings-private-key.pem not found — contact numbers will stay encrypted.\n");

const response = await fetch(storeUrl, { cache: "no-store" });
if (!response.ok) {
  console.error(`Could not read the blessings store (HTTP ${response.status}).`);
  process.exit(1);
}
const text = (await response.text()).trim();
const doc = text ? JSON.parse(text) : { v: 1, blessings: [] };
const list = (Array.isArray(doc.blessings) ? doc.blessings : []).slice().sort((a, b) => b.createdAt - a.createdAt);

function decryptContact(cipher) {
  if (!cipher) return "";
  if (!privateKey) return "(encrypted)";
  try {
    const plain = privateDecrypt(
      { key: privateKey, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: "sha256" },
      Buffer.from(cipher, "base64")
    ).toString("utf8");
    return /^\+\d{6,15}$/.test(plain) ? plain : "(invalid)";
  } catch {
    return "(could not decrypt)";
  }
}

const rows = list.map((b) => ({
  date: new Date(b.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
  id: String(b.id ?? ""),
  name: String(b.name ?? ""),
  relation: String(b.relation ?? ""),
  contact: decryptContact(b.contact),
  message: String(b.message ?? ""),
}));

console.table(
  rows.map((r) => ({ ...r, message: r.message.length > 48 ? `${r.message.slice(0, 45)}…` : r.message }))
);

// CSV: guard against spreadsheet formula injection; phone numbers kept as text.
const cell = (value) => {
  const s = String(value).replace(/"/g, '""');
  return /^[=+\-@]/.test(s) ? `"'${s}"` : `"${s}"`;
};
const phone = (value) => (/^\+\d+$/.test(value) ? `="${value}"` : cell(value));
const csv = [
  "Date,ID,Name,Relation,Contact,Blessing",
  ...rows.map((r) => [cell(r.date), cell(r.id), cell(r.name), cell(r.relation), phone(r.contact), cell(r.message)].join(",")),
].join("\r\n");

writeFileSync("blessings-export.csv", `\ufeff${csv}`);
writeFileSync("blessings-backup.json", JSON.stringify(doc, null, 2));
console.log(`\n${rows.length} blessing(s) · saved blessings-export.csv and blessings-backup.json`);
