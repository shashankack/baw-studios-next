import Link from "next/link";
import { Arrow } from "@/components/icons";

export const metadata = { title: "Page not found" };

function Swap() {
  return (
    <span className="swap">
      <Arrow />
      <Arrow />
    </span>
  );
}

export default function NotFound() {
  return (
    <div className="view active">
      <section className="nf">
        <div className="nf-copy">
          <p className="nf-kicker">Error / 404</p>
          <h1>This page broke the mould and disappeared.</h1>
          <p className="nf-text">
            The page you asked for does not exist or has moved. Let’s get you back to something
            worth looking at.
          </p>
          <div className="nf-actions">
            <Link className="cta-btn" href="/">
              <span className="cta-text">Back home</span>
              <span className="cta-dot">
                <Swap />
              </span>
            </Link>
            <Link className="spin-cta" href="/work">
              View our Work <Swap />
            </Link>
          </div>
        </div>

        <p className="nf-code" role="img" aria-label="404">
          <span aria-hidden="true">4</span>
          <span className="amp" aria-hidden="true" />
          <span aria-hidden="true">4</span>
        </p>
      </section>
    </div>
  );
}
