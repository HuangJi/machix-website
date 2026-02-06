import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getFilmBySlug, getFilms } from "@/lib/content";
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
    const films = getFilms(locale);
    for (const film of films) {
      params.push({ locale, slug: film.slug });
    }
  }
  return params;
}

export default async function FilmDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("film");
  const bt = await getTranslations("buttons");

  const film = getFilmBySlug(slug, locale as Locale);
  if (!film) notFound();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex min-h-[60vh] items-center">
        <Image
          src={film.heroImage}
          alt={film.title}
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/95 via-dark-950/70 to-dark-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 pt-24">
          <Link
            href="/films"
            className="mb-6 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-gold-500"
          >
            <ArrowLeft size={16} />
            {bt("backToList")}
          </Link>

          <h1 className="font-serif text-4xl font-bold text-white md:text-6xl">
            {film.title}
          </h1>
          {film.tagline && (
            <p className="mt-3 text-gold-500">{film.tagline}</p>
          )}

          <div className="mt-8 flex flex-wrap gap-4">
            {film.trailerUrl && (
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
          {/* Metadata Bar */}
          <div className="flex flex-wrap gap-8 border-b border-neutral-200 pb-6">
            {film.rating && (
              <div>
                <span className="text-xs uppercase tracking-widest text-neutral-400">
                  {t("rated")}
                </span>
                <p className="mt-1 font-semibold">{film.rating}</p>
              </div>
            )}
            {film.genre.length > 0 && (
              <div>
                <span className="text-xs uppercase tracking-widest text-neutral-400">
                  {t("genre")}
                </span>
                <p className="mt-1 font-semibold">{film.genre.join(" / ")}</p>
              </div>
            )}
            <div>
              <span className="text-xs uppercase tracking-widest text-neutral-400">
                {t("releaseDate")}
              </span>
              <p className="mt-1 font-semibold">{film.releaseDate}</p>
            </div>
            {film.runtime && (
              <div>
                <span className="text-xs uppercase tracking-widest text-neutral-400">
                  {t("runtime")}
                </span>
                <p className="mt-1 font-semibold">{film.runtime}</p>
              </div>
            )}
          </div>

          {/* Synopsis & Poster */}
          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_300px]">
            <div>
              <h2 className="font-serif text-2xl">{t("synopsis")}</h2>
              <p className="mt-4 leading-relaxed text-neutral-600">
                {film.synopsis}
              </p>

              {film.director && (
                <div className="mt-6">
                  <span className="text-xs uppercase tracking-widest text-neutral-400">
                    {t("director")}
                  </span>
                  <p className="mt-1 font-semibold">{film.director}</p>
                </div>
              )}

              {film.cast.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xs uppercase tracking-widest text-neutral-400">
                    {t("cast")}
                  </h3>
                  <ul className="mt-2 space-y-1">
                    {film.cast.map((c, i) => (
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
                  src={film.posterImage}
                  alt={film.title}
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
      {film.trailerUrl && (
        <section id="trailer" className="bg-dark-900 py-12">
          <div className="mx-auto max-w-4xl px-6">
            <SectionHeading>{t("trailer")}</SectionHeading>
            <YouTubeEmbed url={film.trailerUrl} title={film.title} />
          </div>
        </section>
      )}
    </div>
  );
}
