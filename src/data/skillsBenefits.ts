
import type { IconType } from "react-icons";

import {
  FiMonitor,
  FiLayers,
  FiZap,
  FiTrendingUp,
} from "react-icons/fi";

export interface SkillBenefit {
  id: number;
  title: string;
  description: string;
  icon: IconType;
}

export const skillsBenefits: SkillBenefit[] = [
  {
    id: 1,
    title: "Experiência do utilizador",
    description:
      "Com tecnologias modernas, criamos interfaces intuitivas e envolventes, proporcionando melhores experiências digitais aos utilizadores.",
    icon: FiMonitor,
  },

  {
    id: 2,
    title: "Soluções personalizadas",
    description:
      "Com ferramentas de ponta, desenvolvemos soluções digitais adaptadas às necessidades e objectivos de cada negócio.",
    icon: FiLayers,
  },

  {
    id: 3,
    title: "Performance e eficiência",
    description:
      "Construímos aplicações rápidas, responsivas e optimizadas para garantir uma experiência consistente em diferentes dispositivos.",
    icon: FiZap,
  },

  {
    id: 4,
    title: "Crescimento e inovação",
    description:
      "Criamos soluções escaláveis e preparadas para acompanhar a evolução das empresas e as novas oportunidades digitais.",
    icon: FiTrendingUp,
  },
];
