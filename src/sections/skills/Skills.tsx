
import SkillsHeader from "@/components/layout/skills/SkillsHeader";
import SkillsGrid from "@/components/layout/skills/SkillsGrid";
import SkillsHighlights from "@/components/layout/skills/SkillsHighlights";

const Skills = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="
        relative w-full
        border-b border-border/50
        bg-background
      "
    >
      <div
        className="
          mx-auto max-w-[1440px]

          px-5 py-8

          sm:px-8 sm:py-10

          lg:px-11 lg:py-10
        "
      >

        {/* Technologies Header */}
        <SkillsHeader />

        {/* Technologies Grid */}
        <SkillsGrid />

        {/* Technology Benefits */}
        <SkillsHighlights />

      </div>
    </section>
  );
};

export default Skills;
