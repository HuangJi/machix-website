import { Youtube, Facebook, Instagram } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";

interface SocialIconsProps {
  size?: number;
}

const icons = [
  { key: "youtube", Icon: Youtube, href: SOCIAL_LINKS.youtube },
  { key: "facebook", Icon: Facebook, href: SOCIAL_LINKS.facebook },
  { key: "instagram", Icon: Instagram, href: SOCIAL_LINKS.instagram },
];

export default function SocialIcons({ size = 20 }: SocialIconsProps) {
  const activeIcons = icons.filter((i) => i.href);

  if (activeIcons.length === 0) {
    // Show icons even without links as placeholders
    return (
      <div className="flex items-center gap-3">
        {icons.map(({ key, Icon }) => (
          <span
            key={key}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/40"
          >
            <Icon size={size} />
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      {activeIcons.map(({ key, Icon, href }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white/70 transition-colors hover:border-gold-500 hover:text-gold-500"
        >
          <Icon size={size} />
        </a>
      ))}
    </div>
  );
}
