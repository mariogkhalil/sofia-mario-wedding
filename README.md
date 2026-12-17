# Sofia & Mario — Wedding Website (Lebanon · 15 July 2027)

Zero-dependency static website in English (default), French, Spanish, and Arabic (RTL).

## Files
- `index.html` — Page 1: Main wedding info, schedule, Google Maps links, WhatsApp RSVP
- `registry.html` — Page 2: Registry note, Revolut IBAN/BIC details with copy buttons, cash note
- `lebanon.html` — Page 3: Discover Lebanon travel guide (story, practical tips, transport, where to stay, where to eat, itineraries, WhatsApp contact)
- `assets/css/styles.css` — Cotton-paper stationery theme and responsive layout
- `assets/js/translations.js` — All EN / FR / ES / AR text
- `assets/js/main.js` — Language switcher, mobile menu, copy buttons, itinerary tabs
- `assets/images/lebanon-illustration.png` — Extracted ink illustration from your Save the Date flyer

## Free Hosting Options
1. **Netlify Drop:** Drag and drop the `sofia-mario-wedding` folder onto [app.netlify.com/drop](https://app.netlify.com/drop) — live in seconds.
2. **Cloudflare Pages / Vercel / GitHub Pages:** Push this folder to a GitHub repo and connect it with zero build command needed (`Output directory: .`).

## Preview Locally
Double-click `index.html`, or run a local server in this folder:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.
