// This file: Contact page containing organization details and a demo inquiry form.
import PageBanner from "@/components/ui/PageBanner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/forms/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata = {
  title: "Contact Us | Shohayota",
  description:
    "Get in touch with Shohayota. Contact information and message form (demo).",
};

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    details: [
      "House 123, Road 45, Dhanmondi",
      "Dhaka 1209, Bangladesh (Sample Address)",
    ],
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["+880 1234 567890 (Sample)", "+880 9876 543210 (Sample)"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@shohayota.org (Sample)", "contact@shohayota.org (Sample)"],
  },
  {
    icon: Clock,
    title: "Office Hours",
    details: [
      "Sunday - Thursday: 9:00 AM - 5:00 PM",
      "Friday - Saturday: Closed",
    ],
  },
];

export default function ContactPage() {
  return (
    <div>
      <PageBanner
        title="Contact Us"
        subtitle="We'd love to hear from you"
        image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&h=400&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ label: "Contact Us" }]} />

        <div className="mb-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-3 text-2xl font-bold text-[#173b34]">
              Get In Touch
            </h2>
            <p className="mb-5 text-sm leading-6 text-gray-600">
              Have questions about our work, want to partner with us, or need
              more information? Reach out using the form or contact details
              below. All contact details shown are sample placeholders.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div
                    key={info.title}
                    className="rounded-lg border border-gray-100 bg-white p-4 shadow-sm"
                  >
                    <Icon className="mb-2 h-5 w-5 text-[#075b45]" />
                    <h3 className="mb-1 text-sm font-semibold text-[#173b34]">
                      {info.title}
                    </h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-xs leading-5 text-gray-600">
                        {detail}
                      </p>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <SectionHeading
              title="Find Us"
              subtitle="Visit our office in Dhaka"
              centered={false}
            />
            <div className="relative flex min-h-[290px] items-center justify-center overflow-hidden rounded-xl border border-emerald-100 bg-[#eaf2e8] p-6">
              <div className="absolute inset-0 opacity-70" aria-hidden="true">
                <div className="absolute left-[12%] top-[-15%] h-[140%] w-7 rotate-[28deg] rounded-full border-x-4 border-white bg-[#dce8d5]" />
                <div className="absolute left-[55%] top-[-10%] h-[130%] w-8 -rotate-[35deg] rounded-full border-x-4 border-white bg-[#dce8d5]" />
                <div className="absolute left-[-10%] top-[52%] h-7 w-[120%] rotate-[-8deg] rounded-full border-y-4 border-white bg-[#dce8d5]" />
                <div className="absolute left-[-10%] top-[25%] h-6 w-[120%] rotate-[11deg] rounded-full border-y-4 border-white bg-[#dce8d5]" />
              </div> 
              <div className="relative flex flex-col items-center text-center">
                <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#075b45] text-white shadow-lg">
                  <MapPin className="h-6 w-6" />
                </span>
                <span className="rounded-lg bg-white/95 px-4 py-2 text-sm font-semibold text-[#173b34] shadow">
                  Dhanmondi, Dhaka
                </span>
                <span className="mt-2 rounded bg-white/90 px-2 py-1 text-xs text-gray-500">
                  Map preview
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-4xl rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-5 text-xl font-bold text-[#173b34]">
            Send Us a Message
          </h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
