import { setRequestLocale, getTranslations } from "next-intl/server";
import { getFilms } from "@/lib/content";
import type { Locale } from "@/i18n/config";
import SectionHeading from "@/components/shared/SectionHeading";
import ContentCard from "@/components/shared/ContentCard";

export default async function FilmsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("film");
  const films = getFilms(locale as Locale);

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <SectionHeading light>{t("allFilms")}</SectionHeading>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-6">
          {films.map((film) => (
            <ContentCard
              key={film.slug}
              href={`/films/${film.slug}`}
              posterImage={film.posterImage}
              title={film.title}
              light
            />
          ))}
        </div>
      </div>
    </div>
  );
}
