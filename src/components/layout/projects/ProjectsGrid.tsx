
import { motion } from "framer-motion";

import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

import {
  projectsGridVariants,
} from "@/sections/projects/projectsVariants";

const ProjectsGrid = () => {
  return (
    <motion.div
      variants={projectsGridVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.15,
      }}
      className="
        grid w-full
        grid-cols-1 gap-5

        sm:grid-cols-2

        lg:grid-cols-3
        lg:gap-5
      "
    >
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
        />
      ))}
    </motion.div>
  );
};

export default ProjectsGrid;