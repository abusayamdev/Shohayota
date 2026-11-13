// This file: Events page with upcoming activities and event highlight cards.
import Link from "next/link";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SectionHeading from "@/components/ui/SectionHeading";
import eventsData from "@/data/events.json";
import newsData from "@/data/news.json";
import { formatDate } from "@/lib/utils";
import { NewsArticle } from "@/types";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

// Pull in the published news items and keep only the records tagged as events.
// This lets the page reuse the same content model for event highlights without duplicating data.
const articles = newsData as NewsArticle[];
const eventNews = articles.filter((article) => article.category === "Events");

export const metadata = {
  title: "Events | Shohayota",
  description: "Upcoming events, campaigns and event highlights from Shohayota.",
};

export default function EventsPage() {
  return (
    <div>
      {/* Top banner gives the section a clear identity and a visual introduction. */}
      <PageBanner
        title="Events"
        subtitle="Join us in our upcoming programs and initiatives"
        image="https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=1600&h=400&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb makes it easy to understand where the user is inside the site. */}
        <Breadcrumbs items={[{ label: "Events" }]} />

        <SectionHeading
          title="Upcoming Events"
          subtitle="Be part of our community activities across Bangladesh"
        />

        {/* If there are no future events, show a friendly empty state instead of a blank area. */}
        {eventsData.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg mb-12">
            <p className="text-gray-600">No upcoming events at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {/* Each event card displays summary information in a compact format. */}
            {eventsData.map((event) => (
              <div
                key={event.id}
                className="bg-white border rounded-lg shadow-sm hover:shadow-md transition-shadow p-6"
              >
                <div className="flex items-start gap-4">
                  {/* Date block gives the event a quick visual reminder at a glance. */}
                  <div className="bg-[#006B4F] text-white rounded-lg p-3 text-center min-w-[60px]">
                    <div className="text-xs uppercase">
                      {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
                    </div>
                    <div className="text-xl font-bold">
                      {new Date(event.date).getDate()}
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {event.title}
                    </h3>
                    {/* Event date and location are shown as quick metadata for easy scanning. */}
                    <p className="flex items-center text-sm text-gray-600 mb-1">
                      <Calendar className="w-4 h-4 mr-1 text-[#006B4F]" />
                      {formatDate(event.date)}
                    </p>
                    <p className="flex items-center text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mr-1 text-[#006B4F]" />
                      {event.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <SectionHeading
          title="Event Highlights"
          subtitle="Recaps and stories from our past events"
        />

        {/* This section reuses the regular news content model so event stories look consistent with the rest of the site. */}
        {eventNews.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No event highlights available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {eventNews.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center text-gray-500 text-sm mb-2">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{formatDate(article.date)}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <Link
                    href={`/news/${article.slug}`}
                    className="inline-flex items-center text-[#006B4F] font-medium hover:text-[#005a42]"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* A simple navigation link keeps the page connected to the broader news/events overview. */}
        <div className="text-center mt-12">
          <Link
            href="/news"
            className="text-[#006B4F] font-medium hover:underline"
          >
            View all News & Events →
          </Link>
        </div>
      </div>
    </div>
  );
}
