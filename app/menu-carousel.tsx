"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export default function MenuCarousel({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    function updateEdges() {
      if (!track) return;
      const start = track.scrollLeft <= 2;
      const end = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
      setEdges((current) => current.start === start && current.end === end ? current : { start, end });
    }

    if (!track) return;
    const resize = new ResizeObserver(updateEdges);
    resize.observe(track);
    track.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();

    return () => {
      resize.disconnect();
      track.removeEventListener("scroll", updateEdges);
    };
  }, []);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track || (direction === -1 ? edges.start : edges.end)) return;

    const [first, second] = Array.from(track.children);
    if (!second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const limit = direction === 1 ? track.scrollWidth - track.clientWidth : 0;
    const next = track.scrollLeft + step * direction;
    const left = (limit - next) * direction < step / 3 ? limit : next;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left, behavior: reduceMotion ? "instant" : "smooth" });
  }

  return (
    <div className="menu-carousel">
      <div className="carousel-controls">
        <button className="carousel-prev" type="button" aria-label="Previous flavor" aria-controls="menu-flavors" aria-disabled={edges.start} onClick={() => move(-1)}>
          <ChevronLeft aria-hidden="true" size={22} />
        </button>
        <button className="carousel-next" type="button" aria-label="Next flavor" aria-controls="menu-flavors" aria-disabled={edges.end} onClick={() => move(1)}>
          <ChevronRight aria-hidden="true" size={22} />
        </button>
      </div>
      <ul ref={trackRef} className="flavor-track" id="menu-flavors" role="list" aria-label="Yogurt flavors" tabIndex={0} data-lenis-prevent-horizontal="">
        {children}
      </ul>
    </div>
  );
}
