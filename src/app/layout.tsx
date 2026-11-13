// This file: Root layout that defines the site wrapper, metadata, and global page structure.
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import profileData from "@/data/profile.json";
import type { Profile } from "@/types";

const profile = profileData as Profile;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: `${profile.nameBn} - ${profile.name} | ${profile.tagline}`,
  description: profile.description,
  applicationName: profile.name,
  keywords: ["nonprofit", "Bangladesh", "community development", "social impact", "portfolio demo"],
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: `${profile.name} | ${profile.tagline}`,
    description: "Explore community programs, projects, stories, and ways to get involved.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#075b45] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
