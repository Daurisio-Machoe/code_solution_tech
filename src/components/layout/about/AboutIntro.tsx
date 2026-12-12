
import { motion } from "framer-motion";

import {
  aboutContainerVariants,
  aboutItemVariants,
} from "@/sections/about/aboutVariants";

const AboutIntro = () => {
  return (
    <motion.div
      variants={aboutContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.3,
      }}
      className="
        flex flex-col
        items-start
        w-full
      "
    >

      {/* Accent Line */}
      <motion.span
        variants={aboutItemVariants}
        className="
          mb-3 block
          h-[2px] w-12
          rounded-full bg-accent
        "
      />

      {/* Section Title */}
      <motion.h2
        id="about-title"
        variants={aboutItemVariants}
        className="
          font-display
          text-2xl font-bold
          tracking-tight
          text-foreground

          sm:text-3xl
        "
      >
        Quem Somos
      </motion.h2>

      {/* Company Description */}
      <motion.p
        variants={aboutItemVariants}
        className="
          mt-3
          text-[15px]
          leading-[1.65]
          text-muted

          sm:text-[16px]
        "
      >
        A <span className="text-white">CodeSolution Tech</span> é uma empresa focada no
        desenvolvimento de soluções digitais inovadoras,
        com o objectivo de transformar desafios em
        oportunidades através da tecnologia.
      </motion.p>

      {/* Founder Description */}
      
      <motion.p
        variants={aboutItemVariants}
        className="
          mt-3
          text-[14px]
          leading-[1.7]
          text-muted
          sm:text-[15px]
        "
      >
        <span className="font-semibold text-foreground">
          Daurisio Gabriel Malhoie
        </span>
        {" "}é fundador e promotor da CodeSolution Tech.
        Com formação em Engenharia Hidráulica Agrícola e Água Rural,
        direciona a sua visão e paixão para o desenvolvimento
        de software, programação e criação de sistemas inteligentes.
        Acredita no poder da tecnologia para transformar ideias em
        soluções digitais inovadoras, capazes de responder a desafios
        reais e gerar impacto em Moçambique e além-fronteiras.
      </motion.p>


      {/* About CTA */}
      <motion.a
        variants={aboutItemVariants}
        href="#contacto"
        className="
          group mt-5
          inline-flex min-h-[35px]
          items-center justify-center gap-2

          rounded-full
          bg-primary
          px-4 py-2

          text-[14px]
          font-medium
          text-white

          shadow-[0_5px_18px_rgba(8,123,250,0.20)]

          transition-all duration-300

          hover:-translate-y-0.5
          hover:bg-primary-hover
          hover:shadow-[0_8px_25px_rgba(8,123,250,0.35)]

          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-accent
        "
      >
        Contacte-nos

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
      </motion.a>

    </motion.div>
  );
};

export default AboutIntro;
