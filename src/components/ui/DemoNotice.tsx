// This file: Reusable notice for demo-only content and limitations.
import { cn } from "@/lib/utils";
import { DemoNoticeProps } from "@/types";

export default function DemoNotice({ children, className }: DemoNoticeProps) {
  return (
    <div className={cn("flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800", className)}>
      {children}
    </div>
  );
}
