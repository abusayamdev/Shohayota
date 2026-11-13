// This file: News tab component used to switch between content categories.
"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { NewsArticle, NewsCategory } from "@/types";
import { formatDate } from "@/lib/utils";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

interface NewsTabsProps {
  articles: NewsArticle[];
}

const tabs = ["All", "News", "Events", "Stories", "Notices"] as const;
type Tab = (typeof tabs)[number];

export default function NewsTabs({ articles }: NewsTabsProps) {
  const [activeTab, setActiveTab] = useState<Tab>("All");

  const filtered =
    activeTab === "All"
      ? articles
      : articles.filter((article) => article.category === (activeTab as NewsCategory));

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b mb-8" role="tablist" aria-label="News categories">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
              activeTab === tab
                ? "border-[#075b45] text-[#075b45]"
                : "border-transparent text-gray-600 hover:text-[#075b45]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 border rounded-lg bg-gray-50">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Nothing here yet</h3>
          <p className="text-gray-600">There are no items in this category right now.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((article) => (
            <article key={article.id} className="grid overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm sm:grid-cols-[220px_1fr]">
              <Link href={`/news/${article.slug}`} className="relative block min-h-44 overflow-hidden">
                <ImageWithFallback src={article.image} alt={article.title} fill className="object-cover transition-transform duration-300 hover:scale-105" />
              </Link>
              <div className="p-4 sm:p-5">
                <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5 text-[#075b45]" />{formatDate(article.date)}</span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-[#075b45]">{article.category}</span>
                </div>
                <h2 className="mb-2 text-lg font-bold leading-snug text-[#173b34]">{article.title}</h2>
                <p className="mb-3 line-clamp-2 text-sm leading-5 text-gray-600">{article.excerpt}</p>
                <Link href={`/news/${article.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-[#075b45] hover:text-[#f28a00]">
                  Read More <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
