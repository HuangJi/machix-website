import { useTranslations } from "next-intl";
import CTAButton from "@/components/shared/CTAButton";

export default function NotFound() {
  const t = useTranslations("common");

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-dark-950 px-6 text-center">
      <span className="font-serif text-6xl text-gold-500">404</span>
      <h1 className="mt-4 font-serif text-2xl text-white">{t("notFound")}</h1>
      <div className="mt-8">
        <CTAButton href="/" variant="outlined">
          {t("backHome")}
        </CTAButton>
      </div>
    </div>
  );
}
