"use client";

import { Fragment, useEffect, useRef, useState } from "react";

/** The home headline beside a large arrow, revealed when it scrolls into view. */
export default function Headline({ lines }) {
  const ref = useRef(null);
  const [go, setGo] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setGo(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  let index = 0; // counts letters across all lines, to stagger them

  return (
    <div ref={ref} className={go ? "headline go" : "headline"}>
      <div className="headline-arrow" aria-hidden="true">
        <div className="headline-clip">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M13 19V7.83l4.88 4.88c.39.39 1.03.39 1.42 0 .39-.39.39-1.02 0-1.41l-6.59-6.59c-.39-.39-1.02-.39-1.41 0l-6.6 6.58c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0L11 7.83V19c0 .55.45 1 1 1s1-.45 1-1z" />
          </svg>
        </div>
      </div>
      <div className="headline-main">
        <span className="amp" />
        <span className="amp" />
        <span className="amp" />
        <span className="amp" />
        <h1 aria-label={lines.join(" ")}>
          {lines.map((line) => (
            <span key={line} className="line" aria-hidden="true">
              {line.split(" ").map((word, w) => (
                <Fragment key={w}>
                  <span className="word">
                    {[...word].map((char, c) => (
                      <span key={c} className="letter" style={{ animationDelay: `${index++ * 18}ms` }}>
                        {char}
                      </span>
                    ))}
                  </span>{" "}
                </Fragment>
              ))}
            </span>
          ))}
        </h1>
      </div>
    </div>
  );
}
