import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/fredoka";
import "@fontsource-variable/nunito";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "./smooth-scroll";
import BackToTop from "./back-to-top";
import { PreferencesProvider } from "./preferences";
import { SiteFooter, SiteHeader } from "./site-chrome";

export const metadata: Metadata = {
  title: "Chichi Frozen Yogurt | Dasmariñas, Cavite",
  description: "Visit Chichi in Dasmariñas for frozen yogurt, matcha, coffee, and sweet treats.",
  icons: { icon: { url: "/images/favicon.webp", sizes: "64x64", type: "image/webp" } },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <div id="page-top" />
        <PreferencesProvider newsletterEnabled={Boolean(process.env.CHICHI_NEWSLETTER_FORM_URL)}>
          <SiteHeader />
          {children}
          <SiteFooter />
          <BackToTop />
        </PreferencesProvider>
      </body>
    </html>
  );
}
