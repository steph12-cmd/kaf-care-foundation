import { Facebook, Instagram, Twitter, Youtube, Linkedin, MessageCircle } from "lucide-react";
import { socials } from "@/data/site";

// Which icon goes with which name in data/site.ts
const icons = {
  Facebook: Facebook,
  Instagram: Instagram,
  X: Twitter,
  YouTube: Youtube,
  LinkedIn: Linkedin,
  WhatsApp: MessageCircle,
};

// A row of round social media icons. Only the links you filled in are shown.
export default function SocialLinks() {
  const filledIn = socials.filter((social) => social.url);

  // No links yet: show nothing
  if (filledIn.length === 0) return null;

  return (
    <div className="mt-5">
      <p className="mb-3 text-sm font-semibold">Follow us</p>
      <div className="flex flex-wrap gap-3">
        {filledIn.map((social) => {
          const Icon = icons[social.name as keyof typeof icons];

          return (
            <a
              key={social.name}
              href={social.url}
              target="_blank" // opens in a new tab
              rel="noopener noreferrer"
              aria-label={social.name}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand-500"
            >
              <Icon size={18} />
            </a>
          );
        })}
      </div>
    </div>
  );
}