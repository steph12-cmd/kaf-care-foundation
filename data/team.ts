// Members and staff shown on the About page.
//
// For each person:
// 1. Put their photo in the /public/team folder (a portrait or square photo works best).
// 2. Fill in name, role and image below. The image line is: image: "/team/file-name.jpg"
// People with no image show their initials until a photo is added.
// To add a person, copy one block. To remove one, delete its block.

export type Member = {
  name: string;
  role: string;
  image?: string;
};

export const team: Member[] = [
  { name: "Asaju Kolawole", role: "CEO", image: "/team/kola-asaju.png" },
  { name: "Asaju Funke", role: "BOT MEMBER", image: "/team/asaju-funke.png" },
  { name: "Abdulkadir Muhammad Bala", role: "BOT MEMBER", image: "/team/mohammed.png" },
  { name: "AMB Maryam Hassan", role: "BOT MEMBER", image: "/team/maryam-hassan.png" },
  { name: "Bayo Ibitogbe", role: "DIRECTOR, FINANCE & ADMINISTRATION", image: "/team/bayo-ibitogbe.png" },
  { name: "John Meme", role: "SENIOR MANAGER, MONITORING & EVALUATION", image: "/team/john-meme.png" },
  { name: "Segun Jolupinyan", role: "ACCOUNT MANAGER", image: "/team/segun.png" },
  { name: "Olubukola Enitan Guyit", role: "PROGRAM OFFICER", image: "/team/olubukola-enitan-guyit.png" },
  { name: "Asaju Bethel", role: "YOUTH DEVELOPMENT MANAGER", image: "/team/asaju-bethel.png" },
  { name: "Olufunke Omojeje", role: "SENIOR MANAGER, WOMEN DEVELOPMENT", image: "/team/olufunke-omojeje.png" },
  { name: "Ibrahim, Bala Kosawa", role: "MANAGER, CASE MANAGEMENT", image: "/team/ibrahim-bala.png" },
    { name: "Frank Chisom Emmanuel", role: "COMMUNICATION & SOCIAL MEDIA MANAGER", image: "/team/frank.jpeg" },
];