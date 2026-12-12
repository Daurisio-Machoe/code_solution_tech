
import { motion } from "framer-motion";

import HeroBadge from "@/components/layout/hero/HeroBadge";
import HeroTitle from "@/components/layout/hero/HeroTitle";
import HeroDescription from "@/components/layout/hero/HeroDescription";
import HeroActions from "@/components/layout/hero/HeroActions";

import {
  heroContainerVariants,
} from "@/sections/hero/heroVariants";

const HeroContent = () => {
  return (
    <motion.div
      variants={heroContainerVariants}
      initial="hidden"
      animate="visible"
      className="
        relative z-10
        flex max-w-[600px]
        flex-col items-start
      "
    >
      <HeroBadge />

      <HeroTitle />

      <HeroDescription />

      <HeroActions />
    </motion.div>
  );
};

export default HeroContent;
