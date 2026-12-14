import logos from "@/data/logos.json";

/** Endless strip of client logos: the list is rendered twice and slid by half. */
export default function LogoMarquee() {
  return (
    <div className="logos marq">
      <div className="track">
        {[0, 1].map((copy) => (
          <div className="half" key={copy} aria-hidden={copy ? true : undefined}>
            {logos.map((logo) => (
              <img
                key={logo.src}
                src={logo.src}
                alt={copy ? "" : logo.alt}
                width={logo.width}
                height={logo.height}
                style={{ "--f": logo.f }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
