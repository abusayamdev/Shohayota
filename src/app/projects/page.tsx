// This file: Projects directory where visitors can browse key initiatives and filters.
import PageBanner from "@/components/ui/PageBanner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ProjectsExplorer from "@/components/projects/ProjectsExplorer";
import projectsData from "@/data/projects.json";
import { Project } from "@/types";

const projects = projectsData as Project[];

export const metadata = {
  title: "Projects | Shohayota",
  description: "Browse Shohayota's development projects across Bangladesh. Filter by program, district, status, and keyword.",
};

export default function ProjectsPage() {
  return (
    <div>
      <PageBanner
        title="Our Projects"
        subtitle="Real change, one community at a time"
        image="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600&h=400&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ label: "Projects" }]} />

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Projects Across Bangladesh
            </h2>
            <p className="text-gray-600">
              We currently have <span className="font-semibold text-[#006B4F]">{projects.length}</span>{" "}
              sample projects listed on this demonstration website. Use the filters below
              to find projects by program, district, status, or keyword.
            </p>
          </div>
          <div className="bg-green-50 rounded-lg px-6 py-4 text-center">
            <div className="text-3xl font-bold text-[#006B4F]">{projects.length}</div>
            <div className="text-sm text-gray-600">Total Projects</div>
          </div>
        </div>

        <ProjectsExplorer projects={projects} />
      </div>
    </div>
  );
}
