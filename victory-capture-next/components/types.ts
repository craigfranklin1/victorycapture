export type Photo = { src: string; alt: string; w: number; h: number };

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const PHOTOS: Photo[] = [
  { src: "https://images.unsplash.com/photo-1606313564200-ec4eac3bfe4d?q=80&w=1200&auto=format&fit=crop", alt: "Athlete in action", w: 3, h: 2 },
  { src: "https://images.unsplash.com/photo-1519669556878-63bdad8a1e01?q=80&w=1200&auto=format&fit=crop", alt: "Senior portrait", w: 2, h: 3 },
  { src: "https://images.unsplash.com/photo-1520975731046-5f73e6e9bf18?q=80&w=1200&auto=format&fit=crop", alt: "Family session", w: 3, h: 2 },
  { src: "https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?q=80&w=1200&auto=format&fit=crop", alt: "Maternity", w: 3, h: 2 },
  { src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop", alt: "Volleyball action", w: 3, h: 2 },
  { src: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=1200&auto=format&fit=crop", alt: "Creative sports portrait", w: 2, h: 3 },
  { src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop", alt: "Newborn detail", w: 3, h: 2 },
  { src: "https://images.unsplash.com/photo-1513146237118-b4f13e1d51c5?q=80&w=1200&auto=format&fit=crop", alt: "Team huddle", w: 3, h: 2 },
];

export const PRICING_BLOCKS = [
  {
    title: "Dramatic Sports",
    tagline: "Bold, cinematic, arena‑ready",
    price: "$349",
    features: [
      "1 athlete • 45–60 min on‑location",
      "Pro lighting + smoky/gel looks",
      "5 retouched hero images",
      "Online gallery + print store",
    ],
    cta: "Book Sports Portrait",
  },
  {
    title: "Senior Portraits",
    tagline: "Signature, stylish, you",
    price: "$499",
    features: [
      "2 outfits • 2 locations",
      "Up to 90 minutes",
      "10 retouched images",
      "Yearbook + print release",
    ],
    popular: true,
    cta: "Book Senior Session",
  },
  {
    title: "Family",
    tagline: "Candid + guided posing",
    price: "$399",
    features: [
      "Up to 5 people • 60 min",
      "Style guide included",
      "8 retouched images",
      "Private gallery",
    ],
    cta: "Book Family Session",
  },
  {
    title: "Maternity + Newborn",
    tagline: "Tender, timeless, true",
    price: "$749",
    features: [
      "Maternity 60 min + Newborn 90 min",
      "At home or studio",
      "12 retouched images total",
      "Keepsake slideshow",
    ],
    cta: "Book Combo",
  },
];

export const FAQS = [
  { q: "How far in advance should I book?", a: "2–4 weeks is ideal for most sessions; tournament and team days fill fast, so inquire ASAP." },
  { q: "Do you travel for tournaments?", a: "Yes — available across AZ and nationwide. Travel fees may apply based on distance and schedule." },
  { q: "Can I buy prints?", a: "Absolutely. Your gallery includes a pro print store with albums, wall art, and gifts." },
  { q: "What’s your turnaround time?", a: "Sneak peeks in 48–72 hours. Full galleries in 10–14 days (events up to 21 days)." },
];
