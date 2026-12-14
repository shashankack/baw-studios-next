"use client";

import { useEffect } from "react";

// Keep these two lists in step with the "pre-reveal" rule at the end of globals.css.
const TEXT =
  ".work-head,.page-head .label,.page-title,.page-head .mono,.statement,.clients .label,.row,.row2,.people h2,.people .mono,.copy,.more .label,.contact,.cs-client,.cs-why,.cs-lead,.cs-did .label,.tags span,.cs-more .work-head,.bigmail,.cg-right>*,.cta .statement,.cta .cta-btn,.studio,.giantwrap,.ft-reveal";

const IMAGES = ".grid figure,.cs-img";
// Images revealed once on this device are remembered, and appear straight away from then on.
const SEEN_KEY = "baw-revealed-images";

function readSeen() {
  try {
    return new Set(JSON.parse(localStorage.getItem(SEEN_KEY)) ?? []);
  } catch {
    return new Set(); // storage blocked or unreadable: just animate again
  }
}

function saveSeen(seen) {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify([...seen]));
  } catch {}
}

/** Fades text in as they scroll into view, including ones added by navigation. */
export default function RevealEffects() {
  useEffect(() => {
    const seen = readSeen();
    const source = (figure) => figure.querySelector("img")?.getAttribute("src");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.classList.add("in");
          if (target.classList.contains("rv-img")) {
            seen.add(source(target));
            saveSeen(seen);
          }
          observer.unobserve(target);
          setTimeout(() => (target.style.transitionDelay = ""), 1400);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    const mark = (el, className, step) => {
      if (el.dataset.fx) return;
      el.dataset.fx = "1";
      el.classList.add(className);
      el.style.transitionDelay = `${Math.min(step, 5) * 70}ms`;
      observer.observe(el);
    };
    const position = (el) => Array.prototype.indexOf.call(el.parentElement.children, el);

    const scan = () => {
      document.querySelectorAll(TEXT).forEach((el) => {
        mark(el, "rv", el.matches(".row,.row2,.tags span") ? position(el) % 6 : 0);
      });
      document.querySelectorAll(IMAGES).forEach((el) => {
        if (!seen.has(source(el))) mark(el, "rv-img", position(el) % 4);
      });
    };

    scan();
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      document.querySelectorAll("[data-fx]").forEach((el) => delete el.dataset.fx);
    };
  }, []);

  return null;
}
