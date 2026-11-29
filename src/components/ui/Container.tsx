// This file: Reusable layout container for consistent page widths and horizontal padding.
import { cn } from "@/lib/utils";
import { ContainerProps } from "@/types";

const containerSizes = {
  sm: "max-w-2xl",
  md: "max-w-3xl",
  lg: "max-w-4xl",
  xl: "max-w-5xl",
  full: "max-w-7xl",
};

export default function Container({ children, className, size = "full", as: Component = "div" }: ContainerProps) {
  const Element = Component as React.ElementType;
  return (
    <Element className={cn(containerSizes[size], "mx-auto px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </Element>
  );
}
