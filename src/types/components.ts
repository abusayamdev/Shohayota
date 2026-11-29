// This file: Shared prop types for feature components.
// Feature prop types live here so cards and explorers share a single source of truth.
import type { NewsArticle, Project, Program } from "./domain";

export interface ProjectCardProps {
  project: Project;
}

export interface ProgramCardProps {
  program: Program;
}

export interface NewsCardProps {
  article: NewsArticle;
}

export interface ProjectsExplorerProps {
  projects: Project[];
}

export interface NewsTabsProps {
  articles: NewsArticle[];
}
