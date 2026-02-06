import Image from "next/image";
import { Link } from "@/i18n/navigation";

interface ContentCardProps {
  href: string;
  posterImage: string;
  title: string;
  light?: boolean;
}

export default function ContentCard({
  href,
  posterImage,
  title,
  light = false,
}: ContentCardProps) {
  return (
    <Link href={href} className="group block flex-shrink-0 w-[200px] md:w-[240px]">
      <div className="relative aspect-[2/3] overflow-hidden rounded-sm">
        <Image
          src={posterImage}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="240px"
          unoptimized
        />
      </div>
      <h3
        className={`mt-3 text-sm tracking-wide ${
          light
            ? "text-dark-950 group-hover:text-gold-600"
            : "text-white group-hover:text-gold-500"
        }`}
      >
        {title}
      </h3>
    </Link>
  );
}
