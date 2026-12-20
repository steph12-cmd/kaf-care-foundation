import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { site } from "@/data/site";
import SocialLinks from "@/components/SocialLinks";

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        {/* About */}
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/kaf-emblem-white.svg" alt="" className="mb-4 h-16 w-16" />
          <p className="text-lg font-bold">{site.name}</p>
          <p className="mt-1 text-brand-100">{site.tagline}</p>
          <SocialLinks />
        </div>

        {/* Quick links */}
        <div>
          <p className="mb-4 font-semibold">Quick links</p>
          <ul className="space-y-2 text-sm text-brand-100">
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/programs">Programs</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/snop">Save Nigeria Orphans</Link></li>
            <li><Link href="/volunteer">Volunteer</Link></li>
            <li><Link href="/donate">Donate</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="mb-4 font-semibold">Contact us</p>
          <ul className="space-y-3 text-sm text-brand-100">
            <li className="flex gap-2">
              <Phone size={16} className="mt-0.5 shrink-0" /> {site.phone}
            </li>
            <li className="flex gap-2">
              <Mail size={16} className="mt-0.5 shrink-0" /> {site.emails[1]}
            </li>

            <li className="flex gap-2">
              <Mail size={16} className="mt-0.5 shrink-0" /> {site.emails[2]}
            </li>
            <li className="flex gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" /> {site.offices[0].address}
            </li>

            <li className="flex gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" /> {site.offices[1].address}
            </li>

            <li className="flex gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" /> {site.offices[2].address}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-brand-100">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}