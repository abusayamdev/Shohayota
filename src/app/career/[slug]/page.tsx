// This file: Single job detail page for a specific listing in the careers section.
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Briefcase, ArrowLeft } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import careersData from "@/data/careers.json";

interface CareerDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return careersData.map((position) => ({ slug: position.slug }));
}

export async function generateMetadata({ params }: CareerDetailPageProps) {
  const { slug } = await params;
  const position = careersData.find((item) => item.slug === slug);
  if (!position) return { title: "Job Not Found | Shohayota" };
  return {
    title: `${position.title} | Shohayota Career`,
    description: position.description,
  };
}

export default async function CareerDetailPage({ params }: CareerDetailPageProps) {
  const { slug } = await params;
  const position = careersData.find((item) => item.slug === slug);
  if (!position) notFound();

  return (
    <div>
      <PageBanner
        title={position.title}
        subtitle="Sample Job Opening"
        image="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600&h=400&fit=crop"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs
          items={[{ label: "Career", href: "/career" }, { label: position.title }]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-4 mb-6 text-gray-600">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" /> {position.location}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="w-4 h-4" /> {position.type}
              </span>
              <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full text-xs font-medium">
                Sample Data
              </span>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Job Description</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{position.description}</p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-600 mb-8">
              {position.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-amber-900 mb-2">Demo Application</h3>
              <p className="text-amber-800 text-sm mb-4">
                This is a sample job posting. Applications are not processed through this
                demo interface. To apply conceptually, send your CV and cover letter via
                our contact form.
              </p>
              <Link href="/contact">
                <Button variant="primary" size="sm">Apply via Contact Form</Button>
              </Link>
            </div>

            <Link href="/career" className="inline-flex items-center text-[#006B4F] font-medium hover:underline">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Careers
            </Link>
          </div>

          <aside>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-3">How to Apply</h3>
              <p className="text-sm text-gray-600 mb-4">
                Please submit your CV, cover letter, and relevant documents through the
                contact form with &quot;Application - {position.title}&quot; as the subject.
              </p>
              <p className="text-xs text-gray-500">
                Real job postings and application processing require backend integration.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
