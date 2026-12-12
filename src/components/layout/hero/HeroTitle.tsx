
import { motion } from "framer-motion";
import { heroItemVariants } from "@/sections/hero/heroVariants";

const HeroTitle = () => {
  return (
    <motion.h1
      id="hero-title"
      variants={heroItemVariants}
      className="
        mt-6
        font-display
        text-[clamp(2.25rem,4.2vw,3.25rem)]
        font-bold
        leading-[1.04]
        tracking-tight
        text-foreground
      "
    >
      <span className="block">
        Transformamos
      </span>

      <span className="block">
        ideias em{" "}
        <span
          className="
            bg-gradient-to-r
            from-primary via-[#168FFF] to-accent
            bg-clip-text text-transparent
          "
        >
          soluções
        </span>
      </span>

      <span
        className="
          block
          bg-gradient-to-r
          from-primary to-accent
          bg-clip-text text-transparent
        "
      >
        digitais.
      </span>
    </motion.h1>
  );
};

export default HeroTitle;
