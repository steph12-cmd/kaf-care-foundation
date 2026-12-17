// Slides for the home page carousel.
//
// To add a photo:
// 1. Put the picture in the /public/hero folder (wide pictures work best, at least 1600px wide).
// 2. Add the file name below, e.g. image: "/hero/children-smiling.jpg"
// Slides with no image show a green background until a photo is added.

export type HeroSlide = {
  title: string;
  text: string;
  image?: string;
};

export const heroSlides: HeroSlide[] = [
  {
    title: "We Care, We Grow",
    text: "An efficient society that supports every person, particularly children, youth and women to fulfil their potentials.",
    image: "/hero/ladies.jpg",
  },
  {
    title: "Empowering women and youth",
    text: "We train and support women and young people with skills, jobs and income-generating activities.",
    image: "/hero/women.jpg",
  },
  {
    title: "Every child deserves protection",
    text: "We work against child abuse, child labour and trafficking, and support vulnerable children to learn and thrive.",
    image: "/hero/children.jpg",
  },
];