"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

export default function MenuCarousel({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ pointerId: number; x: number; left: number } | null>(null);
  const [canScroll, setCanScroll] = useState({ prev: false, next: true });

  const updateScrollButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const prev = track.scrollLeft > 4;
    const next = track.scrollLeft + track.clientWidth < track.scrollWidth - 4;
    setCanScroll((current) => (current.prev === prev && current.next === next ? current : { prev, next }));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScrollButtons();
    track.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);

    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateScrollButtons) : null;
    observer?.observe(track);

    return () => {
      track.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
      observer?.disconnect();
    };
  }, [updateScrollButtons]);

  function step(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    const distance = firstCard ? firstCard.getBoundingClientRect().width + gap : track.clientWidth * 0.75;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * distance, behavior: reducedMotion ? "auto" : "smooth" });
  }

  function startDrag(event: PointerEvent<HTMLUListElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const track = event.currentTarget;
    drag.current = { pointerId: event.pointerId, x: event.clientX, left: track.scrollLeft };
    track.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLUListElement>) {
    const start = drag.current;
    if (!start || start.pointerId !== event.pointerId) return;
    const track = event.currentTarget;
    const distance = event.clientX - start.x;
    if (Math.abs(distance) < 4 && !track.classList.contains("is-dragging")) return;
    track.classList.add("is-dragging");
    track.scrollLeft = start.left - distance;
  }

  function endDrag(event: PointerEvent<HTMLUListElement>) {
    if (drag.current?.pointerId !== event.pointerId) return;
    drag.current = null;
    event.currentTarget.classList.remove("is-dragging");
  }

  return (
    <div className="menu-carousel">
      <ul
        ref={trackRef}
        className="flavor-track"
        id="menu-flavors"
        role="list"
        aria-label="Yogurt flavors"
        tabIndex={0}
        data-lenis-prevent-horizontal=""
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        {children}
      </ul>
      <div className="carousel-controls">
        <button
          type="button"
          className="carousel-button carousel-prev"
          aria-label="Previous flavor"
          aria-controls="menu-flavors"
          disabled={!canScroll.prev}
          onClick={() => step(-1)}
        >
          <ChevronLeft aria-hidden="true" size={22} />
        </button>
        <button
          type="button"
          className="carousel-button carousel-next"
          aria-label="Next flavor"
          aria-controls="menu-flavors"
          disabled={!canScroll.next}
          onClick={() => step(1)}
        >
          <ChevronRight aria-hidden="true" size={22} />
        </button>
      </div>
    </div>
  );
}
