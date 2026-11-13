// This file: Donation page presenting support options and a frontend-only giving flow.
import PageBanner from "@/components/ui/PageBanner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import DonationWidget from "@/components/forms/DonationWidget";
import { BookOpen, Heart, Briefcase, Shield } from "lucide-react";

export const metadata = {
  title: "Donate | Shohayota",
  description: "Support Shohayota's work with a one-time or monthly donation. This is a frontend demonstration.",
};

const impactCards = [
  {
    icon: BookOpen,
    title: "Education for Children",
    description: "৳1,000 can provide school supplies and learning materials for a child for a month.",
  },
  {
    icon: Heart,
    title: "Healthcare for Communities",
    description: "৳2,500 can help fund a mobile health clinic visit to a remote village.",
  },
  {
    icon: Briefcase,
    title: "Livelihood for Families",
    description: "৳5,000 can support skills training for a family to build a sustainable income.",
  },
  {
    icon: Shield,
    title: "A Safer, More Inclusive Society",
    description: "Your support helps protect vulnerable children and promote equal rights for all.",
  },
];

export default function DonatePage() {
  return (
    <div>
      <PageBanner
        title="Support Our Work"
        subtitle="Your generosity creates lasting change"
        image="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600&h=400&fit=crop"
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Donate" }]} />

        <section className="mx-auto mb-12 max-w-2xl">
          <div className="mb-6 text-center">
            <h2 className="mb-2 text-2xl font-bold text-[#173b34]">Your Gift Makes a Difference</h2>
            <p className="text-sm leading-6 text-gray-600">
              Choose a one-time or monthly gift to support lasting change for communities across Bangladesh.
            </p>
          </div>
          <div>
            <DonationWidget />
          </div>
        </section>

        <section>
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-[#173b34]">Your Support Creates Impact</h2>
            <p className="mt-2 text-sm text-gray-600">Every contribution helps create more opportunity and safety.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {impactCards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="rounded-xl border border-gray-100 bg-white p-5 text-center shadow-sm">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50">
                    <Icon className="h-6 w-6 text-[#075b45]" />
                  </div>
                  <h3 className="mb-2 font-semibold text-[#173b34]">{card.title}</h3>
                  <p className="text-sm leading-5 text-gray-600">{card.description}</p>
                </article>
              );
            })}
          </div>
          <p className="mt-5 text-center text-xs text-gray-500">
            Impact descriptions are illustrative sample content for this demonstration.
          </p>
        </section>
      </div>
    </div>
  );
}
