
import { motion } from "framer-motion";

import {
  heroVisualVariants,
} from "@/sections/hero/heroVariants";



const HeroVisual = () => {
  return (
    <motion.div
      variants={heroVisualVariants}
      initial="hidden"
      animate="visible"
      className="
        relative flex w-full
        items-center justify-center
        lg:min-h-[400px]
      "
    >
      {/* Laptop Image */}
      <motion.img
        src="/images/hero/laptop.png"
        alt="Laptop com código de programação e tecnologias da CodeSolution Tech"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        draggable={false}
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          relative z-10
          block h-auto w-full

          max-w-[500px]
          sm:max-w-[580px]
          lg:max-w-[650px]
          xl:max-w-[700px]

          object-contain
          select-none

          drop-shadow-[0_20px_35px_rgba(0,90,255,0.12)]
        "
      />
    </motion.div>
  );
};

export default HeroVisual;
