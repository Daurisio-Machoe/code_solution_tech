
const BrandLogo = () => {
  return (
    <a
      href="#inicio"
      aria-label="CodeSolution Tech - Página inicial"
      className="group flex shrink-0 items-center gap-2.5"
    >
      {/* Geometric Brand Symbol */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-10 shrink-0 sm:h-11 sm:w-11"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="brand-gradient"
            x1="4"
            y1="5"
            x2="43"
            y2="43"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#00C8FF" />
            <stop offset="1" stopColor="#087BFA" />
          </linearGradient>
        </defs>

        <path
          d="M34 4.5H19L4.5 19V29L19 43.5H34L45 32.5H27L21.5 32.5L15 26V22L21.5 15.5H45L34 4.5Z"
          fill="url(#brand-gradient)"
        />

        <path
          d="M20 19.5H38L31.5 26H20V19.5Z"
          fill="#061329"
          opacity="0.95"
        />
      </svg>

      {/* Brand Name */}
      <span className="whitespace-nowrap font-display text-[17px] font-bold tracking-tight text-foreground sm:text-xl">
        CodeSolution
        <span className="text-primary"> Tech</span>
      </span>
    </a>
  );
};

export default BrandLogo;
