import Cta from "@/components/Cta";
import WorkFromUrl from "@/components/WorkFromUrl";
import { workCards } from "@/lib/projects";

export const metadata = { title: "Work" };

export default function WorkPage() {
  const cards = workCards();
  return (
    <div className="view active">
      <WorkFromUrl cards={cards} />
      <Cta statement="Got a brand that refuses to blend in?" label="Start a project" />
    </div>
  );
}
