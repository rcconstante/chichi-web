import type { Metadata } from "next";
import Link from "next/link";
import { facebook } from "../site-chrome";

export const metadata: Metadata = { title: "Terms & Conditions | Chichi Frozen Yogurt" };

export default function TermsPage() {
  return (
    <main className="legal-page" id="main" tabIndex={-1}>
      <h1>Terms &amp; Conditions</h1>
      <p>These terms cover the Chichi Frozen Yogurt website, where you can browse our featured menu and find the Dasmariñas shop.</p>

      <h2>Menu and availability</h2>
      <p>Photos illustrate the items shown. Flavors, toppings, prices, and availability may change. Confirm current details and any ingredients or allergens with our shop before ordering.</p>

      <h2>Orders and events</h2>
      <p>This website shares information about Chichi. Orders and event bookings are arranged separately. <a href={facebook}>Contact Chichi on Facebook</a> to ask about dates, pricing, or booking terms.</p>

      <h2>External links</h2>
      <p>Directions and social links open third-party services. Their terms apply when you use them. See our <Link href="/privacy">Privacy Notice</Link> for how the embedded map and cookie settings work.</p>

      <h2>Questions</h2>
      <p>For questions about these terms, <a href={facebook}>contact Chichi Frozen Yogurt on Facebook</a>.</p>
    </main>
  );
}
