
import { motion } from "framer-motion";

const ServicesIntro = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.4,
      }}
      transition={{
        duration: 0.55,
        ease: "easeOut",
      }}
      className="
        flex flex-col items-start
        max-w-[300px]
  
      "
    >
      {/* Accent Line */}
      <span
        className="
          mb-3 block h-[2px] w-12
          rounded-full bg-accent
        "
      />

      {/* Section Title */}
      <h2
        id="services-title"
        className="
          font-display
          text-[25px] font-bold
          leading-[1.05]
          tracking-tight
          text-foreground

          sm:text-[27px]
        "
      >
        <span className="block text-3xl">
          Os nossos
        </span>

        <span className="block text-3xl text-primary">
          Serviços
        </span>
      </h2>

      {/* Description */}
      <p
        className="
          mt-3 max-w-[270px]
           leading-[1.6]
          text-muted
          sm:text-[14px]
          text-[16px]
        "
      >
        Oferecemos serviços de desenvolvimento web
        e soluções digitais personalizadas para
        atender às suas necessidades.
      </p>

      {/* Learn More Button */}
      <a
        href="#contacto"
        className="
          group mt-5 inline-flex
          min-h-[35px] items-center
          justify-center gap-2

          rounded-full
          bg-primary px-4 py-2

          text-[11px] font-semibold
          text-white

          shadow-[0_5px_18px_rgba(8,123,250,0.20)]

          transition-all duration-300

          hover:-translate-y-0.5
          hover:bg-primary-hover
          hover:shadow-[0_7px_22px_rgba(8,123,250,0.35)]

          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-accent
        "
      >
        Saber mais

        <svg
          width="14"
          height="14"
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
    </motion.div>
  );
};

export default ServicesIntro;
