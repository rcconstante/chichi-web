import Image from "next/image";
import Link from "next/link";
import { MapPin, Send } from "lucide-react";
import MobileNavigation from "./mobile-navigation";
import { PolicyButton } from "./preferences";
import { facebook, instagram } from "./shop-links";

const nav = [
  { label: "Home", href: "/#home" },
  { label: "Menu", href: "/#menu" },
  { label: "About", href: "/#about" },
  { label: "Location", href: "/#location" },
  { label: "Events", href: "/events" },
  { label: "News", href: "/news" },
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
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.07a12 12 0 1 0-13.875 11.86v-8.39H7.078v-3.47h3.047V9.426c0-3.007 1.792-4.668 4.533-4.668 1.312 0 2.685.235 2.685.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.39A12.004 12.004 0 0 0 24 12.07Z" />
        </svg>
      </a>
      <a href={instagram} aria-label="Chichi on Instagram">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" />
          <circle cx="12" cy="12" r="4.45" />
          <circle cx="17.8" cy="6.3" r="1.25" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>
  );
}

function MainNavigation({ className }: { className?: string }) {
  return (
    <nav className={className} aria-label="Main navigation">
      {nav.map(({ label, href }) => href.includes("#") ? <a href={href} key={href}>{label}</a> : <Link href={href} key={href}>{label}</Link>)}
    </nav>
  );
}

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="frame header-inner">
          <Brand />
          <MainNavigation className="desktop-nav" />
          <div className="header-actions">
            <SocialLinks />
            <a className="button button-yellow header-action" href="/#location"><MapPin aria-hidden="true" size={17} /> Find us</a>
            <MobileNavigation>
              <MainNavigation />
              <SocialLinks />
            </MobileNavigation>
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
          <a className="button button-store" href="/#location"><MapPin aria-hidden="true" size={19} /> Find Our Store</a>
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
          <PolicyButton panel="terms">Terms &amp; Conditions</PolicyButton>
          <PolicyButton panel="privacy">Privacy</PolicyButton>
          <PolicyButton panel="cookies">Cookie settings</PolicyButton>
        </nav>
      </div>
    </footer>
  );
}
