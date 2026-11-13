// This file: Compact card component used to preview news articles and stories.
import Link from "next/link";
import { Calendar } from "lucide-react";
import { NewsArticle } from "@/types";
import { formatDate } from "@/lib/utils";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

interface NewsCardProps {
  article: NewsArticle;
}

export default function NewsCard({ article }: NewsCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative h-44">
        <ImageWithFallback
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center text-xs text-gray-500">
          <Calendar className="w-4 h-4 mr-1" />
          <span>{formatDate(article.date)}</span>
        </div>
        <h3 className="mb-2 line-clamp-2 text-base font-bold text-[#173b34]">{article.title}</h3>
        <p className="mb-3 line-clamp-3 text-sm leading-5 text-gray-600">{article.excerpt}</p>
        <Link
          href={`/news/${article.slug}`}
          className="text-sm font-semibold text-[#075b45] hover:text-[#005a42]"
        >
          Read More →
        </Link>
      </div>
    </article>
  );
}
