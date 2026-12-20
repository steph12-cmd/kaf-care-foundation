// News posts. These are SAMPLE posts written from the organization profile.
// Replace them with real news. To add a post, copy one block and change the slug.
// Newest posts should go first.

export type Post = {
  slug: string; // used in the web address: /news/<slug>
  title: string;
  date: string; // YYYY-MM-DD
  excerpt: string;
  body: string[]; // each item is one paragraph
  image?: string; // main photo (optional)
  images?: string[]; // more photos (optional)
  youtube?: string; // YouTube video code (optional)
};

export const posts: Post[] = [
  {
    slug: "kano-and-jigawa-ogp-retreat",
    title: " KAF CARE FOUNDATION PARTICIPATES IN 2-DAY RETREAT OF KANO STATE OGP CIVIL SOCIETY TEAM IN DUTSE, JIGAWA STATE",
    date: "2026-12-01",
    excerpt:
      "The KAF Care Foundation is participating in the ongoing two-day retreat of the Kano State Open Government Partnership (OGP) Civil Society (CS) Team Leads and Secretaries in Dutse, Jigawa State.",
    body: [
      "The KAF Care Foundation is participating in the ongoing two-day retreat of the Kano State Open Government Partnership (OGP) Civil Society (CS) Team Leads and Secretaries in Dutse, Jigawa State.",
      "The retreat provides an opportunity for participants to strengthen collaboration, review progress, share experiences and develop strategies for improving civil society engagement in the Open Government Partnership process.",
      "KAF Care Foundation remains committed to promoting transparency, accountability, citizens' participation, good governance and inclusive development through constructive engagement and collaboration with relevant stakeholders. ",
      "Together, we can strengthen partnerships and build a more transparent, accountable and inclusive society. ",
    ],
    image: "/news/retreat-1.jpeg",
    images: ["/news/retreat-2.jpeg", "/news/retreat-3.jpeg", "/news/retreat-4.jpeg", "/news/retreat-5.jpeg", "/news/retreat-6.jpeg", "/news/retreat-7.jpeg" ],
  },
  {
    slug: "save-nigeria-orphans",
    title: "Education support materials reach children in Kano, Kwara and Anambra",
    date: "2026-11-20",
    excerpt:
      "SNOP continues to distribute education support materials to children in three states.",
    body: [
      "The Save Nigeria Orphans Project (SNOP) continues to distribute education support materials to children in Kano, Kwara and Anambra States.",
      "The project is made possible by donors and contributors who believe that every child deserves the chance to learn.",
      "Want to be part of it? Visit our Save Nigeria Orphans page to give, or get in touch to volunteer with us.",
    ],
    image: "/news/snop.jpeg",
  },
  {
    slug: "voters-awareness-campaign",
    title: "KAF CARE FOUNDATION PARTICIPATES IN NATIONAL ENGAGEMENT ON BORDER MANAGEMENT IN ABUJA",
    date: "2026-11-05",
    excerpt:
      "The KAF Care Foundation participated in the National Engagement on National Border Management held in Abuja, Nigeria.",
    body: [
      "The KAF Care Foundation participated in the National Engagement on National Border Management held in Abuja, Nigeria.",
      "The engagement provided an important opportunity for stakeholders to discuss issues surrounding effective border management, institutional collaboration, national security, safe migration and the protection of vulnerable people.",
      "As an organisation committed to human rights, human dignity, migration governance and the fight against human trafficking, KAF Care Foundation recognises that effective border management is essential to addressing cross-border challenges and protecting individuals from trafficking, exploitation and migrant smuggling.",
      "KAF Care Foundation believes that effective border management depends on strong collaboration among government institutions, security agencies and civil society. It also depends on respect for the rights and dignity of migrants and border communities, better coordination to prevent human trafficking and migrant smuggling, and effective information sharing and referral systems. Protection and support for vulnerable people, especially women and children, are central to this approach.",
      "We recognise that border management is not only a security responsibility. It needs a coordinated, humane and rights-based approach that promotes safety, dignity and national development. KAF Care Foundation remains committed to taking part in stakeholder engagements, policy discussions and joint initiatives that strengthen border governance and promote safe, orderly and regular migration in Nigeria. Safer borders, protected people, stronger institutions: a better Nigeria.",
    ],
      image: "/news/border-1.jpeg",
      images: ["/news/border-2.jpeg", "/news/border-3.jpeg", "/news/border-4.jpeg", "/news/border-5.jpeg", "/news/border-6.jpeg", "/news/border-7.jpeg", "/news/border-9.jpeg", "/news/border-10.jpeg", "/news/border-11.jpeg", "/news/border-12.jpeg", "/news/border-13.jpeg", "/news/border-15.jpeg" ],
  },
];
