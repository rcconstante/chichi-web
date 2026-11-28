"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

export default function MobileNavigation({ children }: { children: ReactNode }) {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const triggerRef = useRef<HTMLElement>(null);

  function close(returnFocus = false) {
    const menu = menuRef.current;
    if (!menu?.open) return;
    menu.open = false;
    if (returnFocus) triggerRef.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 900px)");

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) close();
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && menuRef.current?.open && !document.querySelector("dialog[open]")) {
        event.preventDefault();
        close(true);
      }
    }

    function closeOnDesktop() {
      if (!mobile.matches) close();
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    mobile.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
      mobile.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  return (
    <details className="mobile-menu" ref={menuRef}
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) close();
      }}>
      <summary ref={triggerRef} aria-label="Main menu">
        <Menu className="menu-open-icon" size={23} aria-hidden="true" />
        <X className="menu-close-icon" size={23} aria-hidden="true" />
      </summary>
      <div className="mobile-menu-panel" data-lenis-prevent=""
        onClick={(event) => { if (event.target instanceof Element && event.target.closest("a[href]")) close(true); }}>
        {children}
      </div>
    </details>
  );
}
