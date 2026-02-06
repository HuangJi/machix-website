import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getTalentBySlug, getTalent } from "@/lib/content";
import type { Locale } from "@/i18n/config";
import { locales } from "@/i18n/config";
import ContentCard from "@/components/shared/ContentCard";
import HorizontalScroll from "@/components/shared/HorizontalScroll";
import SectionHeading from "@/components/shared/SectionHeading";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of locales) {
    const talent = getTalent(locale);
    for (const t of talent) {
      params.push({ locale, slug: t.slug });
    }
  }
  return params;
}

export default async function TalentDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("talent");
  const bt = await getTranslations("buttons");

  const talent = getTalentBySlug(slug, locale as Locale);
  if (!talent) notFound();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-dark-900 pt-24">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <Link
            href="/talent"
            className="mb-6 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-gold-500"
          >
            <ArrowLeft size={16} />
            {bt("backToList")}
          </Link>

          <div className="grid gap-8 md:grid-cols-[300px_1fr]">
            {/* Headshot */}
            <div className="relative mx-auto aspect-[3/4] w-[280px] overflow-hidden rounded-sm md:mx-0">
              <Image
                src={talent.heroImage || talent.headshotImage}
                alt={talent.name}
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>

            {/* Info */}
            <div className="flex flex-col justify-center">
              <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
                {talent.name}
              </h1>
              {talent.nameEn && talent.nameEn !== talent.name && (
                <p className="mt-2 text-lg text-white/50">{talent.nameEn}</p>
              )}

              {/* Stats */}
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {talent.height && (
                  <div>
                    <span className="text-xs uppercase tracking-widest text-white/40">
                      {t("height")}
                    </span>
                    <p className="mt-1 font-semibold text-white">
                      {talent.height}
                    </p>
                  </div>
                )}
                {talent.weight && (
                  <div>
                    <span className="text-xs uppercase tracking-widest text-white/40">
                      {t("weight")}
                    </span>
                    <p className="mt-1 font-semibold text-white">
                      {talent.weight}
                    </p>
                  </div>
                )}
                {talent.nationality && (
                  <div>
                    <span className="text-xs uppercase tracking-widest text-white/40">
                      {t("nationality")}
                    </span>
                    <p className="mt-1 font-semibold text-white">
                      {talent.nationality}
                    </p>
                  </div>
                )}
                {talent.birthDate && (
                  <div>
                    <span className="text-xs uppercase tracking-widest text-white/40">
                      {t("birthDate")}
                    </span>
                    <p className="mt-1 font-semibold text-white">
                      {talent.birthDate}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="bg-white py-12 text-dark-950">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-serif text-2xl">{t("biography")}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-neutral-600">
            {talent.biography}
          </p>
        </div>
      </section>

      {/* Representative Works */}
      {talent.representativeWorks && talent.representativeWorks.length > 0 && (
        <section className="bg-neutral-100 py-12">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeading light>{t("representativeWorks")}</SectionHeading>
            <HorizontalScroll>
              {talent.representativeWorks.map((work, i) => (
                <ContentCard
                  key={i}
                  href={
                    work.slug
                      ? `/${work.type === "film" ? "films" : "series"}/${work.slug}`
                      : "#"
                  }
                  posterImage={`/images/${work.type === "film" ? "films" : "series"}/${work.slug || "placeholder"}/poster.svg`}
                  title={`${work.title}${work.year ? ` (${work.year})` : ""}`}
                  light
                />
              ))}
            </HorizontalScroll>
          </div>
        </section>
      )}

      {/* Photo Gallery */}
      {talent.galleryImages && talent.galleryImages.length > 0 && (
        <section className="bg-white py-12">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeading light>{t("gallery")}</SectionHeading>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {talent.galleryImages.map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-[3/4] overflow-hidden rounded-sm"
                >
                  <Image
                    src={img}
                    alt={`${talent.name} photo ${i + 1}`}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
