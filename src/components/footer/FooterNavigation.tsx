
import { navigationItems } from "@/data/navigation";

const footerNavigation = [
  ...navigationItems,
  {
    label: "Contacto",
    href: "#contacto",
  },
];

const FooterNavigation = () => {
  return (
    <nav
      aria-label="Navegação do rodapé"
      className="flex flex-col items-start gap-3"
    >
      <h3 className="
        mb-1 font-display
        text-sm font-semibold
        text-foreground
      ">
        Navegação
      </h3>

      {footerNavigation.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="
            group inline-flex
            items-center gap-2

            text-xs font-medium
            text-muted

            transition-all duration-300
            hover:translate-x-1
            hover:text-accent
          "
        >
          <span className="
            h-1 w-1 rounded-full
            bg-primary/50
            transition-colors duration-300
            group-hover:bg-accent
          "/>

          {item.label}
        </a>
      ))}
    </nav>
  );
};

export default FooterNavigation;
