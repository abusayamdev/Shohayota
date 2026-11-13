// This file: Reusable field component for forms with validation and label support.
import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const InputField = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, "aria-describedby": ariaDescribedBy, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="mb-1 block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <input
          id={inputId}
          className={cn(
            "w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#006B4F]",
            error && "border-red-500",
            className
          )}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : ariaDescribedBy}
          ref={ref}
          {...props}
        />
        {error && <p id={errorId} role="alert" className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);
InputField.displayName = "InputField";

export const TextareaField = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, "aria-describedby": ariaDescribedBy, ...props }, ref) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const errorId = `${textareaId}-error`;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={textareaId} className="mb-1 block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          className={cn(
            "w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#006B4F]",
            error && "border-red-500",
            className
          )}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : ariaDescribedBy}
          ref={ref}
          {...props}
        />
        {error && <p id={errorId} role="alert" className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);
TextareaField.displayName = "TextareaField";
