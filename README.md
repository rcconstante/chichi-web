# Chichi Frozen Yogurt

The website for Chichi Frozen Yogurt in Dasmariñas, Cavite. Visitors can browse the menu, find the shop, ask about events, and follow Chichi for news.

![Desktop homepage showing the floating Chichi navigation and six yogurt cups on round stone stands](docs/hero.png)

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

- The homepage includes Home, Menu, About, Location, Events, and News. The menu carousel supports touch, keyboard, and arrow buttons.
- Visitors can open directions immediately. The embedded Google Map loads after they allow it. Cookie settings in the footer lets them change that choice.
- [Terms & Conditions](app/terms/page.tsx) and the [Privacy Notice](app/privacy/page.tsx) have dedicated, shareable URLs at `/terms` and `/privacy`.
- The site uses the Next.js App Router, TypeScript, Lenis, and locally hosted Fredoka and Nunito. Scrolling respects the browser’s reduced-motion preference.

## Newsletter

By default, the footer links to Chichi’s Instagram. To enable email signup, set `CHICHI_NEWSLETTER_FORM_URL` in `.env.local` or in the hosting environment before building. Use an HTTPS form endpoint that accepts a standard POST field named `email`. Update the privacy notice with the provider’s name and retention details when enabling signup.

## Update content

Edit the homepage and menu in [app/page.tsx](app/page.tsx), navigation and footer links in [app/site-chrome.tsx](app/site-chrome.tsx), and colors and typography in [app/globals.css](app/globals.css). Place website images in [public/images](public/images). Replace [docs/hero.png](docs/hero.png) with a fresh homepage capture when the hero changes.
