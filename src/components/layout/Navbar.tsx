// This file: Main navigation for desktop and mobile views across the website.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/projects", label: "Projects" },
  { href: "/news", label: "News" },
  { href: "/events", label: "Events" },
  { href: "/career", label: "Career" },
  { href: "/get-help", label: "Get Help" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [isOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav aria-label="Primary navigation" className="sticky top-0 z-50 border-b border-emerald-950/10 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-[68px] items-center justify-between gap-3 sm:gap-5">
          <Link
            href="/"
            className="flex min-w-0 shrink-0 items-center gap-2 text-[#075b45] focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075b45] focus-visible:ring-offset-2"
            aria-label="Shohayota home"
            onClick={() => setIsOpen(false)}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50">
              <Leaf aria-hidden="true" className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-lg font-extrabold leading-none sm:text-xl">সহায়তা</span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.16em] text-gray-500">Shohayota</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="flex items-center gap-0.5 2xl:gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`whitespace-nowrap rounded-md px-2 py-2 text-xs font-semibold transition-colors 2xl:px-2.5 2xl:text-[13px] ${
                    isActive(link.href)
                      ? "bg-emerald-50 text-[#075b45]"
                      : "text-gray-700 hover:bg-gray-50 hover:text-[#075b45]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/donate" aria-current={pathname === "/donate" ? "page" : undefined} className="ml-1 shrink-0">
                <Button variant="primary" size="sm">
                  Donate
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <Link href="/donate" className="hidden sm:block">
              <Button variant="primary" size="sm" className="px-3 sm:px-4" onClick={() => setIsOpen(false)}>Donate</Button>
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 transition hover:bg-gray-100 hover:text-[#075b45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075b45] focus-visible:ring-offset-2"
            >
              {isOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Dismiss navigation menu"
            tabIndex={-1}
            onClick={() => setIsOpen(false)}
            className="fixed inset-x-0 bottom-0 top-[68px] z-40 cursor-default bg-slate-950/30 lg:hidden"
          />
          <div
            id="mobile-navigation"
            className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-gray-100 bg-white shadow-xl lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">Explore Shohayota</p>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-[#075b45]">Hope in action</span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`flex min-h-11 items-center rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075b45] focus-visible:ring-offset-1 ${
                      isActive(link.href)
                        ? "border-emerald-100 bg-emerald-50 text-[#075b45]"
                        : "border-gray-100 text-gray-700 hover:border-emerald-100 hover:bg-emerald-50/60 hover:text-[#075b45]"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 rounded-xl bg-[#f3f7f2] p-3 sm:hidden">
                <p className="text-xs leading-5 text-gray-600">Support community-led change.</p>
                <Link href="/donate" onClick={() => setIsOpen(false)} className="shrink-0">
                  <Button variant="primary" size="sm">Donate</Button>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
