// This file: Compact card component used to preview a program or initiative.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Program } from "@/types";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

interface ProgramCardProps {
  program: Program;
}

export default function ProgramCard({ program }: ProgramCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative h-48">
        <ImageWithFallback
          src={program.image}
          alt={program.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-5">
        <h3 className="mb-2 text-lg font-bold text-[#173b34]">{program.title}</h3>
        <p className="mb-4 line-clamp-3 text-sm leading-6 text-gray-600">{program.shortDescription}</p>
        <Link
          href={`/programs/${program.slug}`}
          className="inline-flex items-center text-sm font-semibold text-[#075b45] hover:text-[#005a42]"
        >
          Learn More
          <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>
    </article>
  );
}
