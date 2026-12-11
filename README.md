# Forever Pet Care

Static website for the pet care shop at Shuwaihean Plaza, Al Mareija, Sharjah.

## Pages

- `about.html`
- `contact.html`
- `faq.html`
- `gallery.html`
- `index.html`
- `services/bath-coat-care.html`
- `services/food-accessories.html`
- `services/pet-boarding.html`
- `services/pet-grooming.html`
- `services.html`
- `visit.html`

Vercel serves `404.html` for missing pages.

## Deployment

Use the Other framework preset, the repository root and output directory `.`. Leave the install and build commands empty. The site origin is https://forever-pet-care-sharjah.vercel.app/.

To change domains, run the command below and redeploy. It updates the HTML metadata, sitemap, robots.txt and this README. Repeating the command with the same origin makes no changes.

```sh
node scripts/set-site-url.mjs https://real-domain
```

## Mobile loading

Responsive WebP images have srcset, sizes and explicit width and height. Hero photos and their matching preloads have high fetch priority. Below the hero, images load lazily and decode asynchronously. The header and hero preload the display and regular body faces. The self-hosted WOFF2 fonts use font-display: swap. Each page loads one stylesheet and a deferred script.

## Publication details

The WhatsApp number **056 632 7272** awaits owner confirmation. The Google rating of **4.6** was read live from Google Maps on 11 Dec 2026 and appears without a review count. Images labelled **Style inspiration** are visual references and do not depict the client’s work.
