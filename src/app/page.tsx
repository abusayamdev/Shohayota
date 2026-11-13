// This file: Homepage introducing the organization, key impact stats, and calls to action.
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Heart,
  Leaf,
  Scale,
  Shield,
  Users,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsCard from "@/components/cards/NewsCard";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import projectsData from "@/data/projects.json";
import newsData from "@/data/news.json";
import profileData from "@/data/profile.json";
import { NewsArticle, Profile, Project } from "@/types";

const projects = projectsData as Project[];
const articles = newsData as NewsArticle[];
const profile = profileData as Profile;

const stats = profile.stats;

const focusAreas = [
  { icon: Users, title: "Women Empowerment" },
  { icon: BookOpen, title: "Education" },
  { icon: Heart, title: "Healthcare" },
  { icon: Leaf, title: "Climate & Environment" },
  { icon: Briefcase, title: "Livelihood" },
  { icon: Shield, title: "Child Protection" },
  { icon: Scale, title: "Human Rights" },
  { icon: AlertTriangle, title: "Disaster Response" },
];

export default function Home() {
  const featuredProject = projects[0];
  const latestNews = articles.slice(0, 3);

  return (
    <div>
      <section className="relative flex min-h-[490px] items-center overflow-hidden md:min-h-[560px]">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1800&h=900&fit=crop"
          alt="Children smiling together in their community"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#063f32]/90 via-[#063f32]/65 to-[#063f32]/15" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-xl text-white">
            <span className="mb-4 inline-flex rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
              Hope • Dignity • Empowerment
            </span>
            <h1 className="mb-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Empowering People, Building Brighter Futures
            </h1>
            <p className="mb-7 max-w-lg text-base leading-7 text-white/90 md:text-lg">
              {profile.mission}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/donate">
                <Button variant="primary" size="md">Donate Now</Button>
              </Link>
              <Link href="/programs">
                <Button
                  variant="outline"
                  className="border-white bg-white/10 text-white hover:bg-white hover:text-[#075b45]"
                >
                  Our Programs
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-emerald-100 bg-[#eef7f1]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-emerald-200/70 px-4 py-6 sm:px-6 md:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="px-3 py-2 text-center">
              <div className="text-2xl font-extrabold text-[#075b45] md:text-3xl">{stat.value}</div>
              <div className="mt-1 text-xs font-medium text-gray-600 md:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Focus Areas"
            subtitle="We work across multiple sectors to address the diverse needs of communities."
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {focusAreas.map(({ icon: Icon, title }) => (
              <Link
                key={title}
                href="/programs"
                className="group flex min-h-24 items-center gap-3 rounded-xl border border-emerald-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md sm:p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eef7f1] text-[#075b45] transition group-hover:bg-[#075b45] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold leading-5 text-[#173b34]">{title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {featuredProject && (
        <section className="bg-[#f3f6f1] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading title="Featured Project" />
            <article className="grid overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm md:grid-cols-2">
              <div className="relative min-h-64 md:min-h-80">
                <ImageWithFallback src={featuredProject.image} alt={featuredProject.title} fill className="object-cover" />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-10">
                <span className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#075b45]">
                  {featuredProject.program}
                </span>
                <h3 className="mb-3 text-2xl font-bold leading-tight text-[#173b34] md:text-3xl">
                  {featuredProject.title}
                </h3>
                <p className="mb-5 leading-7 text-gray-600">{featuredProject.description}</p>
                <Link
                  href={`/projects/${featuredProject.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#075b45] hover:text-[#f28a00]"
                >
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-[#075b45]">From the field</p>
              <h2 className="text-2xl font-bold tracking-tight text-[#173b34] md:text-3xl">Latest News & Updates</h2>
              <p className="mt-2 text-sm text-gray-600">Stories and updates from the communities we work with.</p>
            </div>
            <Link href="/news" className="hidden items-center gap-1 text-sm font-semibold text-[#075b45] hover:text-[#f28a00] sm:flex">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {latestNews.map((article) => <NewsCard key={article.id} article={article} />)}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link href="/news" className="text-sm font-semibold text-[#075b45]">View All News →</Link>
          </div>
        </div>
      </section>

      <section className="bg-[#075b45] py-10 md:py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div>
            <h2 className="text-2xl font-bold text-white md:text-3xl">Make a Difference Today</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-emerald-50/90 md:text-base">
              Your support helps create lasting opportunities for people and communities across Bangladesh.
            </p>
          </div>
          <Link href="/donate" className="shrink-0">
            <Button variant="primary">Donate Now</Button>
          </Link>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-5 border-b border-gray-200 pb-8 md:flex-row">
            <div>
              <h2 className="text-lg font-bold text-[#173b34]">Our Partners</h2>
              <p className="mt-1 text-sm text-gray-600">Together, we create a stronger impact.</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-8 text-lg font-extrabold tracking-tight text-gray-400">
              {profile.partners.map((partner) => (
                <span key={partner} className={partner === "CARE" ? "text-[#f28a00]" : partner === "bKash" ? "text-blue-700" : ""}>
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
