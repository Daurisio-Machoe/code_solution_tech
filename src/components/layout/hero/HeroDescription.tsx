
import { motion } from "framer-motion";
import { heroItemVariants } from "@/sections/hero/heroVariants";

const HeroDescription = () => {
  return (
    <motion.p
      variants={heroItemVariants}
      className="
        mt-5 max-w-[470px]
        text-[16px] leading-[1.65]
        text-muted

        sm:text-[15px]
      "
    >
      A CodeSolution Tech desenvolve soluções
      tecnológicas modernas para impulsionar o seu
      negócio na era digital.
    </motion.p>
  );
};

export default HeroDescription;
