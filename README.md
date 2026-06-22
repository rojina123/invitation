# Ishwara & Ganesh Prasadh — Wedding Invitation

A responsive, animated Nepali-style wedding invitation website built with Next.js. Features a video intro, countdown timer, venue info with QR code, Formspree suggestions form, parallax gallery, and falling petal animations.

---

## Quick Start

```bash
# Install dependencies
npm install

# Build the static site
npm run build

# Serve locally (preview)
npm start
```

Open **http://localhost:3000** in your browser.

---

## What Goes Where

### `public/assets/` — Place your files here

| File | Purpose | Required |
|---|---|---|
| `envelop.mp4` | Envelope-opening video (played on landing) | ✅ Already there |
| `envelop.avif` | Fallback poster image for video | ✅ Already there |
| `ganesh.png` | Small Ganesh icon (shown on hero + final section) | ❌ Add yours |
| `bride-groom.jpg` | Couple photo (round crop, shown after video) | ❌ Add yours |
| `qr-code.png` | Venue QR code (shown in Venue section) | ❌ Add yours |
| `venue.jpg` | Venue photo (shown in Venue card) | ❌ Add yours |
| `gallery-1.jpg` | Gallery photo 1 | ❌ Add yours |
| `gallery-2.jpg` | Gallery photo 2 | ❌ Add yours |
| `gallery-3.jpg` | Gallery photo 3 | ❌ Add yours |
| `gallery-4.jpg` | Gallery photo 4 | ❌ Add yours |
| `music.mp3` | Background music (loops, plays on video start) | ❌ Add yours |

### Tips for images
- **Bride & groom photo**: Use a square crop — it'll be displayed as a circle. At least 800×800px.
- **Venue photo**: Landscape orientation works best. At least 1200×600px.
- **Gallery photos**: Any aspect ratio works (they use `object-contain` to show the full image). At least 800px on the longest side.
- **Ganesh image**: Square PNG with transparency works best. 200×200px is enough.

---

## Customization

### Bride & Groom Names
Edit `src/components/HeroSection.js` and `src/components/FinalSection.js` — search for `Ishwara` and `Ganesh Prasadh`.

### Family Names  
Edit `src/components/HeroSection.js` — search for `Daughter of [___]` and `Son of [___]`.

### Wedding Date
Edit `src/components/DateSection.js` — search for the date string and the `WEDDING_DATE` constant near the top.

### Venue Details
Edit `src/components/VenueSection.js` — update the venue name, description, address, and Google Maps coordinates.

### Formspree
Edit `src/components/SuggestionForm.js` — replace `your-formspree-id-here` with your actual Formspree form ID from [formspree.io](https://formspree.io).

### Background Music
Replace `public/assets/music.mp3` with your own file. The audio loops and starts when the user presses play on the video.

---

## Fonts Used

| Font | Where |
|---|---|
| **Patrick Hand** | All body text, headings, labels (hand-drawn look) |
| **Great Vibes** | Couple names, invitation calligraphy text |
| **Amita** | Sanskrit lines |

To change fonts, edit `src/app/layout.js`.

---

## Deploying

### GitHub Pages

1. Create a repo on GitHub
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. Build the site:
   ```bash
   npm run build
   ```
4. The static files are in the `out/` folder. Push `out/` to the `gh-pages` branch:
   ```bash
   git add out/ && git commit -m "Build"
   git subtree push --prefix out origin gh-pages
   ```
5. Go to your repo Settings → Pages → select `gh-pages` branch, `/ (root)` folder → Save.

### Vercel

**Option A — One-click deploy (easiest):**
1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repo
4. Vercel auto-detects Next.js — just click Deploy
5. ⚠️ Vercel normally runs as a server. For static export, add a `vercel.json`:
   ```json
   {
     "buildCommand": "npm run build",
     "outputDirectory": "out",
     "devCommand": "npm run dev",
     "framework": "nextjs"
   }
   ```

**Option B — Manual static deploy:**
1. Build: `npm run build`
2. Install Vercel CLI: `npm i -g vercel`
3. Deploy: `vercel --prod out/`

### Cloudflare Pages

1. Push your code to GitHub
2. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → Pages → Create a project
3. Connect your GitHub repo
4. Build settings:
   - **Framework preset**: Next.js
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
5. Click **Save and Deploy**
6. Cloudflare will auto-redeploy on every push to the main branch

### Netlify

1. Push your code to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → Add new site → Import from Git
3. Connect your repo
4. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `out`
5. Click **Deploy site**

### Any Static Host (manual)

1. Build: `npm run build`
2. Upload the entire `out/` folder to any static host (Apache, Nginx, S3, etc.)
3. Point your domain to the folder

---

## Development

```bash
# Start dev server with hot reload
npm run dev
```

The dev server runs on `http://localhost:3000`.

---

## Project Structure

```
rojina/
├── public/assets/          ← Place your images & music here
├── src/
│   ├── app/
│   │   ├── layout.js       ← Root layout, fonts, metadata
│   │   ├── page.js         ← Main page — all sections composed
│   │   └── globals.css     ← Paper-texture background, global styles
│   ├── components/
│   │   ├── HeroSection.js      ← Video + play button + overlay
│   │   ├── DateSection.js      ← Countdown timer + date reveal
│   │   ├── VenueSection.js     ← QR code + venue card + map
│   │   ├── SuggestionForm.js   ← Formspree suggestions form
│   │   ├── Gallery.js          ← Scroll-driven photo stack
│   │   ├── FinalSection.js     ← Pink theme + petals + closing
│   │   ├── FallingPetals.js    ← Falling petal animation
│   │   ├── SectionDivider.js   ← Flower separators
│   │   ├── FlowerSeparator.js  ← Small flower icon divider
│   │   └── AudioControl.js     ← Floating mute/unmute button
│   └── lib/
│       └── AudioContext.js     ← Shared audio state
├── next.config.mjs
├── package.json
└── README.md
```

---

## Features

- 📱 Fully responsive (phone + desktop)
- 🎬 Video intro with play button
- 🎵 Background music with mute toggle
- ⏱ Live countdown timer (days/hours/minutes/seconds)
- 📍 Venue info with QR code + Google Maps
- 📝 Formspree suggestion form
- 🖼️ Scroll-driven photo stack gallery
- 🌸 Falling pink petals everywhere
- ✍️ Hand-drawn font (Patrick Hand) throughout
- 🚫 No emojis — all icons from lucide-react
- ⚡ Static export — fast, no server needed
