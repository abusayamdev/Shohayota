// This file: Reusable card surface for consistent borders, radius, and shadows.
import { cn } from "@/lib/utils";
import { CardProps } from "@/types";

export default function Card({ children, className, as: Component = "div" }: CardProps) {
  const Element = Component as React.ElementType;
  return (
    <Element className={cn("overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm", className)}>
      {children}
    </Element>
  );
}
