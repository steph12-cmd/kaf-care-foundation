import Link from "next/link";
import { Utensils, GraduationCap, HeartPulse, Home } from "lucide-react";
import { snop } from "@/data/site";
import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";
import CopyButton from "@/components/CopyButton";

export const metadata = { title: "Save Nigeria Orphans Project | KAF Care Foundation" };

// What the money pays for
const needs = [
  { title: "Food", icon: Utensils, text: "Meals and nutrition for children who go hungry." },
  { title: "Education", icon: GraduationCap, text: "School materials and support so every child can learn." },
  { title: "Healthcare", icon: HeartPulse, text: "Medical care for children who cannot afford it." },
  { title: "Shelter", icon: Home, text: "A safe place to live and grow." },
];

export default function SnopPage() {
  return (
    <>
      <PageBanner
        title={snop.name}
        subtitle="Offer your help. Give orphans and vulnerable children a brighter future."
      />

      {/* 1. Introduction and the daily amount */}
      <section className="container-page grid items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <SectionTitle label="Charity" title="Offer your help" />
          <p className="mt-5 text-lg leading-relaxed text-gray-600">
            Join us in making a difference in the lives of orphans and vulnerable children in
            Nigeria. Every small donation adds up to create a lasting impact. Together, we can
            give these children a brighter future.
          </p>
        </div>

        <div className="rounded-2xl bg-brand-900 p-8 text-center text-white">
          <p className="text-6xl font-bold text-brand-500">{snop.dailyAmount}</p>
          <p className="mt-2 text-xl font-semibold">a day</p>
          <p className="mt-4 text-sm text-brand-100">
            A daily contribution of just {snop.dailyAmount} can help provide food, education,
            healthcare and shelter to children in need.
          </p>
        </div>
      </section>

      {/* 2. Where the gift goes */}
      <section className="bg-brand-50 py-16">
        <div className="container-page">
          <SectionTitle label="Your impact" title="Where your gift goes" center />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {needs.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-6 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-500">
                  <item.icon size={28} />
                </div>
                <h3 className="font-semibold text-brand-900">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How to give */}
      <section className="container-page py-16">
        <SectionTitle label="Give today" title="How to donate" />
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {/* Bank transfer */}
          <div className="rounded-2xl bg-brand-500 p-8 text-white">
            <p className="text-sm font-semibold uppercase tracking-widest">Donate via bank transfer</p>
            <p className="mt-4 text-sm">{snop.accountName}</p>
            <p className="mt-1 text-2xl font-bold">{snop.bank}</p>
            <p className="mt-1 text-4xl font-bold tracking-wider">{snop.accountNumber}</p>
            <CopyButton text={snop.accountNumber} />
          </div>

          {/* Online card payment */}
          <div className="rounded-2xl border border-gray-200 p-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
              Or give online
            </p>
            <p className="mt-4 text-gray-600">
              Prefer to pay with your card or bank app? Use our secure online donation page.
            </p>
            <Link href="/donate" className="btn-primary mt-6">
              Donate online
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Closing message */}
      <section className="bg-brand-900 py-16 text-center text-white">
        <div className="container-page">
          <p className="mx-auto max-w-2xl text-2xl font-semibold leading-snug md:text-3xl">
            Your support matters. Let&apos;s change lives, one child at a time.
          </p>
          <p className="mt-4 text-brand-100">God bless you</p>
          <p className="mt-6 text-xl font-bold text-brand-500">{snop.hashtag}</p>
        </div>
      </section>
    </>
  );
}