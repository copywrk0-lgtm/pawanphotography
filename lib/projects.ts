export type Project = {
  slug: string;
  title: string;
  category: string;
  location: string;
  cover: string;
  images: string[];
  blurb: string;
};

export const projects: Project[] = [
  {
    slug: "red-rituals",
    title: "Wedding Story 01",
    category: "Wedding",
    location: "Delhi",
    cover: "/images/bride-red-close.jpg",
    images: [
      "/images/bride-red-close.jpg",
      "/images/bridal-jewellery.jpg",
      "/images/wedding-hands.jpg",
      "/images/ritual.jpg",
      "/images/bride-shadow.jpg",
      "/images/bridal-hands.jpg"
    ],
    blurb: "Bridal portraits, ceremony details and the quieter frames around the rituals — photographed with an editorial eye while keeping the day itself at the centre."
  },
  {
    slug: "two-hearts-one-love",
    title: "Pre-Wedding Story 01",
    category: "Pre-Wedding",
    location: "Delhi NCR",
    cover: "/images/couple-dance.jpg",
    images: [
      "/images/couple-dance.jpg",
      "/images/couple-formal.jpg",
      "/images/prewedding-collage-1.jpg",
      "/images/prewedding-collage-2.jpg"
    ],
    blurb: "Easy movement, soft light and portraits designed around the couple rather than a fixed list of poses."
  },
  {
    slug: "evening-in-motion",
    title: "Celebration Story 01",
    category: "Celebration",
    location: "Delhi",
    cover: "/images/bride-drums.jpg",
    images: [
      "/images/bride-drums.jpg",
      "/images/groom-motion.jpg",
      "/images/lavender-portrait.jpg",
      "/images/lavender-couple.jpg",
      "/images/portrait-collage.jpg",
      "/images/christian-collage.jpg"
    ],
    blurb: "Drums, dance floors, portraits between events and the fast-moving moments that give a celebration its energy."
  }
];
