
import type { IconType } from "react-icons";

import {
  FiCode,
  FiEdit3,
} from "react-icons/fi";

import {
  LuLightbulb,
} from "react-icons/lu";

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: IconType;
}

export const services: Service[] = [
  {
    id: 1,
    title: "Desenvolvimento Web",
    description:
      "Criamos websites e aplicações modernas, rápidas e responsivas que fortalecem a presença digital e ajudam os negócios a crescer.",
    icon: FiCode,
  },

  {
    id: 2,
    title: "Design e UI/UX",
    description:
      "Transformamos ideias em interfaces atractivas e intuitivas, proporcionando experiências digitais que conquistam e aproximam os utilizadores.",
    icon: FiEdit3,
  },

  {
    id: 3,
    title: "Consultoria Tech",
    description:
      "Orientamos negócios na escolha e implementação de soluções tecnológicas para transformar desafios em oportunidades de crescimento.",
    icon: LuLightbulb,
  },
];
