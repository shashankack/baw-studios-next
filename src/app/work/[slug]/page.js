import Link from "next/link";
import { redirect } from "next/navigation";
import { ProjectCard, imgSrc } from "@/components/ProjectCard";
import { Arrow } from "@/components/icons";
import { getProject, projects, relatedProjects, toCard } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const project = getProject((await params).slug);
  return project ? { title: project.client, description: project.lead } : {};
}

function Figure({ image, alt, lazy = true }) {
  return (
    <figure className={image.w > image.h * 1.12 ? "cs-img land" : "cs-img"}>
      <img
        src={imgSrc(image.src)}
        width={image.w}
        height={image.h}
        alt={alt}
        loading={lazy ? "lazy" : undefined}
      />
    </figure>
  );
}

export default async function ProjectPage({ params }) {
  const project = getProject((await params).slug);
  if (!project) redirect("/work");

  // Production shoots show the main image in the same two-column grid as the rest.
  const isProduction = project.cat === "production";
  const hero = <Figure image={project.hero} alt={`${project.client} – main image`} lazy={false} />;
  const gallery = project.gallery.map((image) => (
    <Figure key={image.src} image={image} alt={`${project.client} – image`} />
  ));

  return (
    <div key={project.slug} className={isProduction ? "view active is5" : "view active"}>
      <section className="cs-top">
        <div className="wrap">
          <div className="cs-cols">
            <div>
              <div className="cs-client">
                <p className="k">Client:</p>
                <h1 className="v">{project.client}</h1>
              </div>
              <div className="cs-why">
                <p className="k">Why?:</p>
                <p className="v">{project.why}</p>
              </div>
            </div>
            <p className="cs-lead">{project.lead}</p>
          </div>
        </div>
      </section>

      {isProduction ? (
        <div className="wrap cs-gal">
          {hero}
          {gallery}
        </div>
      ) : (
        <div className="wrap">{hero}</div>
      )}

      <section className="cs-did">
        <span className="amp" aria-hidden="true" />
        <span className="amp" aria-hidden="true" />
        <div className="wrap cs-didgrid">
          <p className="label">What we did:</p>
          <div>
            <p className="cs-lead">
              {project.did.split("\n").map((line, i) => (
                <span key={i} className="para">
                  {line}
                </span>
              ))}
            </p>
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {!isProduction && <div className="wrap cs-gal">{gallery}</div>}

      <section className="cs-more">
        <div className="wrap">
          <div className="work-head">
            <h2 className="h-label">More Projects:</h2>
            <Link className="link" href="/work">
              Work <Arrow />
            </Link>
          </div>
          <div className="grid">
            {relatedProjects(project).map((related) => (
              <ProjectCard key={related.slug} card={toCard(related)} alt={related.client} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
