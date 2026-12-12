
import { motion } from "framer-motion";

import type { SkillBenefit } from "../data/skillsBenefits";

import {
  skillBenefitCardVariants,
} from "@/sections/skills/skillsVariants";

interface SkillBenefitCardProps {
  benefit: SkillBenefit;
}

const SkillBenefitCard = ({
  benefit,
}: SkillBenefitCardProps) => {
  const Icon = benefit.icon;

  return (
    <motion.article
      variants={skillBenefitCardVariants}
      className="
        group relative flex h-full
        min-h-[190px] flex-col

        overflow-hidden
        rounded-xl

        border border-border
        bg-surface

        p-5

        transition-all duration-300

        hover:-translate-y-1
        hover:border-primary/50
        hover:bg-surface-hover

        hover:shadow-[0_12px_30px_rgba(8,123,250,0.10)]

        sm:min-h-[200px]
        lg:p-5
      "
    >
      {/* Subtle Background Glow */}
      <div
        className="
          pointer-events-none
          absolute -right-10 -top-10

          h-28 w-28 rounded-full
          bg-primary/5 blur-3xl

          transition-all duration-500

          group-hover:bg-primary/15
        "
      />

      {/* Icon */}
      <div
        className="
          relative z-10
          mb-5 flex h-11 w-11

          items-center justify-center
          rounded-xl

          border border-primary/15
          bg-[#0A2A50]

          transition-all duration-300

          group-hover:border-primary/40
          group-hover:bg-primary/15
        "
      >
        <Icon
          aria-hidden="true"
          className="
            text-[23px]
            text-accent

            transition-transform duration-300
            group-hover:scale-110
          "
        />
      </div>

      {/* Title */}
      <h3
        className="
          relative z-10

          font-display
          text-[15px] font-semibold
          leading-snug

          text-foreground

          transition-colors duration-300
          group-hover:text-accent

          sm:text-[16px]
        "
      >
        {benefit.title}
      </h3>

      {/* Description */}
      <p
        className="
          relative z-10

          mt-2
          text-[15px]
          leading-[1.7]

          text-muted

          sm:text-[15px]
        "
      >
        {benefit.description}
      </p>

      {/* Bottom Accent */}
      <span
        className="
          absolute bottom-0 left-5
          h-[2px] w-0

          rounded-full bg-primary

          transition-all duration-500

          group-hover:w-12
        "
      />

    </motion.article>
  );
};

export default SkillBenefitCard;
