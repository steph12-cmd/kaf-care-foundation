import { Mail, Phone, MapPin } from "lucide-react";
import { site } from "@/data/site";
import PageBanner from "@/components/PageBanner";
import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact | KAF Care Foundation" };

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact us" subtitle="We would love to hear from you." />

      <section className="container-page grid gap-12 py-16 md:grid-cols-2">
        {/* Left: details */}
        <div>
          <div className="space-y-3 text-gray-700">
            <p className="flex gap-3">
              <Phone size={18} className="mt-1 shrink-0 text-brand-500" />
              {site.contactPerson}: {site.phone}
            </p>
            {site.emails.map((email) => (
              <p key={email} className="flex gap-3">
                <Mail size={18} className="mt-1 shrink-0 text-brand-500" /> {email}
              </p>
            ))}
          </div>

          <h2 className="mb-4 mt-10 text-xl font-bold text-brand-900">Our offices</h2>
          <div className="space-y-4">
            {site.offices.map((office) => (
              <div key={office.state} className="rounded-xl bg-brand-50 p-5">
                <p className="font-semibold text-brand-900">{office.label}</p>
                <p className="mt-1 flex gap-2 text-sm text-gray-600">
                  <MapPin size={16} className="mt-0.5 shrink-0" /> {office.address}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div>
          <h2 className="mb-4 text-xl font-bold text-brand-900">Send us a message</h2>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
