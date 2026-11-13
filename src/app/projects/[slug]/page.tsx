// This file: Single project detail page showing a community initiative in depth.
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, ArrowLeft } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import projectsData from "@/data/projects.json";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);
  if (!project) return { title: "Project Not Found | Shohayota" };
  return {
    title: `${project.title} | Shohayota Projects`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <div>
      <section className="relative h-72 md:h-96 flex items-center justify-center overflow-hidden">
        <ImageWithFallback src={project.image} alt={project.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-[#124B3C]/70"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-3xl">
          <span className="inline-block bg-[#FF8A00] text-white text-sm font-medium px-3 py-1 rounded-full mb-4">
            {project.program}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold mb-3">{project.title}</h1>
          <p className="text-lg text-gray-100">{project.summary}</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs
          items={[{ label: "Projects", href: "/projects" }, { label: project.title }]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Overview</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">{project.description}</p>
            <p className="text-gray-600 leading-relaxed mb-6">
              This project is implemented in partnership with local communities and
              organizations. Progress is monitored regularly, and results are shared
              transparently with supporters and stakeholders.
            </p>
            <div className="bg-green-50 border border-green-100 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-[#006B4F] mb-2">Support this project</h3>
              <p className="text-gray-600 text-sm mb-4">
                Your contribution helps us expand this work to more families and communities.
              </p>
              <Link href="/donate">
                <Button variant="primary" size="sm">Donate to this Project</Button>
              </Link>
            </div>
            <Link href="/projects" className="inline-flex items-center text-[#006B4F] font-medium hover:underline">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Projects
            </Link>
          </div>

          <aside>
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <h3 className="font-semibold text-gray-900">Project Details</h3>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">Location</p>
                <p className="flex items-center text-gray-800 font-medium">
                  <MapPin className="w-4 h-4 mr-1 text-[#006B4F]" /> {project.location}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">Status</p>
                <span className={`inline-block mt-1 px-2 py-1 rounded-full text-xs font-medium ${
                  project.status === "Ongoing"
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-200 text-gray-800"
                }`}>
                  {project.status}
                </span>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">Program</p>
                <p className="text-gray-800 font-medium">{project.program}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">District</p>
                <p className="text-gray-800 font-medium">{project.district}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
