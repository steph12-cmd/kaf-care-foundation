"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

// Links shown in the menu. Add or remove lines to change the menu.
// A link with "children" becomes a dropdown (like Projects).
type NavLink = {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
};

const links: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  {
    href: "/projects",
    label: "Projects",
    children: [
      { href: "/projects", label: "All projects" },
      { href: "/snop", label: "Save Nigeria Orphans Project" },
    ],
  },
  { href: "/partners", label: "Partners" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "News" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  // open = is the phone menu showing?
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="container-page flex items-center justify-between py-3">
        {/* Logo and name */}
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/kaf-emblem.svg" alt="" className="h-11 w-11" />
          <div className="leading-tight">
            <p className="text-lg font-bold tracking-widest text-brand-900">KAF</p>
            <p className="text-[10px] font-semibold tracking-wider text-brand-900">
              CARE FOUNDATION
            </p>

            <p className="text-[10px] font-light tracking-wider text-brand-700">
              CAC/IT/NO 19999
            </p>
          </div>
        </Link>

        {/* Menu for big screens */}
        <nav className="hidden items-center gap-6 xl:flex">
          {links.map((link) =>
            link.children ? (
              // A link with a dropdown: the sub-links show when you hover over it
              <div key={link.label} className="group relative">
                <Link
                  href={link.href}
                  className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-brand-500"
                >
                  {link.label}
                  <ChevronDown size={14} />
                </Link>
                <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="w-64 rounded-xl border border-gray-100 bg-white py-2 shadow-lg">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-500"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // A normal link
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-brand-500"
              >
                {link.label}
              </Link>
            )
          )}
          <Link href="/donate" className="btn-primary">
            Donate
          </Link>
        </nav>

        {/* Menu button for phones */}
        <button
          className="xl:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Phone menu */}
      {open && (
        <nav className="container-page flex flex-col gap-4 pb-5 xl:hidden">
          {links.map((link) => (
            <div key={link.label} className="flex flex-col gap-3">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-medium text-gray-700"
              >
                {link.label}
              </Link>
              {/* Sub-links are shown a little to the right */}
              {link.children?.filter((child) => child.href !== link.href).map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={() => setOpen(false)}
                  className="pl-5 text-sm text-gray-600"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <Link href="/donate" onClick={() => setOpen(false)} className="btn-primary text-center">
            Donate
          </Link>
        </nav>
      )}
    </header>
  );
}