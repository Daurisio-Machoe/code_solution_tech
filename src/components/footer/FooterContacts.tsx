
import {
  FiPhone,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";

import { SiWhatsapp } from "react-icons/si";

import type { IconType } from "react-icons";

interface ContactItem {
  id: number;
  label: string;
  value: string;
  href: string;
  icon: IconType;
  iconColor: string;
  external?: boolean;
}

const contacts: ContactItem[] = [
  {
    id: 1,
    label: "Chamadas telefónicas",
    value: "+258 86 547 7111",
    href: "tel:+258865477111",
    icon: FiPhone,
    iconColor: "text-accent",
  },

  {
    id: 2,
    label: "WhatsApp",
    value: "+258 84 507 7111",
    href: "https://wa.me/258845077111",
    icon: SiWhatsapp,
    iconColor: "text-[#25D366]",
    external: true,
  },

  {
    id: 3,
    label: "Localização",
    value: "Bairro 1, Macia, Rua do Cemitério, Gaza, Moçambique",
    href:
      "https://www.google.com/maps/search/?api=1&query=Bairro%201%2C%20Macia%2C%20Rua%20do%20Cemiterio%2C%20Gaza%2C%20Mozambique",
    icon: FiMapPin,
    iconColor: "text-accent",
    external: true,
  },
];

const FooterContacts = () => {
  return (
    <div className="flex flex-col gap-5">

      <h3 className="
        font-display
        text-sm font-semibold
        text-foreground
      ">
        Entre em contacto
      </h3>

      <div className="flex flex-col gap-4">

        {contacts.map((contact) => {
          const Icon = contact.icon;

          return (
            <a
              key={contact.id}
              href={contact.href}
              target={contact.external ? "_blank" : undefined}
              rel={
                contact.external
                  ? "noopener noreferrer"
                  : undefined
              }
              aria-label={`${contact.label}: ${contact.value}`}
              className="
                group flex items-start gap-3
                rounded-lg
              "
            >
              {/* Contact Icon */}
              <span className="
                flex h-10 w-10 shrink-0
                items-center justify-center

                rounded-xl
                border border-border
                bg-surface

                transition-all duration-300

                group-hover:border-primary/40
                group-hover:bg-primary/10
              ">
                <Icon
                  className={`
                    text-base
                    ${contact.iconColor}
                  `}
                />
              </span>

              {/* Contact Information */}
              <span className="
                flex min-w-0 flex-1
                flex-col gap-1 pt-0.5
              ">
                <span className="
                  text-[10px] font-medium
                  text-muted
                ">
                  {contact.label}
                </span>

                <span className="
                  break-words
                  text-xs font-medium
                  leading-relaxed
                  text-foreground

                  transition-colors duration-300
                  group-hover:text-accent
                ">
                  {contact.value}
                </span>
              </span>

              {/* External Link Indicator */}
              <FiArrowUpRight
                className="
                  mt-1 shrink-0 text-sm
                  text-muted opacity-0

                  transition-all duration-300

                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                  group-hover:opacity-100
                "
              />

            </a>
          );
        })}

      </div>

    </div>
  );
};

export default FooterContacts;
