
import ProjectsHeader from "@/components/layout/projects/ProjectsHeader";
import ProjectsGrid from "@/components/layout/projects/ProjectsGrid";

const Projects = () => {
  return (
    <section
      id="projectos"
      aria-labelledby="projects-title"
      className="
        relative w-full
        border-b border-border/50
        bg-background
      "
    >
      <div
        className="
          mx-auto
          max-w-[1440px]

          px-5 py-10

          sm:px-8 sm:py-12

          lg:px-11 lg:py-10
        "
      >
        <ProjectsHeader />

        <ProjectsGrid />

      </div>
    </section>
  );
};

export default Projects;