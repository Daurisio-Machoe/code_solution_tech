
import BrandLogo from "@/components/layout/header/BrandLogo";

const FooterBrand = () => {
  return (
    <div className="flex flex-col items-start">

      {/* Brand Highlight */}
      <div className="
        mt-4 inline-flex items-center gap-2
        rounded-full border border-border
        bg-surface/70 px-3 py-1.5
      ">
        <span className="
          h-1.5 w-1.5 rounded-full
          bg-accent shadow-[0_0_8px_#00C8FF]
        "/>

        <span className="
          text-[10px] font-medium
          tracking-wide text-muted
        ">
          Build. Innovate. Grow.
        </span>
      </div>

    </div>
  );
};

export default FooterBrand;
