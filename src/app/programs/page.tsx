// This file: Programs overview page listing the key service areas and impact themes.
import PageBanner from "@/components/ui/PageBanner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SectionHeading from "@/components/ui/SectionHeading";
import ProgramCard from "@/components/cards/ProgramCard";
import programsData from "@/data/programs.json";

export const metadata = {
  title: "Programs | Shohayota",
  description: "Explore Shohayota's eight core programs: women empowerment, education, healthcare, climate, livelihood, child protection, human rights, and disaster response.",
};

export default function ProgramsPage() {
  return (
    <div>
      <PageBanner
        title="Our Programs"
        subtitle="Creating lasting change across communities"
        image="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1600&h=400&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ label: "Programs" }]} />

        <div className="max-w-3xl mb-12">
          <p className="text-lg text-gray-600">
            At Shohayota, we believe that meaningful change happens when communities are
            supported holistically. Our eight interconnected programs address the most
            pressing challenges facing communities in Bangladesh, from education and
            healthcare to climate resilience and social justice.
          </p>
        </div>

        <SectionHeading
          title="What We Do"
          subtitle="Eight focus areas working together for lasting impact"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programsData.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </div>
    </div>
  );
}
