"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL, PHONE } from "@/lib/site";
import { Arrow } from "./icons";

const NEEDS = [
  ["Brand Identity Design", "Brand Identity"],
  ["Website Design", "Website"],
  ["Packaging Design", "Packaging"],
  ["Content Creation", "Content"],
  ["Social Media Management", "Social Media"],
  ["Production", "Production"],
  ["Product Imagery", "Product Imagery"],
  ["Something else", "Something else"],
];

const STEPS = [
  "Tell us about your brand and what you need.",
  "We reply by email to talk it through.",
  "We plan the work and share a quote.",
];

const MANUAL_COPY = "Press Ctrl/Cmd + C to copy";

function useToast() {
  const [toast, setToast] = useState({ text: "", show: false });
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const notify = (text) => {
    setToast({ text, show: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast({ text, show: false }), 2200);
  };
  return [toast, notify];
}

/** Email panel and the short brief form, which prepares an email rather than sending one. */
export default function ContactGrid() {
  const [chosen, setChosen] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);
  const [toast, notify] = useToast();
  const outputRef = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => {
    if (message) resultRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [message]);

  async function copy(text, done, field) {
    try {
      await navigator.clipboard.writeText(text);
      notify(done);
    } catch {
      // Older browsers, or clipboard access refused.
      const area = field ?? document.body.appendChild(document.createElement("textarea"));
      if (!field) {
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
      }
      area.select();
      area.setSelectionRange(0, 99999);
      notify(document.execCommand("copy") ? done : MANUAL_COPY);
      if (!field) area.remove();
    }
  }

  const toggle = (value) =>
    setChosen((list) =>
      list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
    );

  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const [name, email, msg] = ["name", "email", "msg"].map((key) => data.get(key).trim());
    const problem = !name
      ? "Please add your name."
      : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
        ? "Please add a valid email."
        : !msg
          ? "Please tell us a little about your brand."
          : "";
    setError(problem);
    if (problem) return setMessage(null);

    const interests = chosen.length ? `I'm interested in: ${chosen.join(", ")}\n\n` : "";
    const body = `Hi BAW Studio,\n\n${msg}\n\n${interests} ${name}\n${email}`;
    const subject = `New project enquiry from ${name}`;
    setMessage({
      body,
      href: `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    });
  }

  return (
    <>
      <section className="contact-grid">
        <div className="wrap cg">
          <div className="cg-left">
            <p className="label">Email us:</p>
            <a className="bigmail" href={`mailto:${EMAIL}`}>
              {EMAIL}
              <Arrow />
            </a>
            <div className="btnrow">
              <button className="btn" type="button" onClick={() => copy(EMAIL, "Email copied")}>
                Copy email
              </button>
              <a className="btn ghost" href={`mailto:${EMAIL}`}>
                Open email app
              </a>
            </div>
            <div className="phone">
              <p className="label">Call us:</p>
              <a className="bigmail" href={PHONE.href}>
                {PHONE.label}
                <Arrow />
              </a>
            </div>
            <div className="next">
              <p className="label">How it works:</p>
              <ol>
                {STEPS.map((step, i) => (
                  <li key={step}>
                    <b>{String(i + 1).padStart(2, "0")}</b>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <form className="cg-right" noValidate onSubmit={submit}>
            <p className="formhead">Or send us a short brief</p>
            <div className="two">
              <label>
                <span className="n">01</span>Your name
                <input name="name" autoComplete="name" required placeholder="Your name" />
              </label>
              <label>
                <span className="n">02</span>Your email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@brand.com"
                />
              </label>
            </div>
            <fieldset>
              <legend>
                <span className="n">03</span>What do you need?
              </legend>
              <div className="chips">
                {NEEDS.map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    className="chip"
                    aria-pressed={chosen.includes(value)}
                    onClick={() => toggle(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <label>
              <span className="n">04</span>Tell us about your brand
              <textarea
                name="msg"
                rows={4}
                required
                placeholder="What does your brand do, and what should we make together?"
              />
            </label>
            <p className="err" role="alert" hidden={!error}>
              {error}
            </p>
            <button className="btn solid send" type="submit">
              Prepare my message
              <span className="swap" aria-hidden="true">
                <Arrow />
                <Arrow />
              </span>
            </button>
            <div className="result" ref={resultRef} hidden={!message}>
              <p className="mono small">
                Nothing has been sent yet. Open this in your email app, or copy it.
              </p>
              <textarea ref={outputRef} readOnly rows={8} value={message?.body ?? ""} />
              <div className="btnrow">
                <a className="btn solid" href={message?.href ?? `mailto:${EMAIL}`}>
                  Open in email app
                </a>
                <button
                  className="btn"
                  type="button"
                  onClick={() => copy(message.body, "Message copied", outputRef.current)}
                >
                  Copy message
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
      <div className={toast.show ? "toast show" : "toast"} role="status">
        {toast.text}
      </div>
    </>
  );
}
