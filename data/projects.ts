// Projects shown on the Projects page.
// status: "Ongoing" or "Completed". Add a new project by copying one block.

export type Project = {
  title: string;
  years: string;
  status: "Ongoing" | "Completed";
  support: string; // who funded or supported it
  text: string;
};

export const projects: Project[] = [
  {
    title: "Voters' Awareness Social Media Campaign",
    years: "Ongoing",
    status: "Ongoing",
    support: "KAF Care Foundation",
    text: "A social media campaign that raises awareness on the voters' power and responsibilities.",
  },
  {
    title: "Family Tracing and Reunification",
    years: "2022 to date",
    status: "Ongoing",
    support: "IOM, with the Child Protection Network",
    text: "Family tracing and reunification activities in Kano State.",
  },
  {
    title: "Save Nigeria Orphans (SNOP)",
    years: "Ongoing",
    status: "Ongoing",
    support: "Donors and contributors to the project",
    text: "Distribution of education support materials for children in Kano, Kwara and Anambra States.",
  },
  {
    title: "Youth Employment and Safe Migration Support",
    years: "2022 to date",
    status: "Ongoing",
    support: "KAF Care Foundation",
    text: "Technical support to community structures and households on youth employment, to reduce irregular migration.",
  },
  {
    title: "Income Generating Activities for Returned Migrants",
    years: "2024 to 2025",
    status: "Completed",
    support: "IOM, with CSONetMADE and CS-CRIN",
    text: "Helped returned migrants set up income generating activities.",
  },
  {
    title: "STEER Project",
    years: "2014 to 2018",
    status: "Completed",
    support: "Save the Children International",
    text: "Set up, trained and mentored Community Quality Improvement Teams in 15 communities to support vulnerable children and families.",
  },
  {
    title: "Educational Support for Vulnerable Children, Damaturu",
    years: "2014",
    status: "Completed",
    support: "KAF Care Foundation",
    text: "Educational support for vulnerable children in Damaturu, Yobe State.",
  },
  {
    title: "OVC Action Plus Up Project",
    years: "2012 to 2018",
    status: "Completed",
    support: "IHVN",
    text: "Support for orphans and vulnerable children in Kano.",
  },
  {
    title: "Women Vocational Training and Skills Centre",
    years: "2011",
    status: "Completed",
    support: "USAID/Nigeria",
    text: "A vocational training and skills acquisition centre for women in Gezawa LGA, Kano State.",
  },
  {
    title: "Piloting of Vulnerable Children Service Standards",
    years: "2011 to 2012",
    status: "Completed",
    support: "URC, Federal and Kano State Ministries of Women Affairs and Social Development, IHVN",
    text: "A quality improvement pilot of service standards for vulnerable children in Nigeria.",
  },
  {
    title: "Education, Food and Health Support for Orphans",
    years: "2011",
    status: "Completed",
    support: "Global Fund, CISHAN and AONN",
    text: "Education, food, nutrition and health support for orphans and vulnerable children in Kura and Tarauni LGAs, Kano State.",
  },
  {
    title: "Peace Education and Peace Building, North West Nigeria",
    years: "2008",
    status: "Completed",
    support: "IPCR (Presidency) and UNDP",
    text: "Peace education and peace building work around the general election in the North-West zone.",
  },
  {
    title: "Community Action Against Human Trafficking and Child Labour",
    years: "2006 to 2010",
    status: "Completed",
    support: "Netherlands Embassy",
    text: "Strengthening communities against human trafficking and child labour in Kano, Borno, Kaduna and Katsina States.",
  },
  {
    title: "School-to-School HIV/AIDS Campaigns",
    years: "2004 to 2007",
    status: "Completed",
    support: "KAF Care Foundation",
    text: "Awareness campaigns on HIV/AIDS, child abuse, child labour and neglect in schools, and peer education training for teenagers.",
  },
];
