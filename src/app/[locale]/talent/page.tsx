import { setRequestLocale, getTranslations } from "next-intl/server";
import { getTalent } from "@/lib/content";
import type { Locale } from "@/i18n/config";
import SectionHeading from "@/components/shared/SectionHeading";
import TalentCard from "@/components/talent/TalentCard";

export default async function TalentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("talent");
  const talent = getTalent(locale as Locale);

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <SectionHeading light>{t("allTalent")}</SectionHeading>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {talent.map((person) => (
            <TalentCard key={person.slug} talent={person} />
          ))}
        </div>
      </div>
    </div>
  );
}
