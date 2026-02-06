import { useTranslations } from "next-intl";
import SectionHeading from "@/components/shared/SectionHeading";
import HorizontalScroll from "@/components/shared/HorizontalScroll";
import ContentCard from "@/components/shared/ContentCard";
import type { Film } from "@/lib/content";

interface FeaturedFilmsSectionProps {
  films: Film[];
}

export default function FeaturedFilmsSection({
  films,
}: FeaturedFilmsSectionProps) {
  const t = useTranslations("home");

  if (films.length === 0) return null;

  return (
    <section id="films" className="scroll-mt-20 bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading light>{t("featuredFilms")}</SectionHeading>
        <HorizontalScroll>
          {films.map((film) => (
            <ContentCard
              key={film.slug}
              href={`/films/${film.slug}`}
              posterImage={film.posterImage}
              title={film.title}
              light
            />
          ))}
        </HorizontalScroll>
      </div>
    </section>
  );
}
