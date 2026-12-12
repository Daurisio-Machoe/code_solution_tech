
import FounderVisual from "@/components/layout/about/FounderVisual";
import AboutIntro from "@/components/layout/about/AboutIntro";
import AboutValues from "@/components/layout/about/AboutValues";

const About = () => {
  return (
    <section
      id="sobre"
      aria-labelledby="about-title"
      className="
        relative w-full
        overflow-hidden
        border-b border-border/50
        bg-background
      "
    >

      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -left-32 bottom-0
          h-72 w-72
          rounded-full
          bg-primary/5
          blur-[100px]
        "
      />

      {/* About Container */}
      <div
        className="
          relative mx-auto
          grid max-w-[1440px]

          grid-cols-1
          items-center
          gap-8

          px-5 py-10

          sm:px-8 sm:py-12

          lg:grid-cols-[minmax(220px,0.85fr)_minmax(0,1.25fr)_minmax(190px,0.75fr)]

          lg:gap-7
          lg:px-11
          lg:py-0

          xl:gap-9
        "
      >

        {/* Founder Image */}
        <div
          className="
            relative flex
            items-end justify-center
            lg:self-end
          "
        >
          <FounderVisual />
        </div>

        {/* Company Introduction */}
        <div className="py-2 lg:py-10">
          <AboutIntro />
        </div>

        {/* Company Values */}
        <div className="py-3 lg:py-10">
          <AboutValues />
        </div>

      </div>

    </section>
  );
};

export default About;
