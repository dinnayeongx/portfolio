export type GalleryItem = {
  id: string;
  image: string;
  alt: string;
  caption: string;
  category: string;
};

export const GalleryData: GalleryItem[] = [
  { id: "gallery-01", image: "/gallery/4.png", alt: "Organization", caption: "Comparative Study", category: "Organization" },
  { id: "gallery-02", image: "/gallery/1.png", alt: "Competition", caption: "Software Development", category: "Competition" },
  { id: "gallery-03", image: "/gallery/2.png", alt: "Leadership", caption: "Head of Division", category: "Leadership" },
  { id: "gallery-04", image: "/gallery/3.png", alt: "Teamwork", caption: "Community Service Program (KKN)", category: "Teamwork" },
  { id: "gallery-05", image: "/gallery/6.png", alt: "Event", caption: "Bonding Organization", category: "Event" },
  { id: "gallery-06", image: "/gallery/5.png", alt: "Achievement", caption: "Arts", category: "Achievement" },
  { id: "gallery-07", image: "/gallery/7.png", alt: "Public Speaking", caption: "Goes to School", category: "Public Speaking" },
  { id: "gallery-08", image: "/gallery/8.png", alt: "Behind the Scenes", caption: "New Student Campus Orientation", category: "Behind the Scenes" },
];