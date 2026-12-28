import { Facebook, Instagram } from "lucide-react";
import { socialLinks } from "@/lib/site-contact";

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l7.2-8.3L1.8 2h6.5l4.4 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
    </svg>
  );
}

export default function SocialLinks() {
  const icons = { X: <XIcon />, Facebook: <Facebook size={16} aria-hidden="true" />, Instagram: <Instagram size={16} aria-hidden="true" /> };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {socialLinks.map(({ name, url }) => {
        const icon = icons[name as keyof typeof icons];
        const style = "grid h-9 w-9 place-items-center rounded-md border border-white/20";
        return url ? (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={name + " (opens in a new tab)"}
            className={style + " hover:border-saffron hover:text-saffron"}
          >
            {icon}
          </a>
        ) : (
          <span key={name} className={style + " opacity-50"} title={name + " profile not configured"} aria-label={name + " profile not configured"}>
            {icon}
          </span>
        );
      })}
    </div>
  );
}
