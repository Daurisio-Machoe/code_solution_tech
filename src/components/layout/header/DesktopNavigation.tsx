
import { motion } from "framer-motion";
import { navigationItems } from "@/data/navigation";

interface DesktopNavigationProps {
  activeHref: string;
  onNavigate: (href: string) => void;
}

const DesktopNavigation = ({
  activeHref,
  onNavigate,
}: DesktopNavigationProps) => {
  return (
    <nav
      aria-label="Navegação principal"
      className="hidden items-center justify-center gap-6 lg:flex xl:gap-8"
    >
      {navigationItems.map((item) => {
        const isActive = activeHref === item.href;

        return (
          <a
            key={item.href}
            href={item.href}
            onClick={() => onNavigate(item.href)}
            aria-current={isActive ? "page" : undefined}
            className={`
              relative flex h-16 items-center px-0.5
              text-[14px] font-normal
              transition-colors duration-300
              ${
                isActive
                  ? "text-accent"
                  : "text-foreground hover:text-accent"
              }
            `}
          >
            {item.label}

            <motion.span
              className="
                absolute bottom-[8px] left-0
                h-[2px] w-full rounded-full
                bg-accent
              "
              initial={false}
              animate={{
                scaleX: isActive ? 1 : 0,
                opacity: isActive ? 1 : 0,
              }}
              transition={{
                duration: 0.25,
                ease: "easeInOut",
              }}
              style={{
                transformOrigin: "center",
              }}
            />
          </a>
        );
      })}
    </nav>
  );
};

export default DesktopNavigation;
