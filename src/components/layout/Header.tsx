"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import SocialIcons from "./SocialIcons";

export default function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const locale = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  // 電影和劇集用錨點跳轉到首頁 section，藝人才開新頁面
  const scrollToSection = (id: string) => {
    // 如果在首頁，直接滾動
    if (pathname === "/") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // 不在首頁，先跳回首頁再帶 hash
      window.location.href = `/${locale}/#${id}`;
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark-950/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-tight">
          <span className="font-serif text-lg tracking-[0.3em] text-gold-500">
            MACHIX
          </span>
          <span className="text-xs tracking-[0.2em] text-white">
            STUDIO
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {/* 電影 — 錨點跳轉 */}
          <button
            onClick={() => scrollToSection("films")}
            className="text-sm tracking-widest text-white transition-colors hover:text-gold-500"
          >
            {t("films")}
          </button>

          {/* 劇集 — 錨點跳轉 */}
          <button
            onClick={() => scrollToSection("series")}
            className="text-sm tracking-widest text-white transition-colors hover:text-gold-500"
          >
            {t("series")}
          </button>

          {/* 藝人 — 錨點跳轉 */}
          <button
            onClick={() => scrollToSection("talent")}
            className="text-sm tracking-widest text-white transition-colors hover:text-gold-500"
          >
            {t("talent")}
          </button>
        </nav>

        {/* Desktop Right */}
        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher />
          <SocialIcons size={18} />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="text-white md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-dark-700 bg-dark-950 px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {/* 電影 — 錨點 */}
            <button
              onClick={() => {
                scrollToSection("films");
                setMobileOpen(false);
              }}
              className="text-left text-sm tracking-widest text-white transition-colors hover:text-gold-500"
            >
              {t("films")}
            </button>

            {/* 劇集 — 錨點 */}
            <button
              onClick={() => {
                scrollToSection("series");
                setMobileOpen(false);
              }}
              className="text-left text-sm tracking-widest text-white transition-colors hover:text-gold-500"
            >
              {t("series")}
            </button>

            {/* 藝人 — 錨點 */}
            <button
              onClick={() => {
                scrollToSection("talent");
                setMobileOpen(false);
              }}
              className="text-left text-sm tracking-widest text-white transition-colors hover:text-gold-500"
            >
              {t("talent")}
            </button>
          </nav>
          <div className="mt-6 flex items-center justify-between">
            <LanguageSwitcher />
            <SocialIcons size={18} />
          </div>
        </div>
      )}
    </header>
  );
}
