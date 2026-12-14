"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Arrow } from "./icons";

/** Text split into letters so each one can blur in after the one before it. */
function Chars({ text, delay, step, duration }) {
  return (
    <span role="img" aria-label={text}>
      {[...text].map((char, i) => (
        <span
          key={i}
          className="char"
          aria-hidden="true"
          style={{ animationDelay: `${delay + i * step}s`, animationDuration: `${duration}s` }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}

export default function HeroVideo() {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
      video.pause();
      return;
    }
    video.muted = true; // browsers only autoplay muted video
    video.play().catch(() => {});
  }, []);

  return (
    <div className="hero">
      <video
        ref={ref}
        src="/v/hero.mp4"
        poster="/v/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="A scrapbook of faces and brands we have worked with"
      />
      <p className="corner corner-tl">
        <Chars text="BAW-STUDIO" delay={0.15} step={0.025} duration={0.45} />
      </p>
      <p className="corner corner-tr">20—25</p>
      <p className="corner corner-bl">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <Chars text="Made with love" delay={0.35} step={0.018} duration={0.4} />
      </p>
      <Link className="corner corner-br" href="/work">
        View our work
        <span className="swap">
          <Arrow />
          <Arrow />
        </span>
      </Link>
    </div>
  );
}
