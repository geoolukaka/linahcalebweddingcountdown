# Linah & Caleb — Wedding Invitation (static site)

## Edit details
Open `config.js` — names, hero venue, Bible verse, date, venues, times, map links, WhatsApp RSVP number. Nothing else needs touching.

## Deploy on Vercel
**Drag & drop:** vercel.com → Add New → Project → upload this folder.
**Or CLI:** `npm i -g vercel` then `vercel --prod` inside this folder.
Framework preset: **Other**. No build command. Output directory: leave blank.

## After deploying
1. In `index.html`, replace `YOUR-DOMAIN.vercel.app` in the `og:image` tag with your real domain (so WhatsApp shows the preview photo), then redeploy.
2. When the church/reception are confirmed, fill them in `config.js` and redeploy.

## Icon & images
`images/icon-*.png` + `favicon.png` are the app/home-screen icon (ring photo). Backgrounds: `bg-flowers.jpg` (hero), `bg-sunset.jpg` (countdown), `bg-rings.jpg` (footer).
Visitors can switch light/dark with the button in the top bar; the choice is remembered.

## Map pin & directions
When the church/reception are confirmed, in `config.js` set `place` for each (venue name + town, or coordinates like `"0.5635,34.5606"`). This turns on the 📍 Pin and Directions buttons and moves the map. Directions open Google Maps navigation from the guest's current location.
## RSVP
WhatsApp number is set in `config.js` (`whatsapp`).

## Wedding photos
Create a shared album in Google Photos, copy its link, and paste it into `photos` in `config.js`, then redeploy. A "Wedding Photos" section with an Open Album button and a QR code (QR shows on larger screens, handy for printing) appears. Empty = hidden.

## Story gallery
Edit the `gallery` list in `config.js`. Copy photos into `/images` and set `src` (e.g. "images/story-1.jpg") plus a descriptive `alt`. Leave `src` empty to show a placeholder. Scrolls both ways by swipe, drag, arrows or keyboard.
