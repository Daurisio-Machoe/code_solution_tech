
import type { IconType } from "react-icons";

import {
  FiZap,
  FiUsers,
  FiTrendingUp,
  FiGlobe,
} from "react-icons/fi";

export interface CompanyValue {
  id: number;
  title: string;
  icon: IconType;
}

export const companyValues: CompanyValue[] = [
  {
    id: 1,
    title: "Inovação constante",
    icon: FiZap,
  },

  {
    id: 2,
    title: "Compromisso com o cliente",
    icon: FiUsers,
  },

  {
    id: 3,
    title: "Soluções escaláveis",
    icon: FiTrendingUp,
  },

  {
    id: 4,
    title: "Impacto em Moçambique",
    icon: FiGlobe,
  },
];
