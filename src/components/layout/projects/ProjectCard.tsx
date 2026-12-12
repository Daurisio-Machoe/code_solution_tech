
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

import type { Project } from "@/data/projects";

import ProjectPreview from "./ProjectPreview";

import {
  projectCardVariants,
} from "@/sections/projects/projectsVariants";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({
  project,
}: ProjectCardProps) => {
  return (
    <motion.article
      variants={projectCardVariants}
      className="
        group relative isolate
        flex min-h-[270px]
        flex-col justify-end
        overflow-hidden

        rounded-xl
        border border-border
        bg-surface

        transition-all duration-300

        hover:-translate-y-1
        hover:border-primary/60

        hover:shadow-[0_15px_35px_rgba(8,123,250,0.12)]

        sm:min-h-[290px]
        lg:min-h-[305px]
      "
    >

      {/* Project Image */}
      <ProjectPreview project={project} />

      {/* Project Information */}
      <div
        className="
          relative z-10
          flex flex-col items-start
          p-4 sm:p-[18px]
        "
      >

        {/* Category Badge */}
        <span
          className="
            mb-2
            inline-flex items-center

            rounded-xl
            bg-primary
            px-2.5 py-1
            opacity-90
            text-[12px]
            font-semibold
            text-white
          "
        >
          {project.category}
        </span>

        {/* Project Title */}
        <h3
          className="
            font-display
            text-xl
            font-bold
            tracking-tight
            text-foreground

            transition-colors duration-300
            group-hover:text-accent

            sm:text-2xl
          "
        >
          {project.title}
        </h3>

        {/* Project Description */}
        <p
          className="
            mt-1.5 max-w-[320px] text-[16px] leading-[1.5] text-white/85 sm:text-[14px]
          "
        >
          {project.description}
        </p>

        {/* Project Link */}
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visitar ${project.title}, abre numa nova janela`}
          className="
            group/link
            mt-3

            inline-flex
            items-center
            gap-1.5

            text-[11px]
            font-semibold
            text-accent

            transition-colors duration-300

            hover:text-white

            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-accent
            focus-visible:ring-offset-2
            focus-visible:ring-offset-background
          "
        >
          Ver projecto

          <FiArrowUpRight
            className="
              text-sm

              transition-transform
              duration-300

              group-hover/link:-translate-y-0.5
              group-hover/link:translate-x-0.5
            "
          />
        </a>

      </div>

    </motion.article>
  );
};

export default ProjectCard;