// Gallery photos.
// 1. Put the photo files in the /public/gallery folder.
// 2. Add a line here with the file name, e.g. image: "/gallery/training-1.jpg"
// Items with no image show a green placeholder.

export type GalleryItem = {
  title: string;
  image?: string;
};

export const gallery: GalleryItem[] = [
  { title: "Community training" },
  { title: "Education support materials" },
  { title: "Family reunification" },
  { title: "Peace education workshop" },
  { title: "Women skills acquisition" },
  { title: "School awareness campaign" },
];
