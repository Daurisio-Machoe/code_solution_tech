
import { motion } from "framer-motion";

interface MobileMenuButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

const MobileMenuButton = ({
  isOpen,
  onClick,
}: MobileMenuButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
      aria-expanded={isOpen}
      aria-controls="mobile-navigation"
      className="
        flex h-10 w-10 items-center justify-center
        rounded-lg border border-border
        text-foreground
        transition-colors duration-300
        hover:border-primary hover:bg-surface
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-accent
        lg:hidden
      "
    >
      <span className="flex h-[18px] w-5 flex-col justify-between">

        <motion.span
          className="h-[2px] w-full rounded-full bg-current"
          animate={
            isOpen
              ? { rotate: 45, y: 8 }
              : { rotate: 0, y: 0 }
          }
          transition={{ duration: 0.25 }}
        />

        <motion.span
          className="h-[2px] w-full rounded-full bg-current"
          animate={{
            opacity: isOpen ? 0 : 1,
            x: isOpen ? -5 : 0,
          }}
          transition={{ duration: 0.2 }}
        />

        <motion.span
          className="h-[2px] w-full rounded-full bg-current"
          animate={
            isOpen
              ? { rotate: -45, y: -8 }
              : { rotate: 0, y: 0 }
          }
          transition={{ duration: 0.25 }}
        />

      </span>
    </button>
  );
};

export default MobileMenuButton;
