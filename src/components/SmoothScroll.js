"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** Smooth wheel scrolling for the whole site. Off for visitors who prefer reduced motion. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, stopInertiaOnNavigate: true });
    return () => lenis.destroy();
  }, []);

  return null;
}
