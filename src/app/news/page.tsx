// This file: News archive page listing recent updates and stories from the field.
import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import NewsTabs from "@/components/news/NewsTabs";
import newsData from "@/data/news.json";
import eventsData from "@/data/events.json";
import { formatDate } from "@/lib/utils";
import { NewsArticle } from "@/types";

const articles = newsData as NewsArticle[];

export const metadata = {
  title: "News & Events | Shohayota",
  description: "Read the latest news, events, stories, and notices from Shohayota.",
};

export default function NewsPage() {
  return (
    <div>
      <PageBanner
        title="News & Events"
        subtitle="Stories of impact from the field"
        image="https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=1600&h=400&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ label: "News & Events" }]} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <NewsTabs articles={articles} />
          </div>

          <aside>
            <div className="bg-gray-50 rounded-lg p-6 lg:sticky lg:top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
              <ul className="space-y-4">
                {eventsData.map((event) => (
                  <li key={event.id} className="border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                    <h3 className="font-semibold text-gray-900">{event.title}</h3>
                    <p className="flex items-center text-sm text-gray-600 mt-1">
                      <Calendar className="w-4 h-4 mr-1 text-[#006B4F]" /> {formatDate(event.date)}
                    </p>
                    <p className="flex items-center text-sm text-gray-600 mt-1">
                      <MapPin className="w-4 h-4 mr-1 text-[#006B4F]" /> {event.location}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500 mt-4">
                Event listings are sample content for this demonstration website.
              </p>
              <Link href="/volunteer" className="inline-block mt-4 text-sm font-medium text-[#006B4F] hover:underline">
                Volunteer at an event →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
