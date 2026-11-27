# Swastik Food Zone — Website

Premium, fully responsive one-page website for **Swastik Food Zone**, Junagadh.
Built with plain **HTML5 + Tailwind CSS + vanilla JavaScript** (no frameworks), with Lucide icons.

```
index.html               ← page structure (all sections)
js/config.js             ← ★ ALL editable content: contact, hours, menu, prices, gallery, Instagram
js/main.js               ← behaviour (menu filters, lightbox, animations, navigation)
js/icons.js              ← small icon set (Lucide subset + WhatsApp)
css/styles.css           ← compiled Tailwind CSS (generated — do not edit by hand)
src/input.css            ← Tailwind source + custom styles (edit this, then rebuild)
tailwind.config.js       ← brand colours and fonts
assets/brand/            ← logo (dark + light versions), favicon
assets/images/           ← optimised photos (.avif + .webp, 640px and 1280px wide)
tools/optimize-images.js ← converts a new photo into the formats the site uses
```

---

## Viewing the site locally

The site is static, so any web server works:

```bash
npm run serve            # http://localhost:8080
# or
python -m http.server 8080
```

Opening `index.html` directly by double-clicking also works.

## Editing content (no coding needed)

Everything a business owner normally changes is in **`js/config.js`**. Open it in any text editor, change the text, save, and refresh the browser.

| What | Where in `js/config.js` |
|---|---|
| Phone, WhatsApp, WhatsApp greeting message | `business.phone`, `business.phoneDisplay`, `business.whatsapp`, `business.whatsappMessage` |
| Address and Google Maps location | `business.address`, `business.mapsQuery` |
| Instagram handle and link | `business.instagram` |
| Opening hours | `business.hours` (see below) |
| Menu categories (cards and filter tabs) | `categories` |
| Menu items, descriptions, badges, **prices** | `menu` |
| Gallery photos | `gallery` |
| Instagram posts | `instagram` |

### Prices
Prices are **hidden until verified**. Every item has `price: null`, which shows “Price on request” plus an *Ask us* WhatsApp link for that dish.
To show a price, set a number, e.g. `price: 249` (shown as ₹249).

### Opening hours
`open: '10:00'` is the reported opening time. **`close` is empty on purpose** because the closing time has not been verified.
(The previous website said 11:00 PM; confirm this with the business first.)
Once it's confirmed, set e.g. `close: '23:00'`. The site will then show the full hours (“10:00 AM – 11:00 PM”) and a live **Open now / Closed** badge based on Indian Standard Time.
After confirming the hours, you can also add them to the structured data in `index.html` (search for `application/ld+json`) for Google:
`"openingHours": "Mo-Su 10:00-23:00"`.

### Adding or changing a menu item
Copy an existing line in `menu`, then change it:
```js
{ name: 'Masala Fries', category: 'snacks', description: 'Crispy fries with house masala.', image: 'fries-masala', price: null, badge: 'Popular', veg: true },
```
- `category` must match an `id` in `categories` (`pizza`, `burgers`, `sandwiches`, `pasta`, `snacks`, `desserts`, `beverages`).
- `badge` is optional: `'Popular'`, `'Bestseller'`, `'Favourite'`, `'Sweet Pick'` or `''`.
- Filter tabs and their counts update automatically.

### Adding a new photo
1. Install the tools once: `npm install`
2. Convert your photo (at least 1280px wide is best):
   ```bash
   npm run image -- "C:/photos/masala-fries.jpg" fries-masala
   ```
   This creates `assets/images/fries-masala-640.avif/.webp` and `-1280.avif/.webp`.
3. Use the name (`fries-masala`) as `image` in `config.js`.

You can also paste a direct image path or URL ending in `.jpg/.png/.webp`. It still works, but it isn't optimised.

### Gallery
The gallery is a bento grid: 4 columns on desktop, 2 on phones. Each photo has a `shape`:
`'large'` (2×2), `'tall'` (1×2), `'wide'` (2×1) or `'square'` (1×1).
For a perfectly even grid, keep the total a multiple of 4 (large = 4, tall = 2, wide = 2, square = 1).

### Instagram posts (real posts only)
The section never shows invented posts. With no posts configured, it shows a **Follow us** card linking to the profile.

To show real posts, copy a post's link from Instagram (⋯ → *Copy link*) and add it:

**Option A — official Instagram embed (recommended):**
```js
instagram: {
  mode: 'embed',
  posts: [
    { url: 'https://www.instagram.com/p/ABC123xyz/' },
    { url: 'https://www.instagram.com/reel/DEF456uvw/' },
  ],
},
```
This uses Instagram's own embed script, which loads only when the visitor scrolls near the section.

**Option B — manual (your own photo + link to the original post):**
```js
instagram: {
  mode: 'manual',
  posts: [
    { url: 'https://www.instagram.com/p/ABC123xyz/', image: 'pizza-margherita', alt: 'Margherita pizza' },
  ],
},
```
Up to 5 posts are shown. Each one links to its original Instagram post.

## Changing design / styles
1. Edit `index.html`, `src/input.css` or `tailwind.config.js`.
2. Rebuild the CSS: `npm run build:css` (or `npm run watch:css` while working).

Brand tokens (in `tailwind.config.js`): `ink #080808`, `paper #FAFAF7`, `body #171717`, `gold #F5C400`.
Fonts: DM Sans, with Instrument Serif italics for accent words.

## Features
- Sticky navigation that is transparent over the hero and turns solid white on scroll, with active-section highlighting and an animated full-screen mobile menu (focus-trapped, closes on Escape).
- Hero with entrance animations, parallax on tablet and desktop, and a preloaded AVIF hero image.
- Specialty category cards: a bento grid on desktop and a swipeable carousel on phones. Each card filters the menu and scrolls to it.
- Menu with animated category filters, the Indian veg mark, badges, configurable prices and a per-item WhatsApp enquiry.
- Gallery bento grid with hover zoom and a lightbox (keyboard arrows, Escape, outside click, swipe on touch).
- Instagram: official embed, manual mode or Follow card.
- Contact cards (click-to-call, WhatsApp, directions, hours) and an embedded Google Map.
- Floating WhatsApp button with a prefilled message, plus a back-to-top button.
- SEO: title, meta description, Open Graph, canonical, `Restaurant` JSON-LD (verified details only), semantic landmarks, alt text.
- Performance: AVIF/WebP responsive images, lazy loading below the fold, ~6 KB of icons instead of the whole icon library, no frameworks.
- Accessibility: skip link, visible focus styles, ARIA on toggles and filters, `prefers-reduced-motion` support (animations and parallax switched off).

## Before publishing — checklist
- [ ] Confirm the **closing time** and set `business.hours.close`.
- [ ] Add **verified prices** (optional).
- [ ] Add real **Instagram post links** (optional).
- [ ] Replace stock photos with the shop's own food photography when available. Current photos are the existing site's images plus free Unsplash photos, all vegetarian.
- [ ] If the domain differs from `https://swastikfoodzone.in/`, update the canonical, `og:url`, `og:image` and JSON-LD URLs in `index.html`.
- [ ] Provide a high-resolution or vector logo if available. The supplied logo is 319×130px.
