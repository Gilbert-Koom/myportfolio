# Kwame Asante — Portfolio Website
## Deployment & Asset Guide

---

## 📁 Folder Structure

```
portfolio/
├── index.html          ← Main HTML (all sections)
├── css/
│   └── style.css       ← All styles (dark/light, responsive, animations)
├── js/
│   └── main.js         ← Cursor, scroll, form, animations
├── assets/             ← Your images go here (see below)
│   ├── og-image.jpg    ← Social share image (1200×630)
│   └── favicon.ico     ← Browser tab icon
└── README.md
```

---

## 🚀 Deployment Options

### Option 1: Netlify (Recommended — Free)
1. Go to [netlify.com](https://netlify.com) and sign up
2. Drag and drop your `portfolio/` folder onto the Netlify dashboard
3. It will give you a free URL like `kwame-asante.netlify.app`
4. Add your custom domain (e.g. `kwameasante.dev`) in Site Settings → Domains

### Option 2: Vercel (Free)
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` inside your `portfolio/` folder
3. Follow the prompts → deployed instantly

### Option 3: GitHub Pages (Free)
1. Push your code to a GitHub repository
2. Go to Settings → Pages → Deploy from branch → main
3. Your site will be at `yourusername.github.io/portfolio`

### Option 4: Shared Hosting (cPanel)
1. Zip the `portfolio/` folder
2. Upload to `public_html/` via File Manager or FTP
3. Done — your site is live at your domain

---

## 📸 Image Assets Needed

Replace the placeholder elements with real images. Recommended sources:

### Your Photo (about section)
- Replace `.portrait-placeholder` with an `<img>` tag
- Use a professional headshot (square crop, good lighting)
- Size: 400×400px minimum
- Format: WebP (with JPG fallback)

### Project Screenshots
Each project mockup is CSS-only now. To add real screenshots:
1. Take a full screenshot of each live project
2. Crop to 1200×800px
3. Add inside `.pm-screen` as an `<img>`

### Favicon
- Create at [favicon.io](https://favicon.io) using "KA" initials
- Download and place `favicon.ico` in root folder
- Add to `<head>`: `<link rel="icon" href="assets/favicon.ico">`

### Open Graph Image
- Create a 1200×630px image with your name and tagline
- Add to `<head>`: `<meta property="og:image" content="assets/og-image.jpg">`

### Free Stock Images (for project mockups)
- [Unsplash](https://unsplash.com) — free, high quality
- [Pexels](https://pexels.com) — free, commercial use

---

## 📬 Contact Form Setup

The form currently simulates submission. To make it real:

### Option A: Formspree (Easiest)
1. Go to [formspree.io](https://formspree.io) and create account
2. Create a new form → get your endpoint URL
3. In `js/main.js`, replace the simulation with:

```javascript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});
if (response.ok) {
  contactForm.classList.add('hide');
  formSuccess.classList.add('show');
}
```

### Option B: EmailJS (No backend needed)
1. Sign up at [emailjs.com](https://emailjs.com)
2. Connect your Gmail/Outlook
3. Use their SDK in main.js

---

## 🎨 Customisation Guide

### Change Your Name
Search and replace `Kwame Asante` with your name throughout `index.html`.

### Change Your Email
Replace all instances of `kwame@kwameasante.dev`.

### Change Your Phone
Replace `+233 24 000 0000` and `wa.me/233240000000` with your real number.

### Update Project Results
The metrics ("+180%", "0.9s", etc.) are realistic but fake. Replace with real data from your actual projects when available.

### Colors
In `css/style.css`, find `:root` / `[data-theme="dark"]` and change:
- `--accent: #d4a853;` → your brand gold/color
- `--accent-2: #e8c47a;` → lighter variant

### Fonts
Currently using `Instrument Serif` + `DM Sans` from Google Fonts.
To change, update the `<link>` in `<head>` and `font-family` in CSS.

---

## ⚡ Performance Tips

1. **Compress images**: Use [squoosh.app](https://squoosh.app) before uploading
2. **Convert to WebP**: Better compression than JPG/PNG
3. **Add lazy loading**: Add `loading="lazy"` to all `<img>` tags
4. **Host on CDN**: Netlify and Vercel both include free CDN

### Expected Scores (after real images added & deployed)
- Lighthouse Performance: 95+
- SEO: 98+
- Accessibility: 90+
- Best Practices: 95+

---

## 🌍 Going Live Checklist

- [ ] Replace all placeholder text with real content
- [ ] Add your real photo to about section  
- [ ] Update email and WhatsApp number
- [ ] Set up contact form (Formspree)
- [ ] Add real project screenshots (or keep CSS mockups)
- [ ] Get a domain (e.g. `kwameasante.dev` from Namecheap ~$12/yr)
- [ ] Deploy to Netlify (free)
- [ ] Set up Google Analytics (copy tracking code into `<head>`)
- [ ] Submit to Google Search Console for indexing
- [ ] Share URL on LinkedIn, Twitter, local WhatsApp groups

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Markup | Semantic HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox, animations) |
| Interactivity | Vanilla JavaScript (ES2022) |
| Fonts | Google Fonts (Instrument Serif + DM Sans) |
| Icons | Unicode symbols (no dependency) |
| Forms | Formspree-ready |
| Hosting | Any static host (Netlify recommended) |

**No frameworks. No build tools. No npm. Just open `index.html` in a browser.**

---

## 📱 Browser Support
- Chrome 90+ ✅
- Firefox 88+ ✅  
- Safari 14+ ✅
- Edge 90+ ✅
- Mobile Chrome/Safari ✅

---

Built with intention. Every line of code serves a purpose.
