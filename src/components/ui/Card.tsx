// This file: Reusable card surface for consistent borders, radius, and shadows.
// Extracting the shared card chrome keeps individual cards focused on their content
// and ensures visual consistency when card styling needs to change.
import { cn } from "@/lib/utils";
import { CardProps } from "@/types";

export default function Card({ children, className, as: Component = "div" }: CardProps) {
  const Element = Component as React.ElementType;
  // `as` allows semantic elements (article/section) while reusing the same surface styles.
  return (
    <Element className={cn("overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm", className)}>
      {children}
    </Element>
  );
}
