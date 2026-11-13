// This file: Career overview page listing open positions and application details.
import Link from "next/link";
import PageBanner from "@/components/ui/PageBanner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SectionHeading from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import careersData from "@/data/careers.json";
import { MapPin, Briefcase } from "lucide-react";

export const metadata = {
  title: "Career | Shohayota",
  description: "Explore sample job openings at Shohayota and apply (demo).",
};

export default function CareerPage() {
  return (
    <div>
      <PageBanner
        title="Career Opportunities"
        subtitle="Join our team and make a difference"
        image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&h=400&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ label: "Career" }]} />

        <div className="max-w-3xl mb-10">
          <p className="text-lg text-gray-600">
            We are always looking for passionate, dedicated individuals who want to
            contribute to positive change. The positions listed below are sample openings
            for this demonstration website.
          </p>
        </div>

        <SectionHeading
          title="Current Openings"
          subtitle="All positions are marked as sample data"
        />

        <div className="space-y-4 mb-12">
          {careersData.map((position) => (
            <div
              key={position.id}
              className="bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{position.title}</h3>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {position.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" /> {position.type}
                  </span>
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full text-xs font-medium">
                    Sample
                  </span>
                </div>
              </div>
              <Link href={`/career/${position.slug}`}>
                <Button variant="secondary" size="sm">Apply Now</Button>
              </Link>
            </div>
          ))}
        </div>

        <div className="bg-[#006B4F] rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Don&apos;t see a suitable position?</h2>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Send us your CV and a cover letter. We&apos;ll keep it on file for future
            opportunities. This is a demo submission channel.
          </p>
          <Link href="/contact">
            <Button variant="primary" size="lg">Submit CV via Contact Form</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
