# 💍 Rinshad TP & Fahida | Digital Wedding Invitation

A beautiful, premium Muslim wedding invitation website designed to celebrate the special union of **Rinshad TP & Fahida**.

Built with an elegant combination of **Emerald Green, Champagne Gold, and Ivory**, featuring Islamic-inspired arches, geometric patterns, golden floral decorations, and smooth animations.

A fully responsive digital invitation experience, designed to be shared effortlessly with family and friends.

---

## ✨ Features

### 🕌 Elegant Invitation Experience
- Animated emerald-green opening doors.
- Personalized guest greetings using `?to=Name`.
- Arabic Bismillah with transliteration.
- Premium typography and metallic gold couple names.
- Islamic-inspired arches and geometric decorations.
- Golden floral animations and swinging lanterns.

### 💑 Wedding Sections
- Beautiful wedding invitation message.
- Surah Ar-Rum 30:21 with Arabic text and translation.
- Groom and bride profile cards.
- Hosted by the Groom's Family section.
- Family introduction cards.
- Elegant thank-you section and closing dua.

### ❤️ Wedding Blessings
- Interactive **Add Your Blessings** form.
- Name, Relation, Contact Number, and Blessings fields.
- Relation dropdown with custom Other option.
- Real-time blessing submissions.
- Newest blessings displayed first.
- Persistent storage and duplicate protection.
- Contact number privacy protection.

### ⏳ Wedding Countdown
- Days, Hours, Minutes, and Seconds.
- Automatic countdown when the wedding date is configured.
- Google Calendar, Apple Calendar, and Outlook integration.
- Displays "To be announced" until the date is confirmed.

### 📍 Wedding Location
- Interactive Google Maps integration.
- View Map and Get Directions buttons.
- Scannable location QR code.
- Downloadable high-resolution QR code.

### 📸 Photo Gallery
- Elegant masonry-style photo gallery.
- Arch-framed image layouts.
- Full-screen lightbox.
- Swipe navigation.
- Keyboard controls and Escape-to-close support.

### 🎵 Background Music
- Background nasheed: *Shukran Laka Rabbi*.
- YouTube-powered audio playback.
- Looping playback.
- Music ON/OFF controls.
- Automatic playback attempt after visitor interaction.
- Music state maintained while navigating sections.

### 📲 Sharing & Contact
- WhatsApp sharing.
- Facebook sharing.
- Telegram sharing.
- Email sharing.
- Native device sharing.
- Copy invitation link.
- WhatsApp chat and direct calling.

### 🌸 Additional Features
- Falling floral petals.
- Smooth scrolling.
- Scroll-reveal animations.
- Responsive mobile navigation.
- Custom favicon.
- SEO and Open Graph metadata.
- Mobile-first responsive design.
- Reduced-motion accessibility support.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React 19 | Frontend framework |
| TypeScript | Type safety |
| Vite | Development and build tool |
| Tailwind CSS v4 | Styling |
| qrcode | QR code generation |
| YouTube IFrame API | Background music |
| Google Apps Script | Optional blessings backend |
| Google Sheets | Blessings data storage |

---

## 🚀 Getting Started

### Prerequisites
- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/rishaltp2006/Rinshad-weds-fahida-.git
```

### 2. Open the Project

```bash
cd Rinshad-weds-fahida-
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

### 5. Build for Production

```bash
npm run build
```

The production-ready output will be generated inside:

```text
dist/
```

---

## ✏️ Customize Wedding Details

All major wedding information is maintained in one configuration file:

```text
src/config/wedding.ts
```

You can customize:

- Groom and bride names.
- Wedding date and time.
- Wedding venue.
- Contact information.
- WhatsApp message.
- Google Maps URL.
- Background music.
- Family member details.
- Couple photographs.
- Gallery images.
- Blessings configuration.
- Website URL.

**Note:** The actual wedding date, time, and venue are intentionally left unconfirmed until the details are finalized.

---

## 💌 Wedding Blessings System

Guests can submit their wishes through the interactive blessings form.

### Form Fields
- Name
- Relation
- Contact Number
- Blessings Message

### Storage Options

**Option 1: Starter Storage**
- Hosted JSON storage.
- No initial setup required.
- Browser-side spam and duplicate protection.
- Encrypted contact number handling.

**Option 2: Google Sheets Integration**
- Private Google Spreadsheet.
- Google Apps Script backend.
- Server-side spam protection.
- Contact information stored privately.
- Blessings automatically displayed on the website.

### Google Sheets Setup

1. Create a spreadsheet at https://sheets.new.
2. Open Extensions → Apps Script.
3. Copy the code from:

```text
backend/google-apps-script/Code.gs
```

4. Save the Apps Script project.
5. Deploy it as a Web App.
6. Select Execute as: Me.
7. Select access: Anyone.
8. Copy the Web App URL ending in `/exec`.
9. Add it to `blessings.appsScriptUrl` in `src/config/wedding.ts`.
10. Rebuild and redeploy the website.

---

## 🔐 Privacy & Security

- Contact numbers are never publicly displayed.
- Private contact information is encrypted or stored in the private Google Sheet.
- Duplicate submissions are restricted.
- Spam protection is included.
- Input validation prevents unwanted HTML and links.
- Private encryption keys must never be uploaded to GitHub.

**Important:** Keep `blessings-private-key.pem` secure. Never share or upload your private key.

---

## 📍 Google Maps & QR Code

The wedding location uses the configured Google Maps link for:

- View Map.
- Get Directions.
- QR code generation.
- QR code download.

QR codes are generated using the `qrcode` library with error-correction level M.

---

## 🌐 Deployment

The website can be deployed using:

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

### Recommended: Vercel

1. Visit https://vercel.com.
2. Sign in using GitHub.
3. Import the `Rinshad-weds-fahida-` repository.
4. Select Vite as the framework.
5. Set Build Command:

```bash
npm run build
```

6. Set Output Directory:

```text
dist
```

7. Click Deploy.

After deployment, update `site.url` inside `src/config/wedding.ts` with the final website URL and rebuild.

---

## 📁 Project Structure

```text
Rinshad-weds-fahida/
│
├── backend/
│   └── google-apps-script/
│       └── Code.gs
│
├── scripts/
│   └── blessings-export.mjs
│
├── src/
│   ├── components/
│   ├── config/
│   │   └── wedding.ts
│   ├── hooks/
│   ├── sections/
│   ├── utils/
│   ├── App.tsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 💌 Personalized Invitation Links

Create personalized invitation links by adding a guest name to the URL.

Example:

```text
https://your-site.com/?to=Uncle%20Basheer
```

The opening screen will display a personalized greeting for the guest.

---

## 🎨 Design Theme

| Element | Design |
|---|---|
| Primary Color | Emerald Green |
| Accent Color | Champagne Gold |
| Background | Ivory |
| Design Style | Premium Islamic Wedding |
| Typography | Cinzel, Cormorant Garamond, Great Vibes, Amiri |
| Layout | Fully Responsive |
| Animation | Smooth & Elegant |

---

## 🙏 Credits

- **Photography:** Pexels
- **Fonts:** Google Fonts
- **Qur'an Reference:** Surah Ar-Rum 30:21
- **Background Nasheed:** Shukran Laka Rabbi – Nasheed Harmony
- **Maps:** Google Maps

---

## ❤️ Made with Love

**RINSHAD TP & FAHIDA**

A beautiful beginning, a lifetime of love, and countless blessings.

*May Allah bless their union with love, happiness, peace, and endless barakah. Ameen.* 🤲

---

© 2026 Rinshad TP & Fahida. All rights reserved.
