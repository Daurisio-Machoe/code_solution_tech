
import ServicesIntro from "@/components/layout/services/ServicesIntro";
import ServicesGrid from "@/components/layout/services/ServicesGrid";

const Services = () => {
  return (
    <section
      id="servicos"
      aria-labelledby="services-title"
      className="
        relative w-full
        border-b border-border/50
        bg-background
      "
    >
      {/* Services Container */}
      <div
        className="
          mx-auto grid
          max-w-[1440px]

          grid-cols-1
          items-center
          gap-7

          px-5 py-9

          sm:px-8 sm:py-10

          lg:grid-cols-[240px_minmax(0,1fr)]
          lg:gap-6

          lg:px-11 lg:py-9
        "
      >
        {/* Introduction */}
        <ServicesIntro />

        {/* Service Cards */}
        <ServicesGrid />

      </div>
    </section>
  );
};

export default Services;
