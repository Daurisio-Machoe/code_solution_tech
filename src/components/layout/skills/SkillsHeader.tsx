
import { motion } from "framer-motion";

const SkillsHeader = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.5,
      }}
      transition={{
        duration: 0.5,
        ease: "easeOut",
      }}
      className="mb-5 flex flex-col items-start"
    >
      {/* Accent Line */}
      <span
        className="
          mb-2 block h-[2px] w-12
          rounded-full bg-accent
        "
      />

      {/* Section Title */}
      <h2
        id="skills-title"
        className="
          font-display
          text-3xl font-bold
          tracking-tight
          text-foreground

          sm:text-[26px]
        "
      >
        As nossas Skills
      </h2>

      {/* Section Description */}
      <p
        className="
          mt-1 max-w-xl
          text-xs leading-relaxed
          text-muted

          sm:text-[16px]
        "
      >
        Utilizamos as melhores tecnologias para criar
        soluções de qualidade.
      </p>
    </motion.div>
  );
};

export default SkillsHeader;