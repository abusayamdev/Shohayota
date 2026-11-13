// This file: Banner component for section-level headers and visual introductions.
import ImageWithFallback from "@/components/ui/ImageWithFallback";

interface PageBannerProps {
  title: string;
  subtitle?: string;
  image?: string;
}

export default function PageBanner({ title, subtitle, image }: PageBannerProps) {
  return (
    <section className="relative flex min-h-48 items-center overflow-hidden py-10 md:min-h-56">
      <ImageWithFallback
        src={image || "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600&h=400&fit=crop"}
        alt={title}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#073f32]/85 via-[#073f32]/60 to-[#073f32]/25"></div>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 text-white sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-100">Shohayota • Hope in action</p>
        <h1 className="mb-2 max-w-3xl text-3xl font-bold leading-tight md:text-4xl">{title}</h1>
        {subtitle && <p className="max-w-2xl text-base text-white/90 md:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}
