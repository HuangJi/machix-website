"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import CTAButton from "@/components/shared/CTAButton";
import type { HeroSlide } from "@/lib/content";

interface HeroCarouselProps {
  slides: HeroSlide[];
}

export default function HeroCarousel({ slides }: HeroCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 6000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  if (slides.length === 0) return null;

  return (
    <section className="relative h-[80vh] min-h-[500px] overflow-hidden">
      <div ref={emblaRef} className="h-full">
        <div className="flex h-full">
          {slides.map((slide, index) => (
            <div key={index} className="relative min-w-0 flex-[0_0_100%]">
              {/* Background Image */}
              <Image
                src={slide.backgroundImage}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
                unoptimized
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-dark-950/90 via-dark-950/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="mx-auto w-full max-w-7xl px-6">
                  <h1 className="font-serif text-4xl font-bold tracking-wide text-white md:text-6xl lg:text-7xl">
                    {slide.title}
                  </h1>
                  {slide.subtitle && (
                    <p className="mt-4 text-sm tracking-wider text-gold-500 md:text-base">
                      {slide.subtitle}
                    </p>
                  )}
                  <div className="mt-8 flex flex-wrap gap-4">
                    <CTAButton href={slide.ctaPrimary.href} variant="filled">
                      {slide.ctaPrimary.label}
                    </CTAButton>
                    {slide.ctaSecondary && (
                      <CTAButton
                        href={slide.ctaSecondary.href}
                        variant="outlined"
                        external
                      >
                        {slide.ctaSecondary.label}
                      </CTAButton>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Tabs */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 left-0 right-0">
          <div className="mx-auto flex max-w-3xl items-center justify-center gap-1 px-6">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className="flex-1 px-2 py-2 text-center"
                aria-label={slide.title}
              >
                <span
                  className={`block text-xs tracking-widest transition-colors ${
                    selectedIndex === index
                      ? "text-white"
                      : "text-white/40 hover:text-white/60"
                  }`}
                >
                  {slide.title}
                </span>
                <div className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full bg-gold-500 transition-all duration-300 ${
                      selectedIndex === index ? "w-full" : "w-0"
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
