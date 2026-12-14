import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import Headline from "@/components/Headline";
import Quote from "@/components/Quote";
import { focusStyle, imgSrc } from "@/components/ProjectCard";
import { Arrow } from "@/components/icons";
import { getProject } from "@/lib/projects";
import { SERVICES } from "@/lib/site";
import CardStack from "@/components/CardStack";

const HIGHLIGHTS = [
  "5am-adidas-x-lionel-messi",
  "5am-virat-kohli",
  "5am-g-shock-x-shubman-gill",
  "5am-adidas-x-indian-cricket-team",
];

export default function HomePage() {
  return (
    <div className="view active">
      <HeroVideo />
      <Headline lines={["Building brands for", "those who are bored", "of blending in."]} />

      <section className="work" id="highlights">
        <div className="wrap">
          <div className="work-head">
            <h2 className="h-label">
              Work –<br />
              Highlights
            </h2>
            <Link className="spin-cta" href="/work">
              View our Work <span className="swap">
                <Arrow />
                <Arrow />
              </span>
            </Link>
          </div>
          <CardStack>
            {HIGHLIGHTS.map((slug) => {
              const project = getProject(slug);
              return (
                <Link key={slug} className="hl5" href={`/work/${slug}`}>
                  <figure data-name={project.client}>
                    <img
                      src={imgSrc(project.hero.src)}
                      alt={project.client}
                      style={focusStyle(project.focus)}
                      loading="lazy"
                    />
                  </figure>
                </Link>
              );
            })}
          </CardStack>
        </div>
      </section>

      <section className="clients">
        <div className="wrap">
          <div className="intro">
            <p className="label">Our Clients:</p>
            <p className="statement">
              We partner with companies ready to break the mould, own their identity, and never
              blend in.
            </p>
          </div>
          <p className="label">Services:</p>
          <div className="list">
            {SERVICES.map((service) => (
              <Link key={service} className="row" href={{ pathname: "/work", query: { service } }}>
                <span>{service}</span>
                <Arrow />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Quote />
    </div>
  );
}
