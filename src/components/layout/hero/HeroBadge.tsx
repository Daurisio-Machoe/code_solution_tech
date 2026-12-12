
import { motion } from "framer-motion";
import { heroItemVariants } from "@/sections/hero/heroVariants";

const HeroBadge = () => {
  return (
    <motion.div
      variants={heroItemVariants}
      className="
        inline-flex items-center gap-2
        rounded-full
        border border-primary/15
        bg-surface/80
        px-3 py-1.5

        text-[11px] font-medium
        tracking-wide text-accent

        sm:text-xs
      "
    >
      {/* Badge Icon */}
      <span
        className="
          flex h-[17px] w-[17px]
          items-center justify-center
          rounded-full bg-primary/20
        "
      >
        <svg
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
      </span>

      <span className='text-[12px]'>Inovação</span>

      <span className="text-primary">•</span>

      <span className='text-[12px]'>Tecnologia</span>

      <span className="text-primary">•</span>

      <span className='text-[12px]'>Impacto</span>
    </motion.div>
  );
};

export default HeroBadge;
