
import { FiArrowUp } from "react-icons/fi";

const FooterBottom = () => {
  return (
    <div className="
      flex flex-col
      items-start justify-between
      gap-4

      border-t border-border/70
      pt-6

      sm:flex-row sm:items-center
    ">

      {/* Copyright */}
      <p className="
        text-[10px]
        leading-relaxed
        text-muted
      ">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-foreground">
          CodeSolution Tech.
        </span>{" "}
        Todos os direitos reservados.
      </p>

      {/* Brand Statement */}
      <p className="
        text-[10px]
        text-muted
      ">
        Transformamos ideias em soluções digitais.
      </p>

      {/* Back To Top */}
      <a
        href="#inicio"
        aria-label="Voltar ao início da página"
        className="
          group inline-flex
          items-center gap-2

          text-[10px]
          font-semibold
          text-muted

          transition-colors duration-300
          hover:text-accent
        "
      >
        Voltar ao topo

        <span className="
          flex h-7 w-7
          items-center justify-center

          rounded-full
          border border-border
          bg-surface

          transition-all duration-300

          group-hover:-translate-y-1
          group-hover:border-primary
          group-hover:bg-primary/10
        ">
          <FiArrowUp className="text-sm" />
        </span>
      </a>

    </div>
  );
};

export default FooterBottom;
