# 💍 RINSHAD TP & FAHIDA — Muslim Wedding Invitation Website

A premium, fully responsive digital wedding invitation in **Emerald Green · Champagne Gold · Ivory** with Islamic arches, geometric patterns, golden florals and smooth animations. It's built to be shared with family and friends on WhatsApp.

---

## ✨ Features

| Section | Highlights |
|---|---|
| **Opening animation** | Emerald arched doors swing open, revealing the invitation. Optional personal greeting via link (`?to=Name`) |
| **Hero** | *Bismillahir Rahmanir Raheem* (Arabic + transliteration), the couple's names in metallic gold, golden florals that draw themselves in, swinging lanterns, a scroll indicator |
| **Invitation** | Salaam greeting, Surah Ar-Rum 30:21 (Arabic + translation), invitation message, arch-framed names card |
| **Couple** | Arch-framed groom & bride cards with floral frames. Uses a monogram placeholder, with no fake portraits (add real photos in the config) |
| **Hosted by the Groom’s Family** | *WARM INVITATION* pill, script heading, intro text, four rose-tinted host cards (Father **MR. ABDUL SALAM** · Mother **MRS. RAMLA** · Sister **MS. RINSHANA** · Brother **MR. RISHAL**) and a closing dua line |
| **Thank You sign-off** | *With love & duas,* **RINSHAD TP & FAHIDA**, followed by *"Conducted with love by : Abdul Salam, Ramla, Rinshana, Rishal & Family"* |
| **Wedding Blessings** | **ADD YOUR BLESSINGS ❤️** opens an elegant form (Name · Relation · Contact with country code · Blessings). Blessings are saved permanently and shown newest-first under *"Blessings from Our Loved Ones"*. Contact numbers are kept private. Includes spam and duplicate protection |
| **Countdown** | Days / Hours / Minutes / Seconds. Shows *"To be announced"* until a date is set, then starts automatically and adds **Google Calendar / Apple / Outlook** buttons |
| **Wedding Details** | Groom, bride, date, time, venue, location, contact. Unconfirmed items show *"To be announced"* |
| **Location** | Interactive Google Map, **VIEW MAP** and **GET DIRECTIONS** buttons, location card, **real scannable QR code** with PNG download |
| **Gallery** | Balanced masonry grid with arch-topped photos and a full-screen lightbox (swipe, arrow keys, Esc) |
| **Contact** | WhatsApp chat, Call, Share (native share sheet / copy link), WhatsApp, Facebook, Telegram and Email sharing |
| **Background song** | *"Shukran Laka Rabbi"* from YouTube. It starts automatically when the site opens, loops, keeps playing across sections, and has one small **OFF** button |
| **Extras** | Falling petals, scroll-reveal animations, smooth scrolling, mobile menu, custom favicon, SEO + Open Graph tags, thank-you section, footer |

---

## 🚀 Run it

```bash
npm install        # install dependencies
npm run dev        # local preview with hot reload → http://localhost:5173
npm run build      # production build → dist/index.html
```

The build produces **one self-contained file**: `dist/index.html`, with all code and styles inlined. Upload that single file to any static host.

> To preview the background song, open the site through a web server (`npm run dev`, or the hosted site), not by double-clicking the HTML file. YouTube doesn't play inside pages opened from `file://`.

---

## ✏️ Edit the wedding details (one file)

Everything guests see is in **`src/config/wedding.ts`**. Change a value, then run `npm run build` again.

### Set the date, time & venue once confirmed

```ts
event: {
  title: "Wedding Ceremony",
  date: "2026-12-20",   // "YYYY-MM-DD"   ← leave "" until confirmed
  time: "11:30",        // "HH:MM" 24h IST ← leave "" until confirmed
  endTime: "15:00",     // optional (used for calendar invites)
  venueName: "ABC Auditorium", // ← leave "" until confirmed
  ...
}
```

* While these are empty, the site shows **"To be announced"** and the countdown waits.
* Once a date is entered, the countdown, formatted date and *Add to Calendar* buttons switch on automatically.
* Times are treated as **Indian Standard Time**, so the countdown is correct for guests anywhere in the world.

> **The real wedding date, time and venue name are deliberately NOT filled in.** Add them only once they are confirmed.

### Thank-you sign-off

The line under the couple's names in the closing *"With love & duas,"* sign-off:

