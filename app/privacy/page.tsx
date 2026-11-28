import type { Metadata } from "next";
import { instagram } from "../site-chrome";

export const metadata: Metadata = { title: "Privacy Notice | Chichi Frozen Yogurt" };

export default function PrivacyPage() {
  const newsletterEnabled = Boolean(process.env.CHICHI_NEWSLETTER_FORM_URL);

  return (
    <main className="legal-page" id="main" tabIndex={-1}>
      <h1>Privacy Notice</h1>
      <p>This page explains what happens when you browse the Chichi Frozen Yogurt website and use its optional features.</p>

      <h2>Cookies and browser storage</h2>
      <p>We save your Google Maps preference in your browser so we can remember your choice on future visits. You can change it through Cookie settings in the footer or remove it by clearing this site’s browser data.</p>

      <h2>Google Maps and social links</h2>
      <p>The embedded map connects to Google only after you choose to load it or allow it. Google can receive information such as your IP address and may use cookies. Opening directions or a social link takes you to that service, where its own privacy policy applies. <a href="https://policies.google.com/privacy">Google Privacy Policy</a></p>

      {newsletterEnabled && (
        <>
          <h2>Email updates</h2>
          <p>If you sign up for updates, the form sends your email address to our newsletter provider to deliver Chichi news. You can unsubscribe using the link in the emails.</p>
        </>
      )}

      <h2>Questions and privacy requests</h2>
      <p>Contact <a href={instagram}>Chichi Frozen Yogurt on Instagram</a> or visit us at #76 I. Mangubat St. corner Malihan St. Zone IV, Dasmariñas, Philippines, 4114. The National Privacy Commission explains your rights, including access and correction. <a href="https://privacy.gov.ph/data-subject-rights/">Read about your privacy rights</a></p>
    </main>
  );
}
