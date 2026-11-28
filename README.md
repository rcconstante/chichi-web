# Chichi Frozen Yogurt

The website for Chichi Frozen Yogurt in Dasmariñas, Cavite. Visitors can browse the menu, find the shop, ask about events, and follow Chichi for news.

![Desktop homepage showing the floating Chichi navigation and six yogurt cups on round stone stands](docs/hero.webp)

## Run locally

Use Node.js 20.9 or later and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production build:

```bash
npm run build
npm start
```

## Pages and features

- The homepage includes the menu, dessert gallery, Foodpanda and GrabFood ordering links, and the store location. Browse flavors by dragging, swiping, or using the keyboard.
- On phones and tablets, the hamburger menu keeps the navigation and social links in a single dropdown.
- [Events](app/events/page.tsx) and [News](app/news/page.tsx) have their own routes. The event page lists sourced appearances and directs event inquiries to Chichi’s events team.
- Visitors can open directions immediately. The embedded Google Map loads after they allow it. Cookie settings in the footer lets them change that choice.
- The footer opens [Terms & Conditions, Privacy, and Cookie settings](app/preferences.tsx) in short, keyboard-accessible dialogs.
- The site uses the Next.js App Router, TypeScript, Lenis, and locally hosted Fredoka and Nunito. Scrolling respects the browser’s reduced-motion preference.

## Newsletter

By default, the footer links to Chichi’s Instagram. To enable email signup, set `CHICHI_NEWSLETTER_FORM_URL` in `.env.local` or in the hosting environment before building. Use an HTTPS form endpoint that accepts a standard POST field named `email`. Update the privacy notice with the provider’s name and retention details when enabling signup.

## Update content

Edit the homepage and menu in [app/page.tsx](app/page.tsx), navigation and footer in [app/site-chrome.tsx](app/site-chrome.tsx), third-party URLs in [app/shop-links.ts](app/shop-links.ts), and colors and typography in [app/globals.css](app/globals.css). Place WebP images in [public/images](public/images). Replace [docs/hero.webp](docs/hero.webp) with a fresh homepage capture when the hero changes.
