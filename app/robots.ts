import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/donate/thank-you"] },
    sitemap: "https://kafcarefoundation.org/sitemap.xml",
  };
}