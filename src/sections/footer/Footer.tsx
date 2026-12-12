

import FooterCTA from "@/components/footer//FooterCTA";
import FooterBrand from "@/components/footer/FooterBrand";
import FooterNavigation from "@/components/footer/FooterNavigation";
import FooterContacts from "@/components/footer/FooterContacts";
import FooterSocials from "@/components/footer/FooterSocials";
import FooterBottom from "@/components/footer/FooterBottom";

const Footer = () => {
  return (
    <footer
      id="contacto"
      aria-label="Rodapé da CodeSolution Tech"
      className="
        relative isolate
        w-full overflow-hidden
        border-t border-border/70
        bg-background
      "
    >

      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-32 top-0 -z-10
          h-80 w-80 rounded-full
          bg-primary/5 blur-[110px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-40 bottom-0 -z-10
          h-72 w-72 rounded-full
          bg-accent/5 blur-[100px]
        "
      />

      {/* Main Container */}
      <div className="
        mx-auto max-w-[1440px]
        px-5 py-10

        sm:px-8 sm:py-12

        lg:px-11 lg:py-14
      ">

          {/* Contact CTA */}
          <FooterCTA />

        {/* Footer Main Content */}
        <div className="
          grid grid-cols-1
          gap-9

          mt-10

          sm:grid-cols-2
          sm:gap-x-8 sm:gap-y-10

          lg:grid-cols-[1.35fr_0.75fr_1.3fr_0.9fr]
          lg:gap-8
          lg:mt-12
        ">

          {/* Company Brand */}
          <FooterBrand />

          {/* Navigation */}
          <FooterNavigation />

          {/* Contacts */}
          <FooterContacts />

          {/* Professional Networks */}
          <FooterSocials />

        </div>

        {/* Footer Bottom */}
        <div className="mt-10 lg:mt-12">
          <FooterBottom />
        </div>

      </div>

    </footer>
  );
};

export default Footer;
