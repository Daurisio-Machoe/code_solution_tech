
import { motion } from "framer-motion";

import { services } from "@/data/services";

import ServiceCard from "./ServiceCard";

import {
  servicesGridVariants,
} from "@/sections/services/servicesVariants";

const ServicesGrid = () => {
  return (
    <motion.div
      variants={servicesGridVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
      className="
        grid w-full
        grid-cols-1 gap-4

        sm:grid-cols-2

        lg:grid-cols-3
        lg:gap-4
      "
    >
      {services.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
        />
      ))}
    </motion.div>
  );
};

export default ServicesGrid;
