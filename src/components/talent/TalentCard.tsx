import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Talent } from "@/lib/content";

interface TalentCardProps {
  talent: Talent;
}

export default function TalentCard({ talent }: TalentCardProps) {
  return (
    <Link href={`/talent/${talent.slug}`} className="group relative block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
        <Image
          src={talent.headshotImage}
          alt={talent.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 33vw"
          unoptimized
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />

        {/* Name */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-serif text-lg text-white md:text-xl">
            {talent.name}
          </h3>
          {talent.nameEn && talent.nameEn !== talent.name && (
            <p className="mt-1 text-xs text-white/60">{talent.nameEn}</p>
          )}
        </div>
      </div>
    </Link>
  );
}
