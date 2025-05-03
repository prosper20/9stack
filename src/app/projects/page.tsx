import { Hero } from "@/components/Hero";
import { ProjectsGrid } from "@/components/ProjectsGrid";


export default function ProjectsPage() {
  return (
    <>
      <Hero title="Our Real Projects" image="/images/projects-hero.jpg" align="left" />
      <ProjectsGrid />
    </>
  )
}
