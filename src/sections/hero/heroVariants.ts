
import type { Variants } from "framer-motion";

// Container animation
export const heroContainerVariants: Variants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.15,
    },
  },
};

// Individual elements animation
export const heroItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

// Laptop entrance animation
export const heroVisualVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 40,
    scale: 0.96,
  },

  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      delay: 0.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};
