import Cta from "@/components/Cta";
import LogoMarquee from "@/components/LogoMarquee";
import Quote from "@/components/Quote";

export const metadata = { title: "About" };

const SERVICES = [
  ["Brand Identity Design", "Logos, systems and the rules that keep a brand consistent."],
  ["Website Design", "Sites that look like the brand and work on every screen."],
  ["Packaging Design", "Boxes, bottles and labels that stand out on the shelf."],
  ["Content Creation", "Photography and visuals for campaigns and products."],
  ["Social Media Management", "Planning and posting so the brand stays active."],
];

export default function AboutPage() {
  return (
    <div className="view active">
      <section className="page-head">
        <div className="wrap">
          <p className="label">About:</p>
          <h1 className="page-title">We build brands for the bored of blending in.</h1>
          <p className="mono">
            BAW Studio partners with companies ready to break the mould, own their identity, and
            never blend in. Design and photography, from first idea to finished brand.
          </p>
        </div>
      </section>

      <section className="clients nobt">
        <div className="wrap">
          <p className="label">What we do:</p>
          <div className="list svc">
            {SERVICES.map(([name, description]) => (
              <div className="row2" key={name}>
                <span>{name}</span>
                <em>{description}</em>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="people nobt">
        <div className="wrap">
          <h2>People we’ve made things for:</h2>
          <LogoMarquee />
        </div>
      </section>

      <Quote />
      <Cta statement="Bored of blending in? Let’s talk." label="Get in touch" />
    </div>
  );
}
