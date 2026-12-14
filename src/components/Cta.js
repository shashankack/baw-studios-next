import Link from "next/link";
import { Arrow } from "./icons";

export default function Cta({ statement, label }) {
  return (
    <section className="cta">
      <div className="wrap">
        <p className="statement small">{statement}</p>
        <Link className="cta-btn" href="/contact">
          <span className="cta-text">{label}</span>
          <span className="cta-dot">
            <span className="swap">
              <Arrow />
              <Arrow />
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}
