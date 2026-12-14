"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import testimonials from "@/data/testimonials.json";

const two = (n) => String(n).padStart(2, "0");
const initials = (name) => name.split(" ").map((word) => word[0]).join("").slice(0, 2);
const ARROW = "M5 12h14M12 5l7 7-7 7";

/** Testimonials, one at a time. Edit the list in src/data/testimonials.json. */
export default function Quote() {
  const [active, setActive] = useState(0);
  const [go, setGo] = useState(false);
  const section = useRef(null);
  const slide = useRef(null);
  const busy = useRef(false);
  const count = testimonials.length;
  const item = testimonials[active];

  // Play the entrance once the section scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setGo(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  /** Slide the current quote out, swap it, and slide the new one in. direction: 1 forward, -1 back. */
  const show = async (next, direction) => {
    if (busy.current || next === active) return;
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
      setActive(next);
      return;
    }
    busy.current = true;
    const el = slide.current;
    const offset = (x) => ({ opacity: 0, transform: `translateX(${x}px)` });
    const home = { opacity: 1, transform: "none" };
    const out = el.animate([home, offset(-40 * direction)], {
      duration: 300,
      easing: "cubic-bezier(.55,.09,.68,.53)",
      fill: "forwards",
    });
    await out.finished;
    flushSync(() => setActive(next));
    out.cancel();
    await el.animate([offset(40 * direction), home], {
      duration: 450,
      easing: "cubic-bezier(.215,.61,.355,1)",
    }).finished;
    busy.current = false;
  };

  return (
    <section ref={section} className={go ? "quote go" : "quote"} aria-label="Testimonials">
      <div className="quote-box">
        <div className="quote-row">
          <span className="qm" aria-hidden="true" />
          <div className="quote-body">
            <div ref={slide} aria-live="polite">
              {/* every quote sits in the same cell, so the height fits the longest and never jumps */}
              <div className="quote-stack">
                {testimonials.map((t, i) => (
                  <blockquote key={i} aria-hidden={i !== active} className={i === active ? "on" : undefined}>
                    {t.quote}
                  </blockquote>
                ))}
              </div>
              <div className="who">
                {item.avatar ? (
                  <img src={item.avatar} alt="" />
                ) : (
                  <span className="initials" aria-hidden="true">{initials(item.name)}</span>
                )}
                <div>
                  <b>{item.name}</b>
                  <span>{item.role}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {count > 1 && (
          <div className="quote-nav">
            {[-1, 1].map((direction) => (
              <button
                key={direction}
                type="button"
                className="quote-arrow"
                aria-label={direction < 0 ? "Previous testimonial" : "Next testimonial"}
                onClick={() => show((active + direction + count) % count, direction)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={ARROW} transform={direction < 0 ? "rotate(180 12 12)" : undefined} />
                </svg>
              </button>
            ))}
            <div className="dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Testimonial ${i + 1}`}
                  aria-current={i === active}
                  onClick={() => show(i, i > active ? 1 : -1)}
                />
              ))}
            </div>
            <p className="count">
              {two(active + 1)} / {two(count)}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
