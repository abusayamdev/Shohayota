// This file: About page showing the organization story, mission, leadership, and governance information.
import { CheckCircle } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SectionHeading from "@/components/ui/SectionHeading";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import teamData from "@/data/team.json";
import profileData from "@/data/profile.json";
import type { Profile } from "@/types";

const profile = profileData as Profile;

export const metadata = {
  title: `About Us | ${profile.name}`,
  description: "Learn about Shohayota's story, mission, vision, values, leadership team, and governance.",
};

const values = [
  { title: "Integrity", description: "We act with honesty and transparency in all our work." },
  { title: "Inclusiveness", description: "We ensure equal participation of all communities." },
  { title: "Accountability", description: "We take responsibility for our actions and results." },
  { title: "Sustainability", description: "We build solutions that last for generations." },
];

const sections = [
  { id: "story", label: "Our Story" },
  { id: "mission", label: "Mission & Vision" },
  { id: "values", label: "Values" },
  { id: "team", label: "Team" },
  { id: "governance", label: "Governance" },
  { id: "partners", label: "Partners" },
];

export default function AboutPage() {
  return (
    <div>
      <PageBanner
        title="About Us"
        subtitle={profile.tagline}
        image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&h=400&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ label: "About Us" }]} />

        {/* Internal navigation */}
        <nav className="flex flex-wrap gap-2 mb-10 border-b pb-4">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="px-3 py-1.5 text-sm rounded-md text-gray-700 hover:bg-[#006B4F] hover:text-white transition-colors"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <section id="story" className="mb-16 scroll-mt-24">
          <SectionHeading title="Our Story" centered={false} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="relative h-72 lg:h-96 rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop"
                alt="Community volunteers working together"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-4 text-gray-600">
              <p>
                {profile.nameBn} ({profile.name}) was founded with a simple belief: every person deserves
                hope, dignity, and the opportunity to build a better life. What began as a
                small group of volunteers working in a single district has grown into a
                nationally active organization serving communities across Bangladesh.
              </p>
              <p>
                Over the years, we have worked alongside communities to address the root
                causes of poverty and inequality. Our approach combines immediate relief
                with long-term development, ensuring that the people we serve are not just
                helped today but empowered for tomorrow.
              </p>
              <p>
                Today, our work spans women&apos;s empowerment, education, healthcare,
                climate resilience, livelihood development, child protection, human rights,
                and disaster response.
              </p>
            </div>
          </div>
        </section>

        <section id="mission" className="mb-16 scroll-mt-24">
          <SectionHeading title="Mission & Vision" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#006B4F] text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-green-100">
                {profile.mission}
              </p>
            </div>
            <div className="bg-[#124B3C] text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-green-100">
                {profile.vision}
              </p>
            </div>
          </div>
        </section>

        <section id="values" className="mb-16 scroll-mt-24">
          <SectionHeading title="Core Values" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="bg-white border rounded-lg p-6 shadow-sm">
                <CheckCircle className="w-8 h-8 text-[#FF8A00] mb-3" />
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="team" className="mb-16 scroll-mt-24">
          <SectionHeading title="Leadership Team" subtitle="Meet the people guiding our mission" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamData.map((member) => (
              <div key={member.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="relative h-56">
                  <ImageWithFallback src={member.image} alt={member.name} fill className="object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-[#006B4F] text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="governance" className="mb-16 scroll-mt-24">
          <SectionHeading title="Governance" centered={false} />
          <div className="bg-gray-50 rounded-lg p-8">
            <p className="text-gray-600 mb-4">
              Shohayota is governed by a Board of Directors that provides strategic
              oversight and ensures accountability to the communities we serve and our
              supporters. An independent audit committee reviews our financial practices
              annually.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>Transparent annual financial reporting and independent audits</li>
              <li>Board-approved policies on safeguarding, ethics, and conflict of interest</li>
              <li>Community representation in program design and evaluation</li>
              <li>Regular monitoring and evaluation of all projects</li>
            </ul>
            <p className="text-gray-500 text-sm mt-6">
              Note: Governance details shown here are sample content for this demonstration website.
            </p>
          </div>
        </section>

        <section id="partners" className="scroll-mt-24">
          <SectionHeading title="Our Partners" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {["Partner 1", "Partner 2", "Partner 3", "Partner 4"].map((partner) => (
              <div key={partner} className="h-24 border rounded-lg flex items-center justify-center text-gray-400 font-semibold">
                {partner}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}


