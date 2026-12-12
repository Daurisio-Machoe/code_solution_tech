
interface ContactButtonProps {
  variant?: "desktop" | "mobile";
  onClick?: () => void;
}

const ContactButton = ({
  variant = "desktop",
  onClick,
}: ContactButtonProps) => {
  return (
    <a
      href="#contacto"
      onClick={onClick}
      className={`
        group inline-flex h-9 items-center justify-center gap-2
        rounded-full bg-primary px-4
        text-[12px] font-semibold text-white

        shadow-[0_5px_20px_rgba(8,123,250,0.20)]

        transition-all duration-300
        hover:-translate-y-0.5
        hover:bg-primary-hover
        hover:shadow-[0_7px_24px_rgba(8,123,250,0.35)]

        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-accent
        focus-visible:ring-offset-2
        focus-visible:ring-offset-background

        ${variant === "mobile" ? "h-11 w-full text-sm" : ""}
      `}
    >
      <span className="text-sm">Contacte-nos</span>

      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="
          transition-transform duration-300
          group-hover:translate-x-1
        "
      >
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </a>
  );
};

export default ContactButton;
