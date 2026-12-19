# Aster Dental Studio

**A one-page website for a modern dental clinic in Negombo, Sri Lanka.** Patients can see every price up front, get answers to common questions, read reviews, and book on WhatsApp in one tap.

Built with plain **HTML**, **CSS** and **JavaScript**. There are no frameworks, no build step and nothing loaded from a CDN.

**Live demo:** [sanu0818.github.io/Aster-Dental-Studio-website](https://sanu0818.github.io/Aster-Dental-Studio-website/)

> This is a concept project for my portfolio. Aster Dental Studio is not a real clinic, and the phone number and email on the page are placeholders.

<p align="center">
  <img src="screenshots/desktop-hero.jpg" width="100%" alt="Desktop: hero with the headline 'If nothing needs doing, we'll tell you.' and a WhatsApp booking button" />
</p>

<p align="center">
  <img src="screenshots/desktop-prices.jpg" width="32.5%" alt="Desktop: services and prices list in Sri Lankan rupees" />
  <img src="screenshots/desktop-reviews.jpg" width="32.5%" alt="Desktop: patient reviews on a navy background with a 4.9 rating" />
  <img src="screenshots/desktop-visit.jpg" width="32.5%" alt="Desktop: address, opening hours with a live open or closed status, and contact details" />
</p>

<p align="center">
  <img src="screenshots/mobile-hero.jpg" width="26%" alt="Mobile: hero section" />
  &nbsp;&nbsp;
  <img src="screenshots/mobile-faq.jpg" width="26%" alt="Mobile: an opened FAQ answer and the sticky WhatsApp button" />
</p>

## Features

- **Book on WhatsApp**: every booking button opens a WhatsApp chat. On phones, a sticky "Book on WhatsApp" bar appears after the hero and hides at the final call to action.
- **Clear prices**: 8 treatments, grouped by type, with prices in LKR.
- **Live opening status**: shows "Open now" or "Closed now. Opens tomorrow at 9am", worked out in Sri Lanka time, wherever the visitor is.
- **Common questions**: 5 answers in an accordion built on the native `<details>` element, so it works without JavaScript.
- **Reviews slider**: 6 patient reviews in a scroll-snap slider with previous and next buttons.
- **Fully responsive**: layouts change for desktop, tablet and phone, not just shrink.
- **Accessible**: semantic HTML, a skip link, visible focus styles, a keyboard-friendly menu (Escape closes it), good colour contrast, and support for reduced motion.
- **Search-friendly**: meta description, Open Graph tags for link previews, and `Dentist` structured data (JSON-LD).

## Design

A calm, editorial look: monochrome with a bluish palette and one restrained accent, lots of whitespace, and a strict 12-column grid. No shadows, gradients or decorations. Thin dividers and outline buttons do the work.

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#0c1726` | Text |
| Paper | `#f4f7fb` | Light section backgrounds |
| Deep navy | `#0b1b30` | Dark sections (reviews) |
| Accent | `#2355c4` | Links, buttons and labels (6.2:1 contrast on white) |
| Font | Instrument Sans | One variable font, self-hosted |

Colours, type sizes and spacing all live in `css/tokens.css`. The type scale is fluid, using `clamp()`, so headings grow smoothly with the screen.

## Tech stack

| Area | Technology |
| --- | --- |
| Markup | HTML5, semantic sections, JSON-LD |
| Styling | CSS custom properties (design tokens), CSS Grid, Flexbox, `clamp()`, scroll-snap, CSS mask icons |
| Scripts | Vanilla JavaScript: IntersectionObserver, `Intl.DateTimeFormat` |
| Hosting | GitHub Pages |

## Project structure

```
├── index.html            # The whole page
├── css/
│   ├── tokens.css        # Design tokens: colours, type, spacing
│   └── main.css          # Layout and components
├── js/
│   └── main.js           # Menu, sticky CTA, reviews slider, open status, scroll reveals
├── assets/
│   ├── fonts/            # Instrument Sans (+ licence)
│   ├── icons/            # SVG icons
│   └── images/           # Photos (large and small sizes)
└── screenshots/          # Images for this README
```

## Run it locally

No install needed. Clone the repository and open `index.html` in a browser, or serve the folder:

```bash
git clone https://github.com/sanu0818/Aster-Dental-Studio-website.git
cd Aster-Dental-Studio-website
python -m http.server 5173
```

Then open [http://localhost:5173](http://localhost:5173).

## Credits

- **Photos:** Unsplash and Pexels. See [`assets/images/CREDITS.md`](assets/images/CREDITS.md).
- **Font:** [Instrument Sans](https://github.com/Instrument/instrument-sans), SIL Open Font License. See [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt).

## Author

**Sanuthmi Perera**: [GitHub @sanu0818](https://github.com/sanu0818)
