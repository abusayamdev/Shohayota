// This file: Reusable badge for project status values.
import { cn } from "@/lib/utils";
import { StatusBadgeProps } from "@/types";

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "rounded-full px-2 py-1 text-xs font-medium",
        status === "Ongoing" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800",
        className
      )}
    >
      {status}
    </span>
  );
}