```ts
conductedBy: {
  lead: "Conducted with love by :",
  names: "Abdul Salam, Ramla, Rinshana, Rishal & Family",   // comma-separated
},
```

### Other things you can change

| What | Where in `wedding.ts` |
|---|---|
| Parents' names (optional) | `groom.parents`, `bride.parents` (empty = hidden) |
| Real couple photos (optional) | `groom.photo`, `bride.photo` (image URL; empty = monogram frame) |
| Contact number / WhatsApp message | `contact` |
| Map link (buttons + QR code) | `map.url` (currently the exact link supplied) |
| Background song | `music.youtubeUrl` (any YouTube link) · `music.volume` (0–100) |
| Hosted by the Groom’s Family | `hosts`: pill, title, intro, `members` (label · name · icon: `home` / `heart` / `flower` / `users`), closing line |
| Gallery photos | `gallery`: change Pexels ids, or set `src` to your own image URL |
| Final website address | `site.url`: set after deploying so shared links are always correct |

### 💌 Personalised invitation links

Add `?to=` to the link and the opening screen greets the guest by name:

```
https://your-site.com/?to=Uncle%20Basheer%20%26%20Family
```

The personal part is removed automatically when the guest shares the invitation onward.

---

## 💌 Wedding Blessings

Guests press **ADD YOUR BLESSINGS ❤️** and fill in **Name**, **Relation** (from a dropdown list, or *Other* to type their own), **Contact** (country code + number) and **Blessings**. On **SEND BLESSINGS ❤️** the blessing is saved and the guest sees *"Thank you for your love and blessings! ❤️"*. The blessing then appears at the top of the **Blessings from Our Loved Ones** wall, where it stays after a refresh and is visible to every visitor.

### Where blessings are stored

The website is a single static page, so it has no server of its own. It works in two ways:

| | Starter store *(active now, zero setup)* | Your own Google Sheet *(recommended)* |
|---|---|---|
| Setup | None, already connected | ~5 minutes, see below |
| Storage | Hosted JSON store (textdb.dev) | Your private Google Sheet, free and permanent |
| Contact numbers | **Encrypted in the guest's browser** with your public key. Only your private key can read them | Stored only in your private sheet, never sent back to the website |
| Spam / duplicate checks | In the browser | In the browser **and** on Google's server |
| Hiding a blessing | Add its ID to `blessings.hiddenIds` and rebuild | Type `FALSE` in the *Show on website* column |

> ⚠️ The starter store is a small free service that anyone holding the link could edit. It is fine to start with, but **switch to your own Google Sheet before sharing widely**, and take regular backups with the export script below.

### Switch to your own Google Sheet (recommended)

1. Open **https://sheets.new** and name the spreadsheet, e.g. *Wedding Blessings*.
2. Go to **Extensions → Apps Script**, delete the sample code, paste all of **`backend/google-apps-script/Code.gs`**, then press **Save**.
3. Go to **Deploy → New deployment → Web app** and choose *Execute as:* **Me** and *Who has access:* **Anyone**. Press **Deploy** and allow the permissions.
4. Copy the **Web app URL** (it ends in `/exec`), paste it into `src/config/wedding.ts → blessings.appsScriptUrl`, run `npm run build` and upload the new `dist/index.html`.

The *Blessings* tab and its columns (Received, ID, Name, Relation, **Contact (private)**, Blessing, Fingerprint, Show on website) are created automatically with the first blessing.

### Read the contact numbers (starter store)

```bash
node scripts/blessings-export.mjs
```

This prints every blessing with its **decrypted contact number** and saves `blessings-export.csv` (opens in Excel or Google Sheets) plus `blessings-backup.json`. It needs **`blessings-private-key.pem`** in the project root.

> 🔐 **Keep `blessings-private-key.pem` safe and private.** Never upload it or share it. It is not part of the website build, and `.gitignore` excludes it. If it is lost, the encrypted contact numbers cannot be recovered.

### Protection built in

* **Privacy:** contact numbers are never displayed, never returned to the website, and are encrypted or kept in your private sheet.
* **Validation:** names use letters only (Malayalam and Arabic included); a relation is required; phone numbers are checked against each country's length; blessings must be 5–500 characters; links and HTML are rejected.
* **Spam:** a hidden trap field catches bots, too-fast submissions (under 3 seconds) are refused, and there is a 45-second cooldown plus a limit of 5 blessings per browser per day. The Google Sheet backend adds a per-number cooldown and flood limit.
* **Duplicates:** the same name and message can't be posted twice, double clicks and retries are ignored, and two guests posting at the same moment are both saved.

