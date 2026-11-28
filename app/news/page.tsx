import type { Metadata } from "next";
import Image from "next/image";
import { facebook, foodpanda, instagram } from "../shop-links";

export const metadata: Metadata = {
  title: "News | Chichi Frozen Yogurt",
  description: "Shop announcements and menu updates from Chichi Frozen Yogurt in Dasmariñas.",
};

export default function NewsPage() {
  return (
    <main id="main" tabIndex={-1}>
      <header className="inner-hero news-hero">
        <div className="frame inner-hero-content">
          <div>
            <p className="eyebrow">Chichi News</p>
            <h1>What’s happening at Chichi.</h1>
            <p>Find shop announcements and menu updates on Chichi’s social pages.</p>
            <div className="actions">
              <a className="button button-yellow" href={facebook}>Follow on Facebook</a>
              <a className="button button-store" href={instagram}>Follow on Instagram</a>
            </div>
          </div>
          <Image className="inner-hero-art news-art" src="/images/footer-mascot.webp" width={270} height={300}
            sizes="(max-width: 750px) 128px, (max-width: 1200px) 20vw, 240px" alt="" />
        </div>
      </header>
      <section className="section frame article-section" aria-labelledby="updates-title">
        <h2 id="updates-title">Shop updates</h2>
        <div className="story-grid">
          <article className="story-card">
            <p className="eyebrow">Delivery</p>
            <h3>Order Chichi in Dasmariñas</h3>
            <p>Browse Chichi’s delivery options and check coverage for your address.</p>
            <a href="/#delivery">See delivery options</a>
          </article>
          <article className="story-card">
            <p className="eyebrow">On the menu</p>
            <h3>Ube drinks and sea salt cream</h3>
            <p>Chichi’s Foodpanda menu lists Ube Espresso Latte, Ube Matcha Latte, and Ube Sea Salt.</p>
            <a href={foodpanda}>See the current Foodpanda menu</a>
          </article>
        </div>
      </section>
    </main>
  );
}
