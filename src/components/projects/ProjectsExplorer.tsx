// This file: Project explorer with search and filtering for browsing initiatives.
"use client";

import { useMemo, useState } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import ProjectCard from "@/components/cards/ProjectCard";
import { Project } from "@/types";

interface ProjectsExplorerProps {
  projects: Project[];
}

const PAGE_SIZE = 6;

export default function ProjectsExplorer({ projects }: ProjectsExplorerProps) {
  const [program, setProgram] = useState("all");
  const [district, setDistrict] = useState("all");
  const [status, setStatus] = useState("all");
  const [query, setQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [page, setPage] = useState(1);

  const programs = useMemo(
    () => Array.from(new Set(projects.map((project) => project.program))),
    [projects]
  );
  const districts = useMemo(
    () => Array.from(new Set(projects.map((project) => project.district))),
    [projects]
  );

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchesProgram = program === "all" || project.program === program;
      const matchesDistrict = district === "all" || project.district === district;
      const matchesStatus = status === "all" || project.status === status;
      const search = appliedQuery.trim().toLowerCase();
      const matchesSearch =
        search === "" ||
        project.title.toLowerCase().includes(search) ||
        project.summary.toLowerCase().includes(search) ||
        project.location.toLowerCase().includes(search);
      return matchesProgram && matchesDistrict && matchesStatus && matchesSearch;
    });
  }, [projects, program, district, status, appliedQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const resetToFirstPage = () => setPage(1);

  return (
    <div>
      {/* Filter toolbar */}
      <div className="bg-gray-50 border rounded-lg p-4 md:p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label htmlFor="program-filter" className="block text-sm font-medium text-gray-700 mb-1">
              Program
            </label>
            <select
              id="program-filter"
              value={program}
              onChange={(event) => {
                setProgram(event.target.value);
                resetToFirstPage();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#006B4F]"
            >
              <option value="all">All Programs</option>
              {programs.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="district-filter" className="block text-sm font-medium text-gray-700 mb-1">
              District
            </label>
            <select
              id="district-filter"
              value={district}
              onChange={(event) => {
                setDistrict(event.target.value);
                resetToFirstPage();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#006B4F]"
            >
              <option value="all">All Districts</option>
              {districts.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              id="status-filter"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                resetToFirstPage();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#006B4F]"
            >
              <option value="all">All Status</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <div>
            <label htmlFor="project-search" className="block text-sm font-medium text-gray-700 mb-1">
              Keyword
            </label>
            <div className="flex">
              <input
                id="project-search"
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    setAppliedQuery(query);
                    resetToFirstPage();
                  }
                }}
                placeholder="Search projects"
                className="w-full px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-[#006B4F]"
              />
              <button
                type="button"
                onClick={() => {
                  setAppliedQuery(query);
                  resetToFirstPage();
                }}
                aria-label="Search projects"
                className="px-3 bg-[#006B4F] text-white rounded-r-md hover:bg-[#005a42]"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold">{paginated.length}</span> of{" "}
            <span className="font-semibold">{filtered.length}</span> projects
          </p>
          <button
            type="button"
            onClick={() => {
              setProgram("all");
              setDistrict("all");
              setStatus("all");
              setQuery("");
              setAppliedQuery("");
              resetToFirstPage();
            }}
            className="text-sm text-[#006B4F] font-medium hover:underline"
          >
            Reset filters
          </button>
        </div>
      </div>

      {/* Results */}
      {paginated.length === 0 ? (
        <div className="text-center py-16 border rounded-lg bg-gray-50">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects found</h3>
          <p className="text-gray-600">Try adjusting your filters or search keyword.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {paginated.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-10">
          <button
            type="button"
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="p-2 border rounded-md disabled:opacity-40 hover:bg-gray-50"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              onClick={() => setPage(pageNumber)}
              aria-current={pageNumber === currentPage ? "page" : undefined}
              className={`w-10 h-10 rounded-md border text-sm font-medium ${
                pageNumber === currentPage
                  ? "bg-[#006B4F] text-white border-[#006B4F]"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {pageNumber}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="p-2 border rounded-md disabled:opacity-40 hover:bg-gray-50"
            aria-label="Next page"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
