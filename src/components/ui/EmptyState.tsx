// This file: Reusable empty-state block for lists and search results.
// A single empty state avoids divergent messaging/layout and makes "no results" states
// consistent across pages.
import { cn } from "@/lib/utils";
import { EmptyStateProps } from "@/types";

export default function EmptyState({ title, description, className }: EmptyStateProps) {
  return (
    <div className={cn("rounded-lg border bg-gray-50 px-6 py-16 text-center", className)}>
      {/* Title is optional so callers can keep their original minimal copy when needed. */}
      {title && <h3 className="mb-2 text-xl font-semibold text-gray-900">{title}</h3>}
      {description && <p className="text-gray-600">{description}</p>}
    </div>
  );
}
