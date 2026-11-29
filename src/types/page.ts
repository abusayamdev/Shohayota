// This file: Shared prop types for route/page components.

export interface SlugPageProps {
  params: Promise<{ slug: string }>;
}

export type ProgramDetailPageProps = SlugPageProps;
export type ProjectDetailPageProps = SlugPageProps;
export type NewsDetailPageProps = SlugPageProps;
export type CareerDetailPageProps = SlugPageProps;

export interface RouteErrorProps {
  error: Error & { digest?: string };
  retry: () => void;
}

export interface GlobalErrorProps {
  error: Error & { digest?: string };
  retry: () => void;
}
