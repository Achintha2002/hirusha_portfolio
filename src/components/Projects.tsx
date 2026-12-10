import { getProjects } from "@/lib/github";
import SectionHeading from "./SectionHeading";
import ProjectGrid from "./ProjectGrid";

export default async function Projects() {
  const projects = await getProjects();
  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
      <SectionHeading title="Selected projects" subtitle="A hand-picked set of projects from my GitHub." />
      <ProjectGrid projects={projects} />
    </section>
  );
}
