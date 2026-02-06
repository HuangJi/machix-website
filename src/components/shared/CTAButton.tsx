import { Link } from "@/i18n/navigation";

interface CTAButtonProps {
  href: string;
  variant?: "filled" | "outlined";
  children: React.ReactNode;
  external?: boolean;
}

export default function CTAButton({
  href,
  variant = "filled",
  children,
  external = false,
}: CTAButtonProps) {
  const baseClasses =
    "inline-block px-8 py-3 text-sm font-semibold uppercase tracking-widest transition-colors";

  const variantClasses =
    variant === "filled"
      ? "bg-gold-500 text-dark-950 hover:bg-gold-400"
      : "border-2 border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-dark-950";

  if (external || href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClasses} ${variantClasses}`}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={`${baseClasses} ${variantClasses}`}>
      {children}
    </Link>
  );
}
