
import { motion } from "framer-motion";

import {
  founderImageVariants,
} from "@/sections/about/aboutVariants";

const FounderVisual = () => {
  return (
    <motion.div
      variants={founderImageVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.25,
      }}
      className="
        relative isolate
        mx-auto flex w-full
        max-w-[360px]
        items-end justify-center

        h-[300px]

        sm:h-[350px]

        lg:mx-0
        lg:h-[360px]
        lg:max-w-none
      "
    >
      {/* Background Glow */}
      <div
        className="
          pointer-events-none absolute
          bottom-0 left-1/2 -z-10

          h-48 w-48
          -translate-x-1/2

          rounded-full
          bg-primary/25
          blur-[75px]
        "
      />

      {/* Decorative Geometric Shapes */}
      <div
        className="
          pointer-events-none absolute
          bottom-10 left-[8%] -z-10

          h-44 w-14
          rotate-[42deg]

          rounded-full
          bg-gradient-to-b
          from-primary to-blue-950

          opacity-80
        "
      />

      <div
        className="
          pointer-events-none absolute
          bottom-16 right-[8%] -z-10

          h-48 w-14
          -rotate-[42deg]

          rounded-full
          bg-gradient-to-b
          from-accent via-primary to-blue-950

          opacity-80
        "
      />

      <div
        className="
          pointer-events-none absolute
          bottom-0 left-[20%] -z-10
          h-24 w-24
          rounded-full
          bg-primary/20
          blur-3xl
        "
      />

      {/* Founder Image */}
      <img
        src="/images/founder/founder.png"
        alt="Daurisio Machoe, fundador da CodeSolution Tech"
        loading="lazy"
        decoding="async"
        className="
          relative z-10

          h-full w-full
          object-contain
          object-bottom

          transition-transform
          duration-500

          hover:scale-[1.02]
        "
      />

    </motion.div>
  );
};

export default FounderVisual;
