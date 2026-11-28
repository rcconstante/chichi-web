import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/fredoka";
import "@fontsource-variable/nunito";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "./smooth-scroll";
import { PreferencesProvider } from "./preferences";
import { SiteFooter, SiteHeader } from "./site-chrome";

export const metadata: Metadata = {
  title: "Chichi Frozen Yogurt | Dasmariñas, Cavite",
  description: "Visit Chichi in Dasmariñas for frozen yogurt, matcha, coffee, and sweet treats.",
  icons: { icon: { url: "/images/favicon.png", sizes: "64x64", type: "image/png" } },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <PreferencesProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </PreferencesProvider>
      </body>
    </html>
  );
}
