
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const ProjectsHeader = () => {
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
      className="
        mb-6
        flex flex-col
        items-start justify-between
        gap-4

        sm:flex-row sm:items-center
      "
    >

      {/* Title */}
      <div>
        <span
          className="
            mb-2 block
            h-[2px] w-12
            rounded-full bg-accent
          "
        />

        <h2
          id="projects-title"
          className="
            font-display
            text-2xl font-bold
            tracking-tight
            text-foreground

            sm:text-[3xl]
          "
        >
          Projectos em Destaque
        </h2>

        <p
          className="
            mt-1
            text-[15px]
            leading-relaxed
            text-muted

            sm:text-[16px]
          "
        >
          Alguns dos nossos trabalhos mais recentes.
        </p>
      </div>

      {/* CTA Button */}
      <a
        href="#contacto"
        className="
          group inline-flex
          h-9 items-center
          justify-center gap-2

          rounded-full
          border border-primary/70
          px-4

          text-[12px]
          font-medium
          text-foreground

          transition-all duration-300

          hover:border-accent
          hover:bg-primary/10
          hover:text-accent
        "
      >
        Falar sobre um projecto

        <FiArrowRight
          className="
            text-sm
            transition-transform duration-300
            group-hover:translate-x-1
          "
        />
      </a>

    </motion.div>
  );
};

export default ProjectsHeader;