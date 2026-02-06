import { useTranslations } from "next-intl";
import SectionHeading from "@/components/shared/SectionHeading";
import HorizontalScroll from "@/components/shared/HorizontalScroll";
import ContentCard from "@/components/shared/ContentCard";
import type { Series } from "@/lib/content";

interface SeriesSectionProps {
  series: Series[];
}

export default function SeriesSection({ series }: SeriesSectionProps) {
  const t = useTranslations("home");

  if (series.length === 0) return null;

  return (
    <section id="series" className="scroll-mt-20 bg-dark-900 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading>{t("tvSeries")}</SectionHeading>
        <HorizontalScroll>
          {series.map((item) => (
            <ContentCard
              key={item.slug}
              href={`/series/${item.slug}`}
              posterImage={item.posterImage}
              title={item.title}
            />
          ))}
        </HorizontalScroll>
      </div>
    </section>
  );
}
