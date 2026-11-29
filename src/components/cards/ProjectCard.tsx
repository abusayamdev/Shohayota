// This file: Compact card component used to preview a project or campaign.
import Link from "next/link";
import { MapPin } from "lucide-react";
import { ProjectCardProps } from "@/types";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card as="article" className="group transition-all hover:-translate-y-0.5 hover:shadow-md">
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
          <StatusBadge status={project.status} />
        </div>
        <p className="mb-3 line-clamp-2 text-sm leading-5 text-gray-600">{project.summary}</p>
        <Link
          href={`/projects/${project.slug}`}
          className="text-sm font-semibold text-[#075b45] hover:text-[#005a42]"
        >
          Read More →
        </Link>
      </div>
    </Card>
  );
}
