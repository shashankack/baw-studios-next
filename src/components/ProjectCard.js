import Link from "next/link";

export const imgSrc = (src) => `/${src}`;

export const focusStyle = (focus) =>
  focus ? { objectPosition: `${focus[0]}% ${focus[1]}%` } : undefined;

export function ProjectCard({ card, hidden, alt = `${card.client} – ${card.kind}` }) {
  return (
    <Link
      className="card"
      href={`/work/${card.slug}`}
      data-cat={card.cat}
      data-sub={card.sub ?? undefined}
      hidden={hidden}
    >
      <figure data-name={card.client}>
        <img
          src={imgSrc(card.img)}
          alt={alt}
          width={card.width}
          height={card.height}
          style={focusStyle(card.focus)}
          loading="lazy"
        />
      </figure>
      <span className="cap">
        <b>{card.client}</b>
        <i>{card.kind}</i>
      </span>
    </Link>
  );
}
