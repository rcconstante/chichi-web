"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

export default function MenuCarousel({ children }: { children: ReactNode }) {
  const drag = useRef<{ pointerId: number; x: number; left: number } | null>(null);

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
      <ul className="flavor-track" id="menu-flavors" role="list" aria-label="Yogurt flavors" tabIndex={0} data-lenis-prevent-horizontal=""
        onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag}
        onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
        {children}
      </ul>
    </div>
  );
}
