
import { motion } from "framer-motion";

import type { Service } from "../data/services";

import {
  serviceCardVariants,
} from "@/sections/services/servicesVariants";

interface ServiceCardProps {
  service: Service;
}

const ServiceCard = ({
  service,
}: ServiceCardProps) => {
  const Icon = service.icon;

  return (
    <motion.article
      variants={serviceCardVariants}
      className="
        group relative flex min-h-[143px]
        flex-col items-start

        rounded-xl
        border border-white/[0.035]
        bg-surface

        p-[18px]

        transition-all duration-300

        hover:-translate-y-1
        hover:border-primary/40
        hover:bg-surface-hover

        hover:shadow-[0_12px_30px_rgba(0,0,0,0.18)]
      "
    >
      {/* Icon Container */}
      <div
        className="
          mb-3 flex h-[43px] w-[43px]
          items-center justify-center

          rounded-xl
          border border-primary/10
          bg-[#0A2A50]

          transition-all duration-300

          group-hover:border-primary/30
          group-hover:bg-primary/15
        "
      >
        <Icon
          aria-hidden="true"
          className="
            text-[29px]
            text-accent

            transition-transform duration-300
            group-hover:scale-110
          "
        />
      </div>

      {/* Service Title */}
      <h3
        className="
          font-display
          text-xl font-semibold
          leading-tight
          text-foreground

          transition-colors duration-300
          group-hover:text-accent

          sm:text-2xl        "
      >
        {service.title}
      </h3>

      {/* Service Description */}
      <p
        className="
          mt-2 max-w-[280px]
          text-[16px] leading-[1.5]
          text-muted

          sm:text-[14px]
        "
      >
        {service.description}
      </p>
    </motion.article>
  );
};

export default ServiceCard;
