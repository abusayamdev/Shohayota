// This file: Site footer containing navigation, contact details, and quick links.
import Link from "next/link";
import { Leaf } from "lucide-react";
import NewsletterSignup from "@/components/forms/NewsletterSignup";
import profileData from "@/data/profile.json";
import type { Profile } from "@/types";

const profile = profileData as Profile;

export default function Footer() {
  return (
    <footer className="bg-[#073f32] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="mb-7 rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-xs leading-5 text-emerald-100/85">
          Portfolio demo: some organization details and impact figures are illustrative. Forms and payments are not connected to a service.
        </p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <Leaf className="h-6 w-6 text-emerald-300" />
              <h3 className="text-2xl font-bold">সহায়তা</h3>
            </div>
            <p className="mb-4 max-w-md text-sm leading-6 text-emerald-100/80">
              {profile.tagline}. {profile.mission}
            </p>
            <div className="flex space-x-4">
              {profile.socials.facebook && (
                <a href={profile.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white transition hover:bg-white/20">
                  FB
                </a>
              )}
              {profile.socials.twitter && (
                <a href={profile.socials.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white transition hover:bg-white/20">
                  X
                </a>
              )}
              {profile.socials.instagram && (
                <a href={profile.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white transition hover:bg-white/20">
                  IG
                </a>
              )}
              {profile.socials.youtube && (
                <a href={profile.socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white transition hover:bg-white/20">
                  YT
                </a>
              )}
              {profile.socials.linkedin && (
                <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white transition hover:bg-white/20">
                  IN
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-base font-semibold">Explore</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm text-emerald-100/80 hover:text-white">About Us</Link></li>
              <li><Link href="/programs" className="text-sm text-emerald-100/80 hover:text-white">Programs</Link></li>
              <li><Link href="/projects" className="text-sm text-emerald-100/80 hover:text-white">Projects</Link></li>
              <li><Link href="/news" className="text-sm text-emerald-100/80 hover:text-white">News & Events</Link></li>
              <li><Link href="/career" className="text-sm text-emerald-100/80 hover:text-white">Career</Link></li>
              <li><Link href="/contact" className="text-sm text-emerald-100/80 hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-base font-semibold">Get Involved</h4>
            <ul className="space-y-2">
              <li><Link href="/donate" className="text-sm text-emerald-100/80 hover:text-white">Donate</Link></li>
              <li><Link href="/volunteer" className="text-sm text-emerald-100/80 hover:text-white">Volunteer</Link></li>
              <li><Link href="/get-help" className="text-sm text-emerald-100/80 hover:text-white">Get Help</Link></li>
            </ul>
            <div className="mt-4">
              <NewsletterSignup />
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/15 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-xs text-emerald-100/70">
              © 2026 {profile.name}. All rights reserved.
            </p>
            <div className="mt-4 flex space-x-6 text-xs md:mt-0">
              <span className="text-emerald-100/70">Privacy Policy</span>
              <span className="text-emerald-100/70">Terms of Service</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
