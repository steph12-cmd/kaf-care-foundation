// News posts. These are SAMPLE posts written from the organization profile.
// Replace them with real news. To add a post, copy one block and change the slug.
// Newest posts should go first.

export type Post = {
  slug: string; // used in the web address: /news/<slug>
  title: string;
  date: string; // YYYY-MM-DD
  excerpt: string;
  body: string[]; // each item is one paragraph
};

export const posts: Post[] = [
  {
    slug: "family-tracing-and-reunification",
    title: "Reuniting families in Kano State",
    date: "2026-12-01",
    excerpt:
      "Since 2022, KAF has been tracing families and reuniting children with them, together with the Child Protection Network.",
    body: [
      "Since 2022, KAF Care Foundation has carried out family tracing and reunification activities in Kano State, working with the Child Protection Network and with funding from IOM.",
      "The work helps children and young people return safely to their families and communities.",
      "Replace this sample text with a real story and photos from the field.",
    ],
  },
  {
    slug: "save-nigeria-orphans",
    title: "Education materials for children through SNOP",
    date: "2026-11-20",
    excerpt:
      "The Save Nigeria Orphans project keeps sending education support materials to children in Kano, Kwara and Anambra.",
    body: [
      "The Save Nigeria Orphans (SNOP) project distributes education support materials to children in Kano, Kwara and Anambra States.",
      "The project is supported by donors and contributors who believe every child deserves a chance to learn.",
      "Replace this sample text with real numbers and pictures from the latest distribution.",
    ],
  },
  {
    slug: "voters-awareness-campaign",
    title: "Voters' awareness campaign goes online",
    date: "2026-11-05",
    excerpt:
      "Our social media campaign helps citizens understand their power and responsibilities as voters.",
    body: [
      "KAF Care Foundation is running a social media campaign to raise awareness on the voters' power and responsibilities.",
      "Follow our pages and share the messages with your friends and family.",
      "Replace this sample text with the real campaign messages and links.",
    ],
  },
];
