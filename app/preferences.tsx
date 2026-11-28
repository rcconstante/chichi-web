"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const preferenceKey = "chichi-map-preference";

type MapPreference = "allowed" | "off";
const Preferences = createContext({
  mapAllowed: false,
  choose: (_choice: MapPreference) => {},
  open: () => {},
});

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState<MapPreference | null>(null);
  const [noticeOpen, setNoticeOpen] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(preferenceKey); } catch {}
    if (saved === "allowed" || saved === "off") setChoice(saved);
    else setNoticeOpen(true);
  }, []);

  function choose(next: MapPreference) {
    try { localStorage.setItem(preferenceKey, next); } catch {}
    setChoice(next);
    setNoticeOpen(false);
  }

  return (
    <Preferences.Provider value={{ mapAllowed: choice === "allowed", choose, open: () => setNoticeOpen(true) }}>
      {children}
      {noticeOpen && (
        <aside className="cookie-notice" aria-label="Cookie preferences" aria-live="polite">
          <p><strong>Cookies &amp; privacy.</strong> Google Maps may use cookies when you load it. <Link href="/privacy">Privacy notice</Link></p>
          <div className="cookie-actions">
            <button className="button button-outline" type="button" onClick={() => choose("off")}>Keep map off</button>
            <button className="button button-yellow" type="button" onClick={() => choose("allowed")}>Allow Google Maps</button>
          </div>
        </aside>
      )}
    </Preferences.Provider>
  );
}

export function CookieSettingsButton() {
  const { open } = useContext(Preferences);
  return <button type="button" onClick={open}>Cookie settings</button>;
}

export function StoreMap({ src }: { src: string }) {
  const { mapAllowed, choose } = useContext(Preferences);

  return mapAllowed ? (
    <iframe className="store-map" title="Google Maps location for Chichi Frozen Yogurt in Dasmariñas" src={src} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
  ) : (
    <div className="store-map map-placeholder">
      <p>The embedded map connects to Google Maps.</p>
      <button className="button button-yellow" type="button" onClick={() => choose("allowed")}>Load Google Maps</button>
    </div>
  );
}
