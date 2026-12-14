"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "./icons";

const LINKS = [
  ["/work", "Work"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

/** Fixed header with the menu, plus the scroll progress bar. */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [seenPath, setSeenPath] = useState(pathname);
  const progressRef = useRef(null);

  // Close the menu on every navigation.
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // A link to the page you are already on scrolls back to the top instead.
  useEffect(() => {
    const onClick = (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest("a[href]");
      const current = window.location.pathname + window.location.search;
      if (!link || link.getAttribute("href") !== current) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setOpen(false);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // The open menu covers the page, so Escape or a tap outside it closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onPress = (e) => !e.target.closest("header") && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <>
      <div className="prog" ref={progressRef} aria-hidden="true" />
      <header>
        <div className="wrap">
          <div className="bar">
            <Link className={pathname === "/" ? "logo home" : "logo"} href="/" aria-label="BAW Studio home">
              {pathname !== "/" && <img className="logo-arrow" src="/blue-arrow.png" alt="" />}
              <span className="amp" />
            </Link>
            <nav className="links" aria-label="Main">
              {LINKS.map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className={pathname.startsWith(href) ? "active" : undefined}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <button
              className="burger"
              type="button"
              aria-label="Menu"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen(!open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        <nav className={open ? "menu open" : "menu"} id="menu">
          <div className="wrap">
            {LINKS.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className={pathname.startsWith(href) ? "active" : undefined}
              >
                {label} <Arrow />
              </Link>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}
