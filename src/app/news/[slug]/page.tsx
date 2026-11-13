// This file: Single-news-item page used to display a full article story.
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, ArrowLeft } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import NewsCard from "@/components/cards/NewsCard";
import newsData from "@/data/news.json";
import { formatDate } from "@/lib/utils";
import { NewsArticle } from "@/types";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

const articles = newsData as NewsArticle[];

interface NewsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return { title: "Article Not Found | Shohayota" };
  return {
    title: `${article.title} | Shohayota News`,
    description: article.excerpt,
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <div>
      <section className="relative h-72 md:h-96 flex items-center justify-center overflow-hidden">
        <ImageWithFallback src={article.image} alt={article.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-[#124B3C]/70"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <span className="inline-block bg-[#FF8A00] text-white text-sm font-medium px-3 py-1 rounded-full mb-4">
            {article.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">{article.title}</h1>
          <p className="flex items-center justify-center text-gray-100">
            <Calendar className="w-4 h-4 mr-2" /> {formatDate(article.date)}
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs
          items={[{ label: "News & Events", href: "/news" }, { label: article.title }]}
        />

        <article className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-700 font-medium mb-6">{article.excerpt}</p>
          <p className="text-gray-600 leading-relaxed mb-4">{article.content}</p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Shohayota remains committed to working alongside communities to create lasting
            change. We thank our supporters, partners, and volunteers for making this work
            possible, and we look forward to expanding our impact in the months ahead.
          </p>
        </article>

        <div className="mt-8 pt-6 border-t">
          <Link href="/news" className="inline-flex items-center text-[#006B4F] font-medium hover:underline">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to News & Events
          </Link>
        </div>

        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {related.map((item) => (
                <NewsCard key={item.id} article={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
