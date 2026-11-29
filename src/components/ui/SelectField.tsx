// This file: Reusable select field with label and validation support.
// Mirrors InputField so forms keep consistent validation UX without duplicating markup.
import { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";
import { SelectFieldProps } from "@/types";

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ className, label, error, id, "aria-describedby": ariaDescribedBy, children, ...props }, ref) => {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const errorId = `${selectId}-error`;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={selectId} className="mb-1 block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <select
          id={selectId}
          className={cn(
            "w-full rounded-md border border-gray-300 bg-white px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#006B4F]",
            error && "border-red-500",
            className
          )}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : ariaDescribedBy}
          ref={ref}
          {...props}
        >
          {children}
        </select>
        {error && <p id={errorId} role="alert" className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);
SelectField.displayName = "SelectField";
