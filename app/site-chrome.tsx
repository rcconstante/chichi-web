import Image from "next/image";
import Link from "next/link";
import { Camera, Send } from "lucide-react";
import { CookieSettingsButton } from "./preferences";

export const facebook = "https://www.facebook.com/61577956747815";
export const instagram = "https://www.instagram.com/chichi_frozenyogurt/";

const nav = [
  { label: "Home", href: "/#home" },
  { label: "Menu", href: "/#menu" },
  { label: "About", href: "/#about" },
  { label: "Location", href: "/#location" },
  { label: "Events", href: "/#events" },
  { label: "News", href: "/#news" },
];

function Brand() {
  return (
    <a className="brand" href="/#home" aria-label="Chichi Frozen Yogurt home">
      <Image className="brand-mascot" src="/images/footer-mascot.webp" alt="" width={36} height={48} />
      <span className="brand-wordmark">
        <strong>chichi</strong>
        <span>frozen yogurt</span>
      </span>
    </a>
  );
}

function SocialLinks() {
  return (
    <div className="social-links">
      <a href={facebook} aria-label="Chichi on Facebook">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5h1.6V4A22 22 0 0 0 14.8 4C12.4 4 11 5.4 11 8v2H8.5v3H11v8Z" />
        </svg>
      </a>
      <a href={instagram} aria-label="Chichi on Instagram"><Camera aria-hidden="true" size={19} /></a>
    </div>
  );
}

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="frame header-inner">
          <Brand />
          <nav aria-label="Main navigation">
            {nav.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <SocialLinks />
            <a className="button button-yellow header-action" href="/#location">Find us</a>
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  const newsletterFormUrl = process.env.CHICHI_NEWSLETTER_FORM_URL;

  return (
    <footer className="site-footer">
      <div className="footer-banner">
        <div className="frame footer-banner-inner">
          <div className="footer-mascot">
            <Image src="/images/footer-mascot.webp" alt="" fill sizes="(max-width: 750px) 88px, 156px" />
          </div>
          <div className="footer-banner-copy">
            <h2>Craving something refreshing?</h2>
            <p>Stop by Chichi and find your next favorite swirl.</p>
          </div>
          <a className="button button-store" href="/#location">Find Our Store</a>
        </div>
      </div>
      <div className="frame footer-content">
        <div className="footer-brand">
          <Brand />
          <p>Your neighborhood spot for frozen yogurt, coffee, matcha, and sweet treats.</p>
        </div>
        <nav className="footer-links" aria-labelledby="footer-links-title">
          <h3 id="footer-links-title">Quick Links</h3>
          {nav.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <div className="footer-follow">
          <h3>Follow Us</h3>
          <SocialLinks />
        </div>
        <div className="footer-updates">
          <h3>Stay in the Loop</h3>
          <p>Get updates on new flavors, promos, and events.</p>
          {newsletterFormUrl ? (
            <form className="footer-signup" action={newsletterFormUrl} method="post">
              <input type="email" name="email" aria-label="Email address" placeholder="Enter your email" autoComplete="email" required />
              <button aria-label="Subscribe to Chichi updates" type="submit"><Send aria-hidden="true" size={17} /></button>
            </form>
          ) : (
            <a className="footer-update-link" href={instagram}>Follow Chichi on Instagram</a>
          )}
        </div>
      </div>
      <div className="frame footer-bottom">
        <small>© {new Date().getFullYear()} Chichi Frozen Yogurt. All rights reserved.</small>
        <nav aria-label="Legal">
          <Link href="/terms">Terms &amp; Conditions</Link>
          <Link href="/privacy">Privacy</Link>
          <CookieSettingsButton />
        </nav>
      </div>
    </footer>
  );
}
