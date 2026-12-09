# Kabin weds Shruti

Online invitation for my sister's wedding, 02 January 2027, Officer's Club, Dhaka.

It's a digital version of the printed card: you tap the maroon envelope, the lace flap opens, and the card slides out. After that the whole invitation sits on one screen with no scrolling: the printed card's wording, the venue with a Google Maps link, and a countdown. `js/fit.js` shrinks the card to fit any screen.

## Files

```
index.html        page markup (cards, envelope, svg ornaments)
css/base.css      colours, fonts, velvet background
css/card.css      the cream invitation card
css/envelope.css  envelope and the opening sequence
css/motion.css    scroll reveal and the foil shimmer
css/sections.css  countdown, map button, closing note
js/envelope.js    opens the envelope
js/main.js        reveal animation and the countdown
js/fit.js         scales the card to fit one screen
assets/fonts/     Brittany Signature (Creatype Studio, free for personal use) for the envelope cover
```

Plain HTML/CSS/JS, nothing to install or build.

## Running it

Open `index.html` in a browser.

- `?open` skips the envelope and goes straight to the card
- `?autoplay` opens the envelope on its own

## Deploying

Shared link: https://wedding-invitation-shruti.vercel.app (Vercel project `my-sisters-wedding`, deployed with `vercel deploy --prod` from this folder). The page's link-preview tags point here.

Also on GitHub Pages from the `main` branch: https://sarker-sadman-saalim.github.io/MY_SISTERS_Wedding/ . Every push to `main` updates it. The first version is at `/original/`.
