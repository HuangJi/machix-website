interface SectionHeadingProps {
  children: React.ReactNode;
  light?: boolean;
}

export default function SectionHeading({
  children,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="mb-8">
      <h2
        className={`font-serif text-3xl tracking-wide md:text-4xl ${
          light ? "text-dark-950" : "text-white"
        }`}
      >
        {children}
      </h2>
      <div className="mt-3 h-0.5 w-16 bg-gold-500" />
    </div>
  );
}
