
import BrandLogo from "@/components/layout/header/BrandLogo";

const FooterBrand = () => {
  return (
    <div className="flex flex-col items-start">
      <BrandLogo />

      <p className="
        mt-4 max-w-[290px]
        text-xs leading-[1.8]
        text-muted
      ">
        Transformamos ideias em soluções digitais
        através de tecnologia, criatividade e inovação.
        Desenvolvemos experiências digitais que ajudam
        negócios a crescer e evoluir.
      </p>
    </div>
  );
};

export default FooterBrand;
