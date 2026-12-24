import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "KAF Care Foundation | We Care, We Grow",
  description:
    "KAF Care Foundation supports vulnerable children, youth and women in Kano, Kwara and Yobe States, Nigeria.",
};

// This layout wraps every page: header on top, footer at the bottom.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Poppins font from Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Tells Google the site's name, so search results show it instead of the domain */}
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "KAF Care Foundation",
      alternateName: ["KAF", "KAF Care"],
      url: "https://kafcarefoundation.org",
    }),
  }}
/>
      </head>
      <body className="font-sans text-gray-800 antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
