import { useTranslations } from "next-intl";
import SectionHeading from "@/components/shared/SectionHeading";
import TalentCard from "@/components/talent/TalentCard";
import type { Talent } from "@/lib/content";

interface TalentSectionProps {
  talent: Talent[];
}

export default function TalentSection({ talent }: TalentSectionProps) {
  const t = useTranslations("home");

  if (talent.length === 0) return null;

  return (
    <section id="talent" className="scroll-mt-20 bg-neutral-100 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading light>{t("ourTalent")}</SectionHeading>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 lg:gap-6">
          {talent.map((person) => (
            <TalentCard key={person.slug} talent={person} />
          ))}
        </div>
      </div>
    </section>
  );
}
