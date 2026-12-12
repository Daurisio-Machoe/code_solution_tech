
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { navigationItems } from "../../../data/navigation";

import BrandLogo from "./BrandLogo";
import DesktopNavigation from "./DesktopNavigation";
import ContactButton from "./ContactButton";
import MobileMenuButton from "./MobileMenuButton";
import MobileMenu from "./MobileMenu";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [activeHref, setActiveHref] = useState("#inicio");

  // Navigate and close mobile menu
  const handleNavigate = (href: string) => {
    setActiveHref(href);
    setIsMenuOpen(false);
  };

  // Close mobile menu
  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  // Detect active section while scrolling
  useEffect(() => {
    const sections = navigationItems
      .map((item) =>
        document.querySelector<HTMLElement>(item.href)
      )
      .filter(
        (section): section is HTMLElement => section !== null
      );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );

        const currentSection = visibleSections[0];

        if (currentSection) {
          setActiveHref(`#${currentSection.target.id}`);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Close mobile menu when pressing Escape
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const handleResize = () => {
      if (mediaQuery.matches) {
        setIsMenuOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        ease: "easeOut",
      }}
      className="
        sticky top-0 z-50 w-full
        border-b border-border/70
        bg-background/90
        backdrop-blur-xl
      "
    >

      {/* Main Header Container */}
      <div
        className="
          mx-auto grid h-16 max-w-[1440px]
          grid-cols-[1fr_auto]
          items-center
          px-5 sm:px-8
          lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
          lg:px-11
        "
      >

        {/* Brand Logo */}
        <BrandLogo />

        {/* Desktop Navigation */}
        <DesktopNavigation
          activeHref={activeHref}
          onNavigate={handleNavigate}
        />

        {/* Header Actions */}
        <div className="flex items-center justify-end gap-3">

          {/* Contact Button - Desktop */}
          <div className="hidden lg:block">
            <ContactButton />
          </div>

          {/* Mobile Menu Button */}
          <MobileMenuButton
            isOpen={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          />

        </div>

      </div>

      {/* Mobile Navigation */}
      <MobileMenu
        isOpen={isMenuOpen}
        activeHref={activeHref}
        onNavigate={handleNavigate}
        onClose={closeMobileMenu}
      />

    </motion.header>
  );
};

export default Header;
