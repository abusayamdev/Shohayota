// This file: Volunteer page with program details and a frontend-only sign-up form.
import PageBanner from "@/components/ui/PageBanner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SectionHeading from "@/components/ui/SectionHeading";
import VolunteerForm from "@/components/forms/VolunteerForm";
import { Users, Calendar, FileText, GraduationCap } from "lucide-react";

export const metadata = {
  title: "Volunteer | Shohayota",
  description: "Join Shohayota as a volunteer and help build stronger, more inclusive communities.",
};

const opportunities = [
  {
    icon: Users,
    title: "Community Outreach",
    description: "Engage directly with families to understand needs and connect them with our services.",
  },
  {
    icon: Calendar,
    title: "Event Support",
    description: "Help organize health camps, training sessions, and community celebrations.",
  },
  {
    icon: FileText,
    title: "Content & Media",
    description: "Create stories, photos, and content to share our impact with a wider audience.",
  },
  {
    icon: GraduationCap,
    title: "Skills Training",
    description: "Share your professional skills to train and mentor community members.",
  },
];

export default function VolunteerPage() {
  return (
    <div>
      <PageBanner
        title="Volunteer With Us"
        subtitle="Your time and skills can change lives"
        image="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1600&h=400&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ label: "Volunteer" }]} />

        <SectionHeading
          title="Volunteer Opportunities"
          subtitle="Find a way to contribute that matches your skills and interests"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {opportunities.map((opportunity) => {
            const Icon = opportunity.icon;
            return (
              <div key={opportunity.title} className="bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <Icon className="w-10 h-10 text-[#006B4F] mb-3" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{opportunity.title}</h3>
                <p className="text-gray-600">{opportunity.description}</p>
              </div>
            );
          })}
        </div>

        <div className="max-w-4xl mx-auto">
          <SectionHeading
            title="Volunteer Application Form"
            subtitle="Fill out the form below to express your interest"
          />
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
            <VolunteerForm />
          </div>
        </div>
      </div>
    </div>
  );
}
