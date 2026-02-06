import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getSeriesBySlug, getAllSeries } from "@/lib/content";
import type { Locale } from "@/i18n/config";
import { locales } from "@/i18n/config";
import CTAButton from "@/components/shared/CTAButton";
import SectionHeading from "@/components/shared/SectionHeading";
import YouTubeEmbed from "@/components/shared/YouTubeEmbed";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of locales) {
    const series = getAllSeries(locale);
    for (const s of series) {
      params.push({ locale, slug: s.slug });
    }
  }
  return params;
}

export default async function SeriesDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("series");
  const ft = await getTranslations("film");
  const bt = await getTranslations("buttons");

  const series = getSeriesBySlug(slug, locale as Locale);
  if (!series) notFound();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex min-h-[60vh] items-center">
        <Image
          src={series.heroImage}
          alt={series.title}
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/95 via-dark-950/70 to-dark-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 pt-24">
          <Link
            href="/series"
            className="mb-6 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-gold-500"
          >
            <ArrowLeft size={16} />
            {bt("backToList")}
          </Link>

          <h1 className="font-serif text-4xl font-bold text-white md:text-6xl">
            {series.title}
          </h1>
          {series.tagline && (
            <p className="mt-3 text-gold-500">{series.tagline}</p>
          )}

          <div className="mt-8 flex flex-wrap gap-4">
            {series.trailerUrl && (
              <CTAButton href="#trailer" variant="filled">
                {bt("watchTrailer")}
              </CTAButton>
            )}
          </div>
        </div>
      </section>

      {/* Metadata & Content */}
      <section className="bg-white py-12 text-dark-950">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap gap-8 border-b border-neutral-200 pb-6">
            {series.rating && (
              <div>
                <span className="text-xs uppercase tracking-widest text-neutral-400">
                  {ft("rated")}
                </span>
                <p className="mt-1 font-semibold">{series.rating}</p>
              </div>
            )}
            {series.genre.length > 0 && (
              <div>
                <span className="text-xs uppercase tracking-widest text-neutral-400">
                  {ft("genre")}
                </span>
                <p className="mt-1 font-semibold">
                  {series.genre.join(" / ")}
                </p>
              </div>
            )}
            {series.network && (
              <div>
                <span className="text-xs uppercase tracking-widest text-neutral-400">
                  {t("network")}
                </span>
                <p className="mt-1 font-semibold">{series.network}</p>
              </div>
            )}
            <div>
              <span className="text-xs uppercase tracking-widest text-neutral-400">
                {t("premiereDate")}
              </span>
              <p className="mt-1 font-semibold">{series.premiereDate}</p>
            </div>
            {series.seasons && (
              <div>
                <span className="text-xs uppercase tracking-widest text-neutral-400">
                  {t("seasons")}
                </span>
                <p className="mt-1 font-semibold">{series.seasons}</p>
              </div>
            )}
            {series.episodes && (
              <div>
                <span className="text-xs uppercase tracking-widest text-neutral-400">
                  {t("episodes")}
                </span>
                <p className="mt-1 font-semibold">{series.episodes}</p>
              </div>
            )}
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_300px]">
            <div>
              <h2 className="font-serif text-2xl">{ft("synopsis")}</h2>
              <p className="mt-4 leading-relaxed text-neutral-600">
                {series.synopsis}
              </p>

              {series.cast.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xs uppercase tracking-widest text-neutral-400">
                    {ft("cast")}
                  </h3>
                  <ul className="mt-2 space-y-1">
                    {series.cast.map((c, i) => (
                      <li key={i} className="text-sm">
                        <span className="font-semibold">{c.name}</span>
                        <span className="text-neutral-400">
                          {" "}
                          — {c.role}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex justify-center md:justify-end">
              <div className="relative aspect-[2/3] w-[240px] overflow-hidden rounded-sm shadow-lg">
                <Image
                  src={series.posterImage}
                  alt={series.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trailer */}
      {series.trailerUrl && (
        <section id="trailer" className="bg-dark-900 py-12">
          <div className="mx-auto max-w-4xl px-6">
            <SectionHeading>{ft("trailer")}</SectionHeading>
            <YouTubeEmbed url={series.trailerUrl} title={series.title} />
          </div>
        </section>
      )}
    </div>
  );
}
