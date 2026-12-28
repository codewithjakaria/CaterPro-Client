import { Facebook, Instagram } from "lucide-react";
import { socialLinks } from "@/lib/site-contact";

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.65l-5.21-6.817L5.002 21.75H1.692l7.73-8.835L1.254 2.25H8.08l4.713 6.231L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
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
