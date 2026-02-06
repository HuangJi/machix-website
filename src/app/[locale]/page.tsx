import { setRequestLocale } from "next-intl/server";
import HeroCarousel from "@/components/home/HeroCarousel";
import FeaturedFilmsSection from "@/components/home/FeaturedFilmsSection";
import SeriesSection from "@/components/home/SeriesSection";
import TalentSection from "@/components/home/TalentSection";
import {
  getHeroSlides,
  getFeaturedFilms,
  getFeaturedSeries,
  getFeaturedTalent,
} from "@/lib/content";
import type { Locale } from "@/i18n/config";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const l = locale as Locale;
  const heroSlides = getHeroSlides(l);
  const films = getFeaturedFilms(l);
  const series = getFeaturedSeries(l);
  const talent = getFeaturedTalent(l);

  return (
    <>
      <HeroCarousel slides={heroSlides} />
      <FeaturedFilmsSection films={films} />
      <SeriesSection series={series} />
      <TalentSection talent={talent} />
    </>
  );
}
