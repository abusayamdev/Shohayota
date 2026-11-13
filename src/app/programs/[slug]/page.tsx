// This file: Single program detail page with in-depth initiative information.
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import programsData from "@/data/programs.json";
import projectsData from "@/data/projects.json";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

interface ProgramDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return programsData.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }: ProgramDetailPageProps) {
  const { slug } = await params;
  const program = programsData.find((item) => item.slug === slug);
  if (!program) return { title: "Program Not Found | Shohayota" };
  return {
    title: `${program.title} | Shohayota`,
    description: program.shortDescription,
  };
}

export default async function ProgramDetailPage({ params }: ProgramDetailPageProps) {
  const { slug } = await params;
  const program = programsData.find((item) => item.slug === slug);
  if (!program) notFound();

  const relatedProjects = projectsData.filter(
    (project) => project.program === program.title
  );

  return (
    <div>
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <ImageWithFallback src={program.image} alt={program.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-[#124B3C]/70"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">{program.title}</h1>
          <p className="text-lg max-w-2xl mx-auto">{program.shortDescription}</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs
          items={[{ label: "Programs", href: "/programs" }, { label: program.title }]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About the Program</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">{program.description}</p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our work in this area is community-led and evidence-based. We partner closely
              with local leaders, families, and institutions to design interventions that
              respond to real needs and create lasting change.
            </p>
            <div className="bg-green-50 border border-green-100 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-[#006B4F] mb-2">How you can help</h3>
              <p className="text-gray-600 text-sm mb-4">
                Support this program through a donation, become a volunteer, or partner with
                us to expand its reach to more communities.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/donate">
                  <Button variant="primary" size="sm">Donate</Button>
                </Link>
                <Link href="/volunteer">
                  <Button variant="outline" size="sm">Volunteer</Button>
                </Link>
              </div>
            </div>
            <Link href="/programs" className="inline-flex items-center text-[#006B4F] font-medium hover:underline">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Programs
            </Link>
          </div>

          <aside>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Related Projects</h3>
              {relatedProjects.length === 0 ? (
                <p className="text-sm text-gray-500">No related projects at the moment.</p>
              ) : (
                <ul className="space-y-3">
                  {relatedProjects.map((project) => (
                    <li key={project.id}>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="flex items-center justify-between text-sm text-gray-700 hover:text-[#006B4F]"
                      >
                        <span>{project.title}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
