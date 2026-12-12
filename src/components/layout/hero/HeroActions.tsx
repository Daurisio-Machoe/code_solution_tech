
import { motion } from "framer-motion";
import { heroItemVariants } from '@/sections/hero/heroVariants'

const HeroActions = () => {
  return (
    <motion.div
      variants={heroItemVariants}
      className="
        mt-6 flex w-full flex-wrap
        items-center gap-3
        sm:mt-7 sm:w-auto
      "
    >
      {/* Primary Action */}
      <a
        href="#servicos"
        className="
          group inline-flex min-h-11
          items-center justify-center gap-2.5
          rounded-xl sm:rounded-full
          bg-primary px-5 py-3

          text-xs font-semibold text-white
          sm:text-[13px]

          shadow-[0_7px_24px_rgba(8,123,250,0.22)]

          transition-all duration-300
          hover:-translate-y-1
          hover:bg-primary-hover
          hover:shadow-[0_10px_30px_rgba(8,123,250,0.35)]

          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-accent
        "
      >
        Conheça os nossos serviços

        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="
            transition-transform duration-300
            group-hover:translate-x-1
          "
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </a>

      {/* Secondary Action */}
      <a
        href="#projectos"
        className="
          group inline-flex min-h-11
          items-center justify-center gap-2
          rounded-xl sm:rounded-full
          border border-muted/50
          px-4 py-2.5

          text-xs font-medium
          text-foreground sm:text-[13px]

          transition-all duration-300
          hover:border-accent
          hover:bg-surface
          hover:text-accent

          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-accent
        "
      >
        <span
          className="
            flex h-6 w-6 items-center
            justify-center rounded-full
            border border-current
          "
        >
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 5v14l11-7L8 5Z" />
          </svg>
        </span>

        Ver projectos
      </a>
    </motion.div>
  );
};

export default HeroActions;
