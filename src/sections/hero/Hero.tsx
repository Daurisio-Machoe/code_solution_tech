
import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";

const Hero = () => {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="
        relative isolate overflow-hidden
        border-b border-border/50
        bg-background
      "
    >
      {/* Background Effects */}
      <div
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_75%_45%,rgba(8,123,250,0.12),transparent_48%)]
        "
      />

      <div
        className="
          pointer-events-none absolute
          -left-40 top-0 -z-10
          h-80 w-80 rounded-full
          bg-primary/5 blur-[100px]
        "
      />

      {/* Main Container */}
      <div
        className="
          mx-auto grid max-w-[1440px]
          grid-cols-1 items-center

          gap-10 px-5 py-12

          sm:px-8 sm:py-14

          lg:min-h-[370px]
          lg:grid-cols-[0.98fr_1.02fr]
          lg:gap-5
          lg:px-11 lg:py-8

          xl:gap-8
        "
      >
        {/* Text Content */}
        <HeroContent />

        {/* Visual Content */}
        <div
          className="
            relative flex w-full
            items-center justify-center
          "
        >
          <HeroVisual />
        </div>

      </div>
    </section>
  );
};

export default Hero;
