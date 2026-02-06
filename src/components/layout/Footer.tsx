"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();

  const scrollToSection = (id: string) => {
    if (pathname === "/") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.location.href = `/${locale}/#${id}`;
    }
  };

  return (
    <footer className="border-t border-dark-700 bg-dark-950">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Logo */}
          <div>
            <Link href="/" className="flex flex-col leading-tight">
              <span className="font-serif text-lg tracking-[0.3em] text-gold-500">
                MACHIX
              </span>
              <span className="text-xs tracking-[0.2em] text-white">
                STUDIO
              </span>
            </Link>
            <p className="mt-3 text-xs text-white/40">
              {t("company")}
            </p>
          </div>

          {/* Site Links */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/60">
              {t("siteLinks")}
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("films")}
                  className="text-sm text-white/70 transition-colors hover:text-gold-500"
                >
                  {nav("films")}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("series")}
                  className="text-sm text-white/70 transition-colors hover:text-gold-500"
                >
                  {nav("series")}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("talent")}
                  className="text-sm text-white/70 transition-colors hover:text-gold-500"
                >
                  {nav("talent")}
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/60">
              {t("legal")}
            </h3>
            <ul className="space-y-2">
              <li>
                <span className="text-sm text-white/70">{t("privacy")}</span>
              </li>
              <li>
                <span className="text-sm text-white/70">{t("terms")}</span>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/60">
              {t("connect")}
            </h3>
            <SocialIcons size={18} />
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-dark-700 pt-6 text-center">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} MachiX Studio. {t("rights")}.
          </p>
        </div>
      </div>
    </footer>
  );
}
