"use client";

import { useEffect, useRef } from "react";

const PHONE = "(max-width:759px)";

/**
 * On phones the cards pin one on top of the next (CSS `position: sticky`).
 * This adds the depth: covered cards shrink and dim a little.
 */
export default function CardStack({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const phone = window.matchMedia(PHONE);
    const cards = [...ref.current.children];
    let frame = 0;

    const update = () => {
      frame = 0;
      const rects = phone.matches ? cards.map((card) => card.getBoundingClientRect()) : null;
      let depth = 0;
      // Back to front, so each card counts everything lying on top of it.
      for (let i = cards.length - 1; i >= 0; i--) {
        const figure = cards[i].firstElementChild;
        if (rects && i < cards.length - 1) {
          const covered = (rects[i].bottom - rects[i + 1].top) / rects[i].height;
          depth += Math.min(1, Math.max(0, covered));
        }
        figure.style.scale = rects && depth ? String(1 - depth * 0.04) : "";
        figure.style.filter = rects && depth ? `brightness(${1 - depth * 0.12})` : "";
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="grid stack" ref={ref}>
      {children}
    </div>
  );
}
