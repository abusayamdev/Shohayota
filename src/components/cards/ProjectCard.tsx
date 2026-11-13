// This file: Compact card component used to preview a project or campaign.
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Project } from "@/types";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative h-44">
        <ImageWithFallback
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="mb-2 text-base font-bold text-[#173b34]">{project.title}</h3>
        <div className="flex items-center text-gray-600 mb-2">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{project.location}</span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-[#006B4F] font-medium">{project.program}</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            project.status === "Ongoing" 
              ? "bg-green-100 text-green-800" 
              : "bg-gray-100 text-gray-800"
          }`}>
            {project.status}
          </span>
        </div>
        <p className="mb-3 line-clamp-2 text-sm leading-5 text-gray-600">{project.summary}</p>
        <Link
          href={`/projects/${project.slug}`}
          className="text-sm font-semibold text-[#075b45] hover:text-[#005a42]"
        >
          Read More →
        </Link>
      </div>
    </article>
  );
}