---

## 🎵 Background song

* **Source:** https://youtu.be/83LTuNkTFi8 (*Shukran Laka Rabbi*, Nasheed Harmony). It plays through **one hidden YouTube player**, so no video or YouTube controls are ever shown.
* **Autoplay:** the song tries to start the moment the site opens. Most browsers only allow sound after the visitor interacts, so it then starts on their first tap or click. In practice that's the **"Open Invitation"** button, so the song begins as the doors open.
* **Control:** a single small **OFF** pill (bottom-right) stops the music instantly. After that, a tiny speaker icon lets guests turn it back on, and the song resumes where it stopped.
* **If a browser still refuses to play sound** (some iPhones and in-app browsers restrict scripted YouTube playback), a minimal **"Tap for music"** pill appears instead.
* **Behaviour:** the song loops, never restarts while scrolling or navigating, and pauses politely while the visitor is in another tab or app.
* **Note:** YouTube decides ads and availability. If the video owner enables ads, YouTube may occasionally play a short ad first.

---

## 📍 Map & QR code

* **VIEW MAP**, **GET DIRECTIONS** and the **QR code** all use the exact link
  `https://maps.app.goo.gl/Wk8eL83Amq3cenrJA`.
* The QR code is generated in the browser with the [`qrcode`](https://www.npmjs.com/package/qrcode) library: 1024 px, pure black on white, error-correction level M. It was decode-tested to make sure it returns the exact URL.
* **Download QR Code** saves a print-ready 1200 × 1440 PNG with the caption *"SCAN TO VIEW LOCATION"*.
* The embedded map shows the same pin. Its coordinates were resolved from the short link, because Google doesn't allow short links inside an iframe.

---

## 🌐 Deploy & share on WhatsApp

1. Run `npm run build`.
2. Upload `dist/index.html` to **Netlify Drop**, **Vercel**, **GitHub Pages**, **Cloudflare Pages** or any web host.
3. Put the final address in `site.url` (in `wedding.ts`) and rebuild.
4. Optional: in `index.html`, add `<meta property="og:url" content="https://your-site.com/" />`. You can also replace the `og:image` URL with your own 1200 × 630 image for a custom WhatsApp preview.

---

## 🗂 Project structure

```
src/
├─ config/wedding.ts        ← ALL editable wedding info
├─ App.tsx                  ← page composition
├─ index.css                ← theme colours, fonts, animations, patterns
├─ sections/                ← Hero, Invitation, Couple, GroomFamily, Countdown, EventDetails,
│                             Location, Gallery, Blessings, Contact, ThankYou, Footer
├─ components/              ← IntroOverlay, Navbar, BackgroundMusic, BlessingModal, Petals,
│                             Lightbox, LocationQR, Reveal, SectionHeading, ornaments (arches,
│                             florals, lanterns, dividers, monogram), icons
├─ hooks/                   ← countdown, in-view, scroll-spy, scroll-lock, sizing
└─ utils/                   ← blessings (validation, spam protection, storage), date formatting
                              & calendar, sharing, YouTube player helper
backend/google-apps-script/Code.gs   ← optional Google Sheet backend for blessings
scripts/blessings-export.mjs         ← export blessings + private contacts (CSV / JSON)
blessings-private-key.pem            ← PRIVATE key for contact numbers (never upload)
```

**Tech:** React 19 · TypeScript · Vite · Tailwind CSS v4 · `qrcode` · YouTube IFrame API. Fully responsive and mobile-first, and it respects *reduced-motion* preferences.

**Credits:** Photos from [Pexels](https://www.pexels.com) (free to use) · Fonts from Google Fonts (Cinzel, Cormorant Garamond, Great Vibes, Amiri) · Qur'an text: Surah Ar-Rum 30:21 · Song: *Shukran Laka Rabbi* via YouTube.

---

*Made with Love ❤️. Thank you for being part of our special day.*
#   R i n s h a d - w e d s - f a h i d a -  
 #   R i n s h a d - w e d s - f a h i d a -  
 