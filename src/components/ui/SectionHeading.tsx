// This file: Reusable heading component for consistent page section titles.
interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({ title, subtitle, centered = true }: SectionHeadingProps) {
  return (
    <div className={`mb-8 ${centered ? "text-center" : ""}`}>
      <h2 className="mb-2 text-2xl font-bold tracking-tight text-[#173b34] md:text-3xl">{title}</h2>
      {subtitle && (
        <p className={`max-w-3xl text-sm leading-6 text-gray-600 md:text-base ${centered ? "mx-auto" : ""}`}>{subtitle}</p>
      )}
    </div>
  );
}
