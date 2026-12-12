
import { motion } from "framer-motion";

import { skills } from "@/data/skills";
import SkillCard from "./SkillCard";

import {
  skillsGridVariants,
} from "@/sections/skills/skillsVariants";

const SkillsGrid = () => {
  return (
    <motion.div
      variants={skillsGridVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
      className="
        grid w-full
        grid-cols-2
        gap-3

        min-[480px]:grid-cols-4

        lg:grid-cols-8
        lg:gap-4
      "
    >
      {skills.map((skill) => (
        <SkillCard
          key={skill.name}
          skill={skill}
        />
      ))}
    </motion.div>
  );
};

export default SkillsGrid;