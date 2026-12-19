# Aster Dental Studio — one-page website

A concept website for a fictional dental clinic in Negombo, Sri Lanka, made as a portfolio project.
Aster Dental Studio is not a real clinic, and the contact details on the page are placeholders.

## What it shows

- A single, responsive page: hero with WhatsApp booking, trust bar, approach, services with prices, FAQ, reviews, the dentist and clinic, and location with opening hours.
- A minimalist, monochrome design with a bluish palette, a strict 12-column grid and fluid type.
- Accessible, semantic HTML: skip link, keyboard-friendly navigation and an FAQ built on `<details>`.
- A live "open now / closed" status worked out in Sri Lanka time.

## Built with

Plain HTML, CSS and vanilla JavaScript. There is no build step and nothing loads from a CDN.

```
index.html
css/tokens.css   design tokens (colours, type, spacing)
css/main.css     layout and components
js/main.js       navigation, reviews slider, open status, scroll reveals
assets/          fonts, icons and images
```

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 5173
```

## Credits

- Photos: Unsplash and Pexels. See `assets/images/CREDITS.md`.
- Font: Instrument Sans, SIL Open Font License. See `assets/fonts/OFL.txt`.
