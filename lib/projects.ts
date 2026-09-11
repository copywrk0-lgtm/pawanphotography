export type Project = {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  cover: string;
  images: string[];
  blurb: string;
};

export const projects: Project[] = [
  {
    slug: "red-rituals",
    title: "Red Rituals",
    category: "Wedding",
    location: "Delhi",
    year: "2026",
    cover: "/images/bride-red-close.jpg",
    images: [
      "/images/bride-red-close.jpg",
      "/images/bridal-jewellery.jpg",
      "/images/wedding-hands.jpg",
      "/images/ritual.jpg",
      "/images/bride-shadow.jpg",
      "/images/bridal-hands.jpg"
    ],
    blurb: "A study in vermilion, jewellery, movement and quiet in-between moments — photographed with an editorial eye but without losing the warmth of the ceremony."
  },
  {
    slug: "two-hearts-one-love",
    title: "Two Hearts, One Love",
    category: "Pre-Wedding",
    location: "Delhi NCR",
    year: "2026",
    cover: "/images/couple-dance.jpg",
    images: [
      "/images/couple-dance.jpg",
      "/images/couple-formal.jpg",
      "/images/prewedding-collage-1.jpg",
      "/images/prewedding-collage-2.jpg"
    ],
    blurb: "Easy movement, soft light and portraits that feel like the couple — not poses repeated from somebody else’s shoot."
  },
  {
    slug: "evening-in-motion",
    title: "Evening in Motion",
    category: "Celebration",
    location: "Delhi",
    year: "2026",
    cover: "/images/bride-drums.jpg",
    images: [
      "/images/bride-drums.jpg",
      "/images/groom-motion.jpg",
      "/images/lavender-portrait.jpg",
      "/images/lavender-couple.jpg",
      "/images/portrait-collage.jpg"
    ],
    blurb: "The loud part of a celebration: drums, dance floors, portraits between events and all the energy that disappears if you are a second too late."
  }
];
