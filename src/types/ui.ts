// This file: Shared prop types for reusable UI components.
// Keeping prop contracts in one place makes component APIs explicit and reusable.
import type { ComponentProps } from "react";
import type { ButtonHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import Image from "next/image";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export type ImageWithFallbackProps = Omit<ComponentProps<typeof Image>, "src"> & {
  src: string;
};

export interface PageBannerProps {
  title: string;
  subtitle?: string;
  image?: string;
}

export interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export interface ContainerProps {
  children?: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  as?: React.ElementType;
}

export interface CardProps {
  children?: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

export interface EmptyStateProps {
  title?: string;
  description?: string;
  className?: string;
}

export interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export interface StatusBadgeProps {
  status: "Ongoing" | "Completed";
  className?: string;
}

export interface SelectFieldProps extends InputHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  children?: React.ReactNode;
}

export interface DemoNoticeProps {
  children: React.ReactNode;
  className?: string;
}
