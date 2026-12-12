
import { motion } from "framer-motion";

import type { Skill } from "@/data/skills";

import {
  skillCardVariants,
} from "@/sections/skills/skillsVariants";

interface SkillCardProps {
  skill: Skill;
}

const SkillCard = ({ skill }: SkillCardProps) => {
  const Icon = skill.icon;

  return (
    <motion.article
      variants={skillCardVariants}
      className="
        group flex min-h-[84px]
        flex-col items-center justify-center
        gap-2

        rounded-xl
        border border-white/[0.04]
        bg-surface

        px-2 py-3

        shadow-[0_8px_24px_rgba(0,0,0,0.12)]

        transition-all duration-300

        hover:-translate-y-1
        hover:border-primary/50
        hover:bg-surface-hover
        hover:shadow-[0_10px_30px_rgba(8,123,250,0.12)]

        sm:min-h-[84px]
      "
    >
      {/* Technology Icon */}
      <div
        className="
          flex h-9 w-9
          items-center justify-center
        "
      >
        <Icon
          aria-hidden="true"
          className="
            text-[32px]
            transition-transform duration-300
            group-hover:scale-110
          "
          style={{
            color: skill.color,
          }}
        />
      </div>

      {/* Technology Name */}
      <h3
        className="
          text-center
          text-[12px] font-medium
          tracking-tight
          text-foreground

          transition-colors duration-300
          group-hover:text-accent

          sm:text-xs
        "
      >
        {skill.name}
      </h3>

    </motion.article>
  );
};

export default SkillCard;