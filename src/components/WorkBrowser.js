"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ProjectCard } from "./ProjectCard";

const CATEGORIES = [
  ["all", "All"],
  ["branding", "Branding"],
  ["imagery", "Imagery"],
  ["production", "Production"],
];

const SUBCATEGORIES = [
  "Sportswear & Lifestyle",
  "Cricket & Sports",
  "Accessories & Travel",
  "Luxury Fashion",
  "Actors & Public Figures",
  "Musicians & Artists",
  "Jewellery",
  "Food & Hospitality",
  "Beauty & Personal Care",
  "E-commerce & Retail",
];

function Chip({ active, small, onClick, children }) {
  const className = ["chip", small && "sm", active && "active"].filter(Boolean).join(" ");
  return (
    <button type="button" className={className} aria-pressed={active} onClick={onClick}>
      {children}
    </button>
  );
}

/** Heading, filters and project grid. `service` comes from the home page service links. */
export default function WorkBrowser({ cards, service = null }) {
  const router = useRouter();
  const [category, setCategory] = useState("all");
  const [sub, setSub] = useState("all");

  const pickCategory = (value) => {
    setCategory(value);
    setSub("all");
    if (service) router.replace("/work", { scroll: false });
  };

  const visible = (card) => {
    if (service) return card.services.includes(service);
    if (category !== "all" && card.cat !== category) return false;
    return !(category === "production" && sub !== "all" && card.sub !== sub);
  };

  return (
    <>
      <section className="page-head work-top">
        <div className="wrap">
          <p className="label">Work:</p>
          <h1 className="page-title">Selected work.</h1>
          <div className="chips" role="group" aria-label="Filter work">
            {CATEGORIES.map(([value, label]) => (
              <Chip
                key={value}
                active={!service && category === value}
                onClick={() => pickCategory(value)}
              >
                {label}
              </Chip>
            ))}
          </div>
          <div className="chips subchips" hidden={Boolean(service) || category !== "production"}>
            {["all", ...SUBCATEGORIES].map((value) => (
              <Chip key={value} small active={sub === value} onClick={() => setSub(value)}>
                {value === "all" ? "All Production" : value}
              </Chip>
            ))}
          </div>
          <div className="svcbar" hidden={!service}>
            <span>
              Showing: <b>{service}</b>
            </span>
            <button type="button" onClick={() => pickCategory("all")}>
              Show all work ×
            </button>
          </div>
        </div>
      </section>

      <section className="work-list">
        <div className="wrap">
          <div className="grid">
            {cards.map((card) => (
              <ProjectCard key={card.slug} card={card} hidden={!visible(card)} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
