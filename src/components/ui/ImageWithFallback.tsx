// This file: Image wrapper that falls back if a remote image fails to load.
"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";
import { ImageOff } from "lucide-react";

type ImageWithFallbackProps = Omit<ComponentProps<typeof Image>, "src"> & {
  src: string;
};

export default function ImageWithFallback({
  src,
  alt,
  className,
  onError,
  ...props
}: ImageWithFallbackProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null);

  if (failedSource === src) {
    return (
      <div
        role="img"
        aria-label={`${alt} (image unavailable)`}
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-emerald-50 to-stone-100 text-emerald-800"
      >
        <ImageOff aria-hidden="true" className="h-7 w-7 opacity-70" />
        <span className="text-xs font-medium">Image unavailable</span>
      </div>
    );
  }

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      className={className}
      onError={(event) => {
        // Keep the layout intact when a remote photo is unavailable.
        setFailedSource(src);
        onError?.(event);
      }}
    />
  );
}
