import projects from "@/data/projects.json";
import workOrder from "@/data/work-order.json";

export { projects };

const bySlug = new Map(projects.map((p) => [p.slug, p]));

export const getProject = (slug) => bySlug.get(slug);

// Only what a card needs, so the full project text is not sent to the browser.
export function toCard(p) {
  const tags = p.tags;
  const text = `${p.kind} ${tags.join(" ")}`;
  const services = {
    "Brand Identity Design":
      tags.includes("Brand Identity") || (p.cat === "branding" && /brand/i.test(p.kind)),
    "Website Design": /web/i.test(text),
    "Packaging Design": /packag/i.test(text),
    "Content Creation":
      p.cat === "imagery" || p.cat === "production" || tags.includes("Social Media"),
    "Social Media Management": tags.includes("Social Media"),
  };
  return {
    slug: p.slug,
    client: p.client,
    kind: p.kind,
    cat: p.cat,
    sub: p.sub ?? null,
    img: p.thumb || p.hero.src,
    width: p.thumb ? p.tw : p.hero.w,
    height: p.thumb ? p.th : p.hero.h,
    focus: p.focus ?? null,
    services: Object.keys(services).filter((name) => services[name]),
  };
}

export const workCards = () => workOrder.map((slug) => toCard(getProject(slug)));

/** The two projects that follow this one within the same group. */
export function relatedProjects(project) {
  let same = projects.filter(
    (q) => q.cat === project.cat && (project.cat !== "production" || q.sub === project.sub),
  );
  if (same.length < 3) same = projects.filter((q) => q.cat === project.cat);
  const k = same.indexOf(project);
  return [same[(k + 1) % same.length], same[(k + 2) % same.length]];
}
