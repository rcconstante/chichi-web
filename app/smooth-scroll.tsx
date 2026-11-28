"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;

    function update() {
      lenis?.destroy();
      lenis = motion.matches ? undefined : new Lenis({ autoRaf: true, anchors: true });
    }

    update();
    motion.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      lenis?.destroy();
    };
  }, []);

  return null;
}
