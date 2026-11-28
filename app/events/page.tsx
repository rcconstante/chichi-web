import type { Metadata } from "next";
import Image from "next/image";
import { bridalFairListing, eventsFacebook, facebook } from "../shop-links";

export const metadata: Metadata = {
  title: "Events | Chichi Frozen Yogurt",
  description: "Ask Chichi about frozen yogurt for weddings, birthdays, and get-togethers.",
};

export default function EventsPage() {
  return (
    <main id="main" tabIndex={-1}>
      <header className="inner-hero">
        <div className="frame inner-hero-content">
          <div>
            <p className="eyebrow">Chichi Events</p>
            <h1>Bring Chichi to your celebration.</h1>
            <p>Planning a wedding, birthday, or get-together? Tell our team your date, venue, and guest count to ask what’s available.</p>
            <a className="button button-yellow" href={eventsFacebook}>Ask about your event</a>
          </div>
          <Image className="inner-hero-art event-art" src="/images/events-illustration.webp" width={480} height={480}
            sizes="(max-width: 750px) min(65vw, 15rem), (max-width: 1260px) 33vw, 384px" alt="" preload />
        </div>
      </header>
      <section className="section frame article-section" aria-labelledby="event-list-title">
        <h2 id="event-list-title">Chichi appearances</h2>
        <p>Check <a href={facebook}>Chichi on Facebook</a> for upcoming dates and announcements.</p>
        <article className="story-card">
          <p className="eyebrow">Past event · November 14–15, 2026</p>
          <h3>Getting Married Bridal Fair</h3>
          <p>Chichi Frozen Yogurt was listed as a food and beverage supplier for the November bridal fair.</p>
          <a href={bridalFairListing}>View the organizer’s listing</a>
        </article>
      </section>
    </main>
  );
}
