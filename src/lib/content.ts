import { type Locale } from "@/i18n/config";

export interface Film {
  slug: string;
  title: string;
  tagline?: string;
  synopsis: string;
  posterImage: string;
  heroImage: string;
  titleLogo?: string;
  trailerUrl?: string;
  rating?: string;
  genre: string[];
  releaseDate: string;
  runtime?: string;
  cast: { name: string; role: string; talentSlug?: string }[];
  director?: string;
  featured: boolean;
  order: number;
  status: "released" | "upcoming" | "in-production";
}

export interface Series {
  slug: string;
  title: string;
  tagline?: string;
  synopsis: string;
  posterImage: string;
  heroImage: string;
  titleLogo?: string;
  trailerUrl?: string;
  rating?: string;
  genre: string[];
  premiereDate: string;
  network?: string;
  seasons?: number;
  episodes?: number;
  cast: { name: string; role: string; talentSlug?: string }[];
  featured: boolean;
  order: number;
  status: "airing" | "completed" | "upcoming";
}

export interface Talent {
  slug: string;
  name: string;
  nameEn?: string;
  headshotImage: string;
  heroImage?: string;
  biography: string;
  height?: string;
  weight?: string;
  nationality?: string;
  birthDate?: string;
  representativeWorks?: {
    title: string;
    type: "film" | "series";
    slug?: string;
    year?: string;
  }[];
  galleryImages?: string[];
  socialMedia?: {
    instagram?: string;
    weibo?: string;
    twitter?: string;
  };
  featured: boolean;
  order: number;
}

export interface HeroSlide {
  backgroundImage: string;
  titleLogo?: string;
  title: string;
  subtitle?: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  order: number;
}

// Import content data
import filmsZhTW from "../../content/films/zh-TW/index.json";
import filmsEn from "../../content/films/en/index.json";
import seriesZhTW from "../../content/series/zh-TW/index.json";
import seriesEn from "../../content/series/en/index.json";
import talentZhTW from "../../content/talent/zh-TW/index.json";
import talentEn from "../../content/talent/en/index.json";
import heroZhTW from "../../content/hero/zh-TW/index.json";
import heroEn from "../../content/hero/en/index.json";

const filmsData: Record<Locale, Film[]> = {
  "zh-TW": filmsZhTW as Film[],
  en: filmsEn as Film[],
};

const seriesData: Record<Locale, Series[]> = {
  "zh-TW": seriesZhTW as Series[],
  en: seriesEn as Series[],
};

const talentData: Record<Locale, Talent[]> = {
  "zh-TW": talentZhTW as Talent[],
  en: talentEn as Talent[],
};

const heroData: Record<Locale, HeroSlide[]> = {
  "zh-TW": heroZhTW as HeroSlide[],
  en: heroEn as HeroSlide[],
};

// Films
export function getFilms(locale: Locale): Film[] {
  return (filmsData[locale] || []).sort((a, b) => a.order - b.order);
}

export function getFeaturedFilms(locale: Locale): Film[] {
  return getFilms(locale).filter((f) => f.featured);
}

export function getFilmBySlug(slug: string, locale: Locale): Film | undefined {
  return getFilms(locale).find((f) => f.slug === slug);
}

// Series
export function getAllSeries(locale: Locale): Series[] {
  return (seriesData[locale] || []).sort((a, b) => a.order - b.order);
}

export function getFeaturedSeries(locale: Locale): Series[] {
  return getAllSeries(locale).filter((s) => s.featured);
}

export function getSeriesBySlug(
  slug: string,
  locale: Locale,
): Series | undefined {
  return getAllSeries(locale).find((s) => s.slug === slug);
}

// Talent
export function getTalent(locale: Locale): Talent[] {
  return (talentData[locale] || []).sort((a, b) => a.order - b.order);
}

export function getFeaturedTalent(locale: Locale): Talent[] {
  return getTalent(locale).filter((t) => t.featured);
}

export function getTalentBySlug(
  slug: string,
  locale: Locale,
): Talent | undefined {
  return getTalent(locale).find((t) => t.slug === slug);
}

// Hero
export function getHeroSlides(locale: Locale): HeroSlide[] {
  return (heroData[locale] || []).sort((a, b) => a.order - b.order);
}
