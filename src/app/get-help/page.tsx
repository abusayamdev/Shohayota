// This file: Support page with assistance options and a demo help request form.
import PageBanner from "@/components/ui/PageBanner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SectionHeading from "@/components/ui/SectionHeading";
import HelpRequestForm from "@/components/forms/HelpRequestForm";
import { Shield, HeartHandshake, Lock } from "lucide-react";

export const metadata = {
  title: "Get Help | Shohayota",
  description: "Support services and confidential assistance from Shohayota. Demo form only.",
};

const supportCards = [
  {
    icon: Shield,
    title: "Report Violence",
    description: "If you or someone is facing violence, reach out so we can help direct to appropriate support.",
  },
  {
    icon: HeartHandshake,
    title: "Seek Support",
    description: "We help connect communities with services related to protection, healthcare, and basic needs.",
  },
  {
    icon: Lock,
    title: "Confidential Process",
    description: "Your safety and privacy matter. We respect confidentiality while ensuring appropriate referrals.",
  },
];

export default function GetHelpPage() {
  return (
    <div>
      <PageBanner
        title="Get Help"
        subtitle="We are here to listen and support"
        image="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1600&h=400&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ label: "Get Help" }]} />

        <div className="max-w-3xl mb-10">
          <p className="text-lg text-gray-600">
            If you or someone you know needs support, please use the form below. Your
            safety is our priority. In case of an emergency, please contact local
            authorities or emergency services immediately.
          </p>
        </div>

        <SectionHeading
          title="How We Can Help"
          subtitle="Our approach focuses on safety, dignity, and appropriate referrals"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {supportCards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="bg-white border rounded-lg p-6 shadow-sm">
                <Icon className="w-10 h-10 text-[#006B4F] mb-3" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{card.title}</h3>
                <p className="text-gray-600 text-sm">{card.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Privacy & Confidentiality</h2>
          <p className="text-gray-600 text-sm mb-3">
            We treat information shared with care. However, in this frontend-only
            demonstration phase, reports are not securely delivered or stored. Please do
            not share full ID numbers or extremely sensitive details here.
          </p>
          <p className="text-xs text-gray-500">
            This is clearly labeled as a demo so it can be safely replaced with a secure
            backend and referral system later.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <SectionHeading
            title="Request Support"
            subtitle="Use this demo form to share your request"
          />
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
            <HelpRequestForm />
          </div>
        </div>
      </div>
    </div>
  );
}
