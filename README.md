# HERO ARMORY

**EVERY HERO. EVERY SUIT. EVERY UNIVERSE.**

A cinematic, premium superhero suit and character database experience inspired by Marvel technology interfaces, Stark Industries aesthetics, and high-end promotional design.

## Features

- Cinematic homepage with loading sequence and dramatic hero introduction
- Dedicated Iron Man experience with Arc Reactor, armor scanning, and full Mark-series database
- Extensive armor profiles (MCU + comic-inspired designations with clear continuity notes)
- Superhero character database (Marvel + DC)
- Suit collections per character
- Global search with suggestions
- Advanced filtering and sorting
- Favorites system (LocalStorage)
- Armor comparison tool
- Interactive JARVIS-inspired Armor Scanner
- Scroll-triggered animations (GSAP + ScrollTrigger)
- Smooth scrolling
- Fully responsive (mobile-first)
- Dark cinematic red × black design system

## Tech Stack

- HTML5 / CSS3 / Vanilla JavaScript
- GSAP 3 + ScrollTrigger (CDN)
- Lenis-inspired smooth scroll (lightweight implementation)
- LocalStorage for favorites & preferences
- No backend, no paid APIs

## Quick Start (Local)

1. Extract the ZIP
2. Open `index.html` in a modern browser (Chrome / Firefox / Edge recommended)
3. Or serve with any static server:
   ```
   npx serve .
   ```

## GitHub Pages Deployment (from Android)

See the detailed steps in the "GitHub Pages" section below.

## Project Structure

```
hero-armory/
├── index.html
├── README.md
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── database.js
│   ├── search.js
│   ├── animations.js
│   ├── armor.js
│   └── storage.js
├── pages/
│   ├── iron-man.html
│   ├── character.html
│   └── armor.html
└── data/
    └── (data is embedded in database.js for simplicity)
```

## Important Notes on Imagery

Superhero character and armor artwork is protected by copyright (Marvel, DC, etc.).
This project uses:

- Abstract holographic, silhouette, and CSS-generated armor representations
- Geometric and technical visual systems
- No copyrighted character photographs or official concept art

You may replace placeholder visuals with your own licensed images.

## Credits

Design system and experience architecture created for the HERO ARMORY project.
GSAP is used under its standard license for non-commercial / open demonstration use.

---

## GitHub Pages Publishing Instructions (Android Phone)

### Prerequisites
- GitHub account
- GitHub mobile app or browser
- A code editor app (optional) or use GitHub web interface

### Step-by-step

1. **Extract the ZIP**
   - Use Files app or any ZIP extractor
   - Extract `HERO_ARMORY_COMPLETE.zip`
   - You should see a folder named `hero-armory`

2. **Create a new GitHub repository**
   - Open GitHub.com in browser or use GitHub app
   - Tap "+" → New repository
   - Name it: `hero-armory` (or any name)
   - Set to Public
   - Do NOT initialize with README
   - Create repository

3. **Upload the files**
   - On the empty repo page, tap "uploading an existing file"
   - Open the extracted `hero-armory` folder
   - Select ALL files and folders inside it (index.html, css/, js/, pages/, assets/, README.md)
   - Upload them
   - Commit changes

4. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "Pages"
   - Under Source, select "Deploy from a branch"
   - Branch: `main` (or `master`)
   - Folder: `/ (root)`
   - Save

5. **Wait 1–2 minutes**
   - Your site will be live at:
     `https://YOUR_USERNAME.github.io/hero-armory/`

6. **Custom domain (optional)**
   - You can add a custom domain later in the same Pages settings.

### Tips for Android
- Use Chrome or Firefox
- If upload fails on large folders, upload in batches (css + js first, then pages, then assets)
- After enabling Pages, hard-refresh the site (pull down) if it shows an old version

Enjoy HERO ARMORY.
