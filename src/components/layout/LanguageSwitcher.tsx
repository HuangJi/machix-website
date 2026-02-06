"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/config";

export default function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const toggleLocale = () => {
    const newLocale: Locale = locale === "zh-TW" ? "en" : "zh-TW";
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <button
      onClick={toggleLocale}
      className="text-xs tracking-wider text-white/70 transition-colors hover:text-gold-500"
    >
      {locale === "zh-TW" ? "EN" : "繁中"}
    </button>
  );
}
