# Kabin weds Shruti

Online invitation for my sister's wedding, 02 January 2027, Officer's Club, Dhaka.

It's a digital version of the printed card: you tap the maroon envelope, the lace flap opens, and the card slides out. After that you scroll through the invitation, a countdown, the venue with a Google Maps link, and a short note from the family.

## Files

```
index.html        page markup (cards, envelope, svg ornaments)
css/base.css      colours, fonts, velvet background
css/card.css      the cream invitation card
css/envelope.css  envelope and the opening sequence
css/motion.css    scroll reveal and the foil shimmer
css/sections.css  countdown, map button, closing note
js/envelope.js    opens the envelope
js/main.js        reveal on scroll and the countdown
```

Plain HTML/CSS/JS, nothing to install or build.

## Running it

Open `index.html` in a browser.

- `?open` skips the envelope and goes straight to the card
- `?autoplay` opens the envelope on its own

## Deploying

Hosted on GitHub Pages from the `main` branch: https://sarker-sadman-saalim.github.io/MY_SISTERS_Wedding/ . Every push to `main` updates it. The first version is at `/original/`.
