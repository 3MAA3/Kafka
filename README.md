# Camille & Oliver — Le Mariage 🥐

A one-page wedding website for Camille & Oliver's wedding (8–10 September 2027,
Domaine Rocabella, Le Pradet / Toulon, France). Static HTML/CSS/JS, no build
step required.

## Preview locally

Just open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## What's here

- `index.html` — all page content and sections (hero, story, schedule, venue, FAQ, RSVP)
- `css/style.css` — styling, palette pulled from the save-the-date (dusty rose /
  terracotta / cream), plus a "marinière" striped divider as a nod to the theme
- `js/script.js` — countdown timer, mobile nav, FAQ accordion, a "Mode Français"
  toggle on the hero copy, and a confetti effect on RSVP submit

## Things to personalize before sharing with guests

- **Our Story** section is placeholder/fictional copy written for tone — swap
  in your real story.
- **RSVP form** is front-end only right now (it just shows a thank-you
  message). To actually collect responses, wire the `<form id="rsvpForm">` in
  `index.html` up to a service like [Formspree](https://formspree.io),
  [Netlify Forms](https://docs.netlify.com/forms/setup/), or a Google Form,
  or point it at your own backend — then remove/adjust the `preventDefault()`
  in `js/script.js`.
- **Registry / gifts** — there's a nod to this in the FAQ; add a real section
  or link once you have one.
- Exact per-day timings, hotel blocks, and dress code specifics are left as
  "coming in the formal invite," matching your save-the-date.

## Deploying

Easiest option is GitHub Pages: Settings → Pages → deploy from the `main`
branch (root). Or drop the folder into Netlify/Vercel as a static site.
