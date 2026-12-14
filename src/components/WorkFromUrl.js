"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { SERVICES } from "@/lib/site";
import WorkBrowser from "./WorkBrowser";

/** Reports the ?service= filter. Renders nothing, so it can load late without touching the page. */
function ServiceFromUrl({ onChange }) {
  const requested = useSearchParams().get("service");
  const service = SERVICES.includes(requested) ? requested : null;

  useEffect(() => onChange(service), [service, onChange]);

  return null;
}

export default function WorkFromUrl({ cards }) {
  const [service, setService] = useState(null);

  // The grid stays outside Suspense: a part that hydrates late would already have been
  // changed by the reveal-on-scroll effects, and React reports that as a mismatch.
  return (
    <>
      <Suspense fallback={null}>
        <ServiceFromUrl onChange={setService} />
      </Suspense>
      <WorkBrowser cards={cards} service={service} />
    </>
  );
}
