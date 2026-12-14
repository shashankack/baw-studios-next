"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { EMAIL, PHONE, SOCIAL } from "@/lib/site";
import LogoMarquee from "./LogoMarquee";
import { InstagramIcon, LinkedInIcon, StudioWordmark, WhatsAppIcon } from "./icons";

// Each word opens the Work page filtered to that service.
const TAGLINE = [
  ["Brand", "Brand Identity Design"],
  ["Web", "Website Design"],
  ["Creative", "Content Creation"],
];

const ICONS = [
  ["linkedin", "LinkedIn", LinkedInIcon],
  ["instagram", "Instagram", InstagramIcon],
  ["whatsapp", "WhatsApp", WhatsAppIcon],
];

/** A rounded arrow pointing up; CSS turns it. */
function TurnArrow() {
  return (
    <svg className="ft-arrow" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13 19V7.83l4.88 4.88c.39.39 1.03.39 1.42 0 .39-.39.39-1.02 0-1.41l-6.59-6.59c-.39-.39-1.02-.39-1.41 0l-6.6 6.58c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0L11 7.83V19c0 .55.45 1 1 1s1-.45 1-1z" />
    </svg>
  );
}

/** The big letters at the foot of the page, drifting up into place as you reach the bottom. */
function GiantLetters() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const image = ref.current;
    const box = image.parentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      const progress = Math.min(1, Math.max(0, left / window.innerHeight));
      image.style.translate = `0 ${progress * box.offsetHeight * 0.25}px`;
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
    <div className="ft-giant">
      <img ref={ref} src="/blue-logo.png" alt="" />
    </div>
  );
}

/** Client list and "Know More" links (home and project pages), then the footer. */
export default function SiteFooter() {
  const pathname = usePathname();
  const showTail = pathname === "/" || pathname.startsWith("/work/");

  return (
    <>
      {showTail && (
        <div id="tail" className="ft">
          <section className="ft-people">
            <h2 className="ft-title ft-reveal ft-left">People we’ve made things for:</h2>
            <p className="ft-mono ft-reveal">
              Over the years we have had the privilege to work with many great people and companies
              in both design and photography.
            </p>
            <LogoMarquee />
          </section>

          <div className="ft-cols">
            <section className="ft-col ft-reveal ft-left">
              <div>
                <h2 className="ft-sub">BAW © 2026</h2>
                <p className="ft-mono">
                  Working with brands ready to break the mould. If you’re bored of blending in drop
                  us a line and let’s bring your brand to life.
                </p>
              </div>
              <span className="ft-plus" aria-hidden="true" />
            </section>

            <nav className="ft-col ft-reveal ft-right" aria-label="Know more">
              <div>
                <h2 className="ft-sub">Know More:</h2>
                {["Work", "About", "Contact"].map((label) => (
                  <Link key={label} className="ft-link" href={`/${label.toLowerCase()}`}>
                    <span>{label}</span>
                    <TurnArrow />
                  </Link>
                ))}
              </div>
              <span className="ft-plus" aria-hidden="true" />
            </nav>
          </div>
        </div>
      )}

      <footer id="footer" className="ft">
        <div className="ft-bar ft-reveal">
          <div className="ft-reach">
            {pathname !== "/contact" && (
              <p>
                Contact Us:
                <br />
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <br />
                <a href={PHONE.href}>{PHONE.label}</a>
              </p>
            )}
            <p className="ft-tagline">
              <TurnArrow />{" "}
              {TAGLINE.map(([word, service], i) => (
                <Fragment key={word}>
                  {i > 0 && " /"}
                  <Link href={{ pathname: "/work", query: { service } }} title={service}>
                    {word}
                  </Link>
                </Fragment>
              ))}
            </p>
          </div>
          <div className="ft-social">
            {ICONS.map(([key, label, Icon]) => (
              <a key={key} href={SOCIAL[key]} aria-label={label} rel="noopener noreferrer" target="_blank">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="ft-wordmark ft-reveal">
          <StudioWordmark />
        </div>

        <GiantLetters />

        <div className="ft-end">
          <span className="amp" />
          <p>Created by BAW-STUDIO</p>
        </div>
      </footer>
    </>
  );
}
