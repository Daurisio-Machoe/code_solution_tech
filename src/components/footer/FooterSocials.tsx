
import {
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
} from "react-icons/fi";

const professionalLinks = [
  {
    name: "GitHub",
    description: "Projectos e código",
    href: "https://github.com/Daurisio-Machoe",
    icon: FiGithub,
  },

  {
    name: "LinkedIn",
    description: "Perfil profissional",
    href: "https://www.linkedin.com/in/daurisio-machoe-a3b831323/",
    icon: FiLinkedin,
  },
];

const FooterSocials = () => {
  return (
    <div className="flex flex-col gap-4">

      <h3 className="
        font-display
        text-sm font-semibold
        text-foreground
      ">
        Redes profissionais
      </h3>

      <div className="flex flex-col gap-3">

        {professionalLinks.map((social) => {
          const Icon = social.icon;

          return (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visitar perfil ${social.name}`}
              className="
                group flex items-center gap-3
              "
            >

              {/* Social Icon */}
              <span className="
                flex h-10 w-10 shrink-0
                items-center justify-center

                rounded-xl
                border border-border
                bg-surface

                text-foreground

                transition-all duration-300

                group-hover:-translate-y-0.5
                group-hover:border-primary/50
                group-hover:bg-primary/10
                group-hover:text-accent
              ">
                <Icon className="text-lg" />
              </span>

              {/* Profile Information */}
              <span className="
                flex flex-1 flex-col gap-0.5
              ">
                <span className="
                  text-xs font-medium
                  text-foreground
                  transition-colors duration-300
                  group-hover:text-accent
                ">
                  {social.name}
                </span>

                <span className="
                  text-[10px] text-muted
                ">
                  {social.description}
                </span>
              </span>

              <FiArrowUpRight className="
                text-sm text-muted
                opacity-0 transition-all duration-300
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
                group-hover:opacity-100
              "/>

            </a>
          );
        })}

      </div>

    </div>
  );
};

export default FooterSocials;
