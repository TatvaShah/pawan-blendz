import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Pawan Blendz",
  tagline: "Fades and modern cuts from a barber in Brampton and Caledon.",
  category: "Barber",
  schemaType: "HairSalon",
  area: "Brampton and Caledon, ON",
  siteUrl: "https://pawan-blendz-ca.vercel.app",

  theme: {
    preset: "barber-bold",
  },

  hero: {
    eyebrow: "Barber in Brampton and Caledon",
    headline: "Fades and modern cuts",
    subhead: "Pawan Blendz is a barber in Brampton and Caledon, posting fades and modern cuts, with the line creating confidence through creativity. The posted location is 407 Dougall Avenue, Beeba Unisex, in Caledon. Book through Booksy, or call 437 606 9988.",
    images: [
      { src: "/images/post-1.jpg", alt: "A haircut with a textured top from Pawan Blendz", width: 720, height: 1280 },
      { src: "/images/post-6.jpg", alt: "A fade haircut with styled hair from Pawan Blendz", width: 720, height: 1280 },
      { src: "/images/post-12.jpg", alt: "A haircut with a textured top from Pawan Blendz", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Fades and modern cuts",
    "Brampton and Caledon",
    "Posted location: Beeba Unisex, Caledon",
    "Book through Booksy",
  ],

  about: {
    title: "Welcome to Pawan Blendz",
    body: [
      "Pawan Blendz is a Brampton and Caledon barber posting fades and modern cuts almost daily. The Instagram bio says creating confidence through creativity.",
      "The posted location is 407 Dougall Avenue, Beeba Unisex, in Caledon. The contact number listed in captions is 437 606 9988. Book through Booksy.",
    ],
    image: { src: "/images/post-1.jpg", alt: "A haircut with a textured top from Pawan Blendz", width: 720, height: 1280 },
  },

  menu: {
    label: "Services",
    title: "Cuts",
    variant: "list",
    showPrices: false,
    priceNote: "Prices are on the Booksy page.",
    groups: [
      {
        title: "Services",
        items: [
          { name: "Fades and modern cuts", description: "Posted in daily reels from November 13 to November 18." },
          { name: "Transformations", description: "Barber content and transformations are posted on Instagram." },
        ],
      },
    ],
    footnote: "Book through Booksy, or call 437 606 9988 as posted.",
  },

  gallery: {
    title: "Recent cuts",
    items: [
      { src: "/images/post-1.jpg", width: 720, height: 1280, alt: "A haircut with a textured top from Pawan Blendz", caption: "A modern cut", href: "https://www.instagram.com/reel/Df3n5Gjhi4P/" },
      { src: "/images/post-6.jpg", width: 720, height: 1280, alt: "A fade haircut with styled hair from Pawan Blendz", caption: "A fade", href: "https://www.instagram.com/reel/Df0jMQ-NYUF/" },
      { src: "/images/post-8.jpg", width: 640, height: 1136, alt: "A fade haircut from Pawan Blendz", caption: "A fade", href: "https://www.instagram.com/reel/Dfx58CKvPDN/" },
      { src: "/images/post-12.jpg", width: 720, height: 1280, alt: "A haircut with a textured top from Pawan Blendz", caption: "A modern cut", href: "https://www.instagram.com/reel/Dfs0OoZN67u/" },
      { src: "/images/post-3.jpg", width: 640, height: 1136, alt: "A haircut and styled hair from Pawan Blendz", caption: "A modern cut", href: "https://www.instagram.com/reel/Df3HWWttOse/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "pawan.blendz",
    embeds: ["https://www.instagram.com/reel/Df3n5Gjhi4P/", "https://www.instagram.com/reel/Df3HWWttOse/", "https://www.instagram.com/reel/Df0jMQ-NYUF/"],
  },

  order: {
    label: "How to book",
    title: "Book a cut",
    intro: "Book through Booksy, or call 437 606 9988. The posted location is 407 Dougall Avenue, Beeba Unisex, in Caledon.",
    headerCtaLabel: "Book now",
    dmMessage: "Hi Pawan Blendz! I would like to book a cut.\nPreferred day and time:\nCut:",
    links: [
      { label: "Book now", href: "https://booksy.com/en-ca/dl/show-business/30149" },
      { label: "Message on Instagram", href: "https://ig.me/m/pawan.blendz" },
    ],
    note: "Posted location: 407 Dougall Avenue, Beeba Unisex, Caledon.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Use the Booksy page linked in the Instagram bio, or call 437 606 9988." },
    { q: "Where are you?", a: "Captions list 407 Dougall Avenue, Beeba Unisex, Caledon. The bio lists Brampton, ON." },
  ],

  contact: {
    title: "Contact",
    area: "Brampton and Caledon, ON",
    address: "407 Dougall Avenue, Caledon, ON (Beeba Unisex)",
    phone: "437 606 9988",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/pawan.blendz/" },
    ],
  },

  seo: {
    title: "Pawan Blendz | Barber in Brampton and Caledon",
    description: "Brampton and Caledon barber posting fades and modern cuts. Posted location 407 Dougall Avenue, Caledon. Book on Booksy.",
    keywords: ["Pawan Blendz", "Brampton barber", "Caledon barber", "fades Brampton"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
