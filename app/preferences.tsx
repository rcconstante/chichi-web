"use client";

import { X } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { eventsFacebook, instagram, storeAddress } from "./shop-links";

const preferenceKey = "chichi-map-preference";
const titles = { terms: "Terms & Conditions", privacy: "Privacy Notice", cookies: "Cookie settings" };
type Panel = keyof typeof titles;
type MapPreference = "allowed" | "off";

const Preferences = createContext({
  mapAllowed: false,
  choose: (_choice: MapPreference) => {},
  open: (_panel: Panel) => {},
});

export function PreferencesProvider({ children, newsletterEnabled }: { children: ReactNode; newsletterEnabled: boolean }) {
  const [choice, setChoice] = useState<MapPreference | null>(null);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(preferenceKey); } catch {}
    if (saved === "allowed" || saved === "off") setChoice(saved);
    setReady(true);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (panel && dialog && !dialog.open) dialog.showModal();
  }, [panel]);

  function closePanel() {
    dialogRef.current?.close();
    setPanel(null);
  }

  function choose(next: MapPreference) {
    try { localStorage.setItem(preferenceKey, next); } catch {}
    setChoice(next);
    if (panel === "cookies") closePanel();
  }

  return (
    <Preferences.Provider value={{ mapAllowed: choice === "allowed", choose, open: setPanel }}>
      {children}
      {ready && !choice && (
        <aside className="cookie-notice" aria-label="Cookies">
          <p><strong>Cookies &amp; privacy.</strong> Google Maps may use cookies when you load it.</p>
          <div className="cookie-actions">
            <button className="button button-outline" type="button" onClick={() => choose("off")}>Keep map off</button>
            <PolicyButton className="button button-yellow" panel="cookies">Cookie options</PolicyButton>
          </div>
        </aside>
      )}
      <dialog ref={dialogRef} className="policy-dialog" aria-labelledby="policy-title" data-lenis-prevent=""
        onCancel={(event) => { event.preventDefault(); closePanel(); }}>
        {panel && (
          <>
            <div className="policy-heading">
              <h2 id="policy-title">{titles[panel]}</h2>
              <button aria-label="Close dialog" type="button" onClick={closePanel}><X aria-hidden="true" size={21} /></button>
            </div>
            {panel === "terms" && (
              <>
                <p>Photos illustrate featured products. Check current prices, availability, and allergen information with the shop or your delivery provider before ordering.</p>
                <p>Foodpanda and GrabFood handle their own checkout and delivery. For event availability or booking terms, <a href={eventsFacebook}>contact Chichi’s events team</a>.</p>
              </>
            )}
            {panel === "privacy" && (
              <>
                <p>We save your Google Maps choice in your browser. The embedded map connects to Google only after you allow it. Google may receive your IP address and use cookies. <a href="https://policies.google.com/privacy">Google Privacy Policy</a></p>
                <p>When you open directions, delivery, or social links, those services handle your data under their own privacy policies.</p>
                {newsletterEnabled && <p>When you sign up for Chichi updates, our newsletter provider receives your email address to send those updates.</p>}
                <p>For privacy questions, <a href={instagram}>contact Chichi on Instagram</a> or visit us at {storeAddress}. <a href="https://privacy.gov.ph/data-subject-rights/">Read about your privacy rights</a></p>
              </>
            )}
            {panel === "cookies" && (
              <>
                <p>Google Maps may use cookies when you load the embedded map. We store your choice in this browser. You can always use the directions link.</p>
                <p className="map-choice">Embedded map: {choice === "allowed" ? "allowed" : "off"}</p>
                <div className="actions cookie-actions">
                  <button className="button button-outline" type="button" onClick={() => choose("off")}>Keep map off</button>
                  <button className="button button-yellow" type="button" onClick={() => choose("allowed")}>Allow Google Maps</button>
                </div>
                <PolicyButton className="policy-text-button" panel="privacy">Read the privacy notice</PolicyButton>
              </>
            )}
          </>
        )}
      </dialog>
    </Preferences.Provider>
  );
}

export function PolicyButton({ panel, children, className }: { panel: Panel; children: ReactNode; className?: string }) {
  const { open } = useContext(Preferences);
  return <button className={className} type="button" onClick={() => open(panel)}>{children}</button>;
}

export function StoreMap({ src }: { src: string }) {
  const { mapAllowed, choose } = useContext(Preferences);

  return mapAllowed ? (
    <iframe className="store-map" title="Google Maps location for Chichi Frozen Yogurt in Dasmariñas" src={src} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
  ) : (
    <div className="store-map map-placeholder">
      <p>Google may use cookies when you load the map.</p>
      <button className="button button-yellow" type="button" onClick={() => choose("allowed")}>Load Google Maps</button>
    </div>
  );
}
