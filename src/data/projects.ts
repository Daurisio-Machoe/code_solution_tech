
export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  href: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Todo List",
    category: "Productividade",
    description:
      "Aplicação web para organização e gestão de tarefas, com uma interface simples e intuitiva.",
    href: "https://todo-app-react-tailwind-five.vercel.app/",
    image: "/images/project/todo-list.webp",
  },

  {
    id: 2,
    title: "Landing Page",
    category: "Web Design",
    description:
      "Página web moderna, com foco na apresentação de conteúdo, identidade visual e experiência de navegação.",
    href: "https://landing-page-vite-3pyj.vercel.app/",
    image: "/images/project/landingpage.webp",
  },

  {
    id: 3,
    title: "E-commerce Product Page",
    category: "E-commerce",
    description:
      "Página de produto com galeria de imagens, preços promocionais, selecção de quantidade e carrinho de compras.",
    href: "https://ecommerce-product-page-pi-eight.vercel.app/",
    image: "/images/project/ecommerce.webp",
  },
];
