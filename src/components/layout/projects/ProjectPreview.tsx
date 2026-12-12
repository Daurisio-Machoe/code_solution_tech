
import type { Project } from "@/data/projects";

interface ProjectPreviewProps {
  project: Project;
}

const ProjectPreview = ({
  project,
}: ProjectPreviewProps) => {
  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* Project Screenshot */}
      <img
        src={project.image}
        alt={`Captura de ecrã do projecto ${project.title}`}
        loading="lazy"
        decoding="async"
        className="
          h-full w-full
          object-cover object-top

          transition-transform
          duration-700 ease-out

          group-hover:scale-105
        "
      />

      {/* Dark Gradient Overlay */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0

          bg-gradient-to-t
          from-[#061329]
          via-[#061329]/75
          to-[#061329]/5
        "
      />

    </div>
  );
};

export default ProjectPreview;