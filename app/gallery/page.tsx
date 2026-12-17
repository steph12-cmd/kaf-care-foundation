import { gallery } from "@/data/gallery";
import PageBanner from "@/components/PageBanner";

export const metadata = { title: "Gallery | KAF Care Foundation" };

export default function GalleryPage() {
  return (
    <>
      <PageBanner title="Gallery" subtitle="Moments from our work in the communities." />

      <section className="container-page grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((item) => (
          <figure key={item.title} className="overflow-hidden rounded-2xl shadow-sm">
            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.image} alt={item.title} className="h-64 w-full object-cover" />
            ) : (
              // No photo yet: show a green placeholder
              <div className="flex h-64 items-center justify-center bg-gradient-to-br from-brand-500 to-brand-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/kaf-emblem-white.svg" alt="" className="h-24 w-24 opacity-60" />
              </div>
            )}
            <figcaption className="bg-white p-4 text-sm font-medium text-brand-900">
              {item.title}
            </figcaption>
          </figure>
        ))}
      </section>
    </>
  );
}
