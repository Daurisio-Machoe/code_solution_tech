
import { motion } from "framer-motion";

import { companyValues } from "@/data/values";

import {
  aboutContainerVariants,
  aboutItemVariants,
} from "@/sections/about/aboutVariants";

const AboutValues = () => {
  return (
    <motion.div
      variants={aboutContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.25,
      }}
      className="
        grid w-full
        grid-cols-1
        gap-5

        sm:grid-cols-2

        lg:grid-cols-1
        lg:gap-5

        lg:border-l
        lg:border-border
        lg:pl-6
      "
    >
      {companyValues.map((value) => {
        const Icon = value.icon;

        return (
          <motion.div
            key={value.id}
            variants={aboutItemVariants}
            className="
              group flex
              items-center gap-3
              shadow-sm shadow-accent/50
            "
          >

            {/* Value Icon */}
            <div
              className="
                flex h-9 w-9
                shrink-0
                items-center justify-center
              "
            >
              <Icon
                aria-hidden="true"
                className="
                  text-[22px]
                  text-accent

                  transition-all duration-300

                  group-hover:scale-110
                  group-hover:text-primary
                "
              />
            </div>

            {/* Value Title */}
            <h3
              className="
                text-[13px]
                font-medium
                leading-relaxed
                text-foreground

                transition-colors duration-300
                group-hover:text-accent

                sm:text-[14px]
              "
            >
              {value.title}
            </h3>

          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default AboutValues;
