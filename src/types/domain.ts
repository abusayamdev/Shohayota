// This file: Domain/content type definitions describing the data used throughout the website.
// Grouping content models here keeps page and component code focused on rendering.

export interface Program {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  image: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  location: string;
  status: "Ongoing" | "Completed";
  program: string;
  district: string;
}

export type NewsCategory = "News" | "Events" | "Stories" | "Notices";

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  category: NewsCategory;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface CareerPosition {
  id: string;
  slug: string;
  title: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract";
  description: string;
  requirements: string[];
}

export interface Stat {
  label: string;
  value: string;
}

export interface Profile {
  name: string;
  nameBn: string;
  tagline: string;
  description: string;
  mission: string;
  vision: string;
  contact: {
    address: string;
    phone: string;
    email: string;
  };
  socials: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
    linkedin?: string;
  };
  partners: string[];
  stats: Stat[];
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
}

export interface NavLink {
  href: string;
  label: string;
}
