import fs from "node:fs";
import path from "node:path";
import { getAllPosts, getOnlineGallery } from "@/lib/posts";
import PageBanner from "@/components/PageBanner";

export const metadata = { title: "Gallery | KAF Care Foundation" };

// Finds every photo in the /public/gallery folder.
// To add a photo to the gallery, just put it in that folder. No other step.
function getGalleryPhotos(): string[] {
  const folder = path.join(process.cwd(), "public", "gallery");
  if (!fs.existsSync(folder)) return [];

  return fs
    .readdirSync(folder)
    .filter((name) => /\.(jpe?g|png|webp)$/i.test(name)) // only picture files
    .sort() // in file name order, so name them 01, 02, 03... to control the order
    .map((name) => `/gallery/${name}`);
}

// Check for new photos at most once a minute.
export const revalidate = 60;

export default async function GalleryPage() {
  // 1. Photos dropped into the gallery folder
  const folderPhotos = getGalleryPhotos();

  // 2. Photos uploaded from the /admin gallery page
  const adminPhotos = await getOnlineGallery();

  // 3. Photos from the news posts (main photo and extra photos)
  const posts = await getAllPosts();
  const newsPhotos = posts.flatMap((post) =>
    [post.image, ...(post.images ?? [])].filter((src): src is string => Boolean(src))
  );

  // 4. Put them together and remove repeats
  const photos = Array.from(new Set([...adminPhotos, ...folderPhotos, ...newsPhotos]));

  return (
    <>
      <PageBanner title="Gallery" subtitle="Moments from our work in the communities." />

      <section className="container-page py-16">
        {photos.length === 0 ? (
          <p className="text-center text-gray-500">Photos are coming soon.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={src}
                src={src}
                alt="KAF Care Foundation at work"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm"
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
