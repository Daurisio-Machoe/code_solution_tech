
import { AnimatePresence, motion } from "framer-motion";

import { navigationItems } from "../../../data/navigation";
import ContactButton from "./ContactButton";

interface MobileMenuProps {
  isOpen: boolean;
  activeHref: string;
  onNavigate: (href: string) => void;
  onClose: () => void;
}

const MobileMenu = ({
  isOpen,
  activeHref,
  onNavigate,
  onClose,
}: MobileMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.nav
          id="mobile-navigation"
          aria-label="Navegação móvel"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{
            duration: 0.25,
            ease: "easeOut",
          }}
          className="
            absolute inset-x-0 top-full
            max-h-[calc(100dvh-4rem)] overflow-y-auto
            border-b border-border
            bg-background/95
            px-5 pb-6 pt-3
            shadow-2xl backdrop-blur-xl
            sm:px-8
            lg:hidden
          "
        >
          <div className="mx-auto flex max-w-7xl flex-col">

            {/* Navigation Links */}
            <div className="flex flex-col">
              {navigationItems.map((item, index) => {
                const isActive = activeHref === item.href;

                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => onNavigate(item.href)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.06,
                      duration: 0.25,
                    }}
                    className={`
                      border-b border-border/60
                      py-4 text-sm font-medium
                      transition-colors duration-300
                      ${
                        isActive
                          ? "text-accent"
                          : "text-muted hover:text-foreground"
                      }
                    `}
                  >
                    {item.label}
                  </motion.a>
                );
              })}
            </div>

            {/* Contact Button */}
            <div className="mt-5">
              <ContactButton
                variant="mobile"
                onClick={onClose}
              />
            </div>

          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
