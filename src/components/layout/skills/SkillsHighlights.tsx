
import { motion } from "framer-motion";

import { skillsBenefits } from "@/data/skillsBenefits";

import SkillBenefitCard from "./SkillBenefitCard";

import {
  skillsHighlightsVariants,
} from "@/sections/skills/skillsVariants";

const SkillsHighlights = () => {
  return (
    <div className="mt-12">

      {/* Benefits Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{
          once: true,
          amount: 0.4,
        }}
        transition={{
          duration: 0.5,
          ease: "easeOut",
        }}
        className="
          mb-6 flex flex-col
          items-start gap-2
        "
      >
        {/* Accent Line */}
        <span
          className="
            block h-[2px] w-7
            rounded-full bg-accent
          "
        />

        {/* Title */}
        <h3
          className="
            font-display
            text-xl font-bold
            tracking-tight
            text-foreground

            sm:text-2xl
          "
        >
          Tecnologia que gera{" "}
          <span className="text-primary">
            valor.
          </span>
        </h3>

        {/* Description */}
        <p
          className="
            max-w-xl
            text-[14px] leading-[1.7]
            text-muted

            sm:text-[16px]
          "
        >
          Mais do que dominar ferramentas, aplicamos
          tecnologia para criar experiências,
          resolver desafios e impulsionar negócios
          através de soluções digitais.
        </p>
      </motion.div>

      {/* Benefits Grid */}
      <motion.div
        variants={skillsHighlightsVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15,
        }}
        className="
          grid grid-cols-1
          gap-4

          sm:grid-cols-2

          xl:grid-cols-4
          xl:gap-5
        "
      >
        {skillsBenefits.map((benefit) => (
          <SkillBenefitCard
            key={benefit.id}
            benefit={benefit}
          />
        ))}
      </motion.div>

    </div>
  );
};

export default SkillsHighlights;
