// Every fact here has a source in docs/01-research.md. Unverified items are flagged (see check.sh).

export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;

export type VariantId = "original" | "liposos";

export const variants: Record<
  VariantId,
  {
    id: VariantId;
    name: string;
    tagline: string;
    image: string;
    texture: string;
    profile: string;
    accent: string;
    label: { k: string; v: string }[];
    claims: string[];
    ingredients: string;
  }
> = {
  original: {
    id: "original",
    name: "Original",
    tagline: "100% coconut water",
    image: "/images/bottle-original-v2.png",
    texture: "/textures/label-original.webp",
    profile: "/textures/profile-original.json",
    accent: "#8fe3c8",
    // Source: nutrition panel on the bottle (studio photo of the label)
    label: [
      { k: "Energy", v: "60 kcal" },
      { k: "Sugar", v: "12 g" },
      { k: "Fat", v: "0 g" },
      { k: "Sodium", v: "70 mg" },
    ],
    claims: ["800 mg potassium per bottle"],
    // TODO: verify: full ingredient list of the Original variant (we only have the Liposos one)
    ingredients: "100% coconut water (per the front of the bottle).",
  },
  liposos: {
    id: "liposos",
    name: "Liposos",
    tagline: "100% coconut water with Liposos",
    image: "/images/bottle-liposos-v2.png",
    texture: "/textures/label-liposos.webp",
    profile: "/textures/profile-liposos.json",
    accent: "#f4b6bd",
    // Source: nutrition panel on the bottle (studio photo of the label)
    label: [
      { k: "Energy", v: "60 kcal" },
      { k: "Sugar", v: "9 g" },
      { k: "Fat", v: "0 g" },
      { k: "Sodium", v: "85 mg" },
    ],
    claims: ["No added sugar"],
    // Source: Open Food Facts 8853333026924 (sugar 2.57 g/100 ml x 350 ml = 9 g, matches this label)
    ingredients: "Coconut water 99.5%, with added potassium, L-carnitine and chromium. No preservatives.",
  },
};

// Scroll story: each panel is a sourced fact
export const story = [
  {
    big: "6",
    title: "Thai provinces",
    body: "Coconuts come from Prachuap Khiri Khan, Chumphon, Surat Thani, Ratchaburi, Samut Songkhram and Samut Sakhon.",
    source: "Malee press release, The Nation",
  },
  {
    big: "7",
    title: "certified suppliers",
    body: "Raw coconut water is bought only from approved, audited suppliers.",
    source: "Malee press release, The Nation",
  },
  {
    big: "Every",
    title: "batch tested",
    body: "Raw materials and finished batches are tested, and each lot can be traced back to its supplier.",
    source: "Malee press release, The Nation",
  },
  {
    big: "60",
    title: "kcal a bottle",
    body: "Both versions carry 60 kcal and 0 g fat per bottle on the nutrition label.",
    source: "Bottle label",
  },
];

export const certifications = ["FSSC 22000", "ISO 9001", "HACCP", "US FDA FSMA", "Halal", "Kosher"];

export const pros = [
  { icon: "Drop", title: "Real coconut water", body: "Labelled 100% coconut water, from Nam Hom coconuts." },
  { icon: "Lightning", title: "Light", body: "60 kcal and 0 g fat per bottle." },
  { icon: "Heartbeat", title: "Potassium", body: "The Original lists 800 mg potassium per bottle." },
  { icon: "Plant", title: "No added sugar option", body: "The Liposos version says no added sugar." },
  { icon: "SealCheck", title: "Certified factory", body: "FSSC 22000, HACCP, Halal and Kosher." },
  { icon: "Storefront", title: "Easy to buy", body: "Listed at Lotus's and on Thai marketplaces." },
] as const;

export const cons = [
  { title: "Not low calorie", body: "The label itself says it is not a low energy food." },
  { title: "Still has sugar", body: "12 g (Original) or 9 g (Liposos) of sugar per bottle." },
  { title: "Some sodium", body: "70 to 85 mg per bottle." },
  { title: "Plastic bottle", body: "Please recycle it." },
];

// TODO: verify: placeholder quotes. Replace with the studio's real taste test, names and stars.
export const reviews = [
  { stars: 5, quote: "Closest thing to drinking straight from a coconut.", who: "Studio member 1", role: "designer" },
  { stars: 4, quote: "Sweet and fragrant. Great after sport.", who: "Studio member 2", role: "developer" },
  { stars: 4, quote: "Has to be ice cold. Then it's perfect.", who: "Studio member 3", role: "tester" },
];

export const stores = [
  { name: "Lotus's", note: "Thailand, 350 ml product page", href: "https://www.lotuss.com/en/product/malee-coco-namhom-coconut-formula-100-coconut-water-350ml-75024683" },
  { name: "Lazada", note: "Thailand, search results", href: "https://www.lazada.co.th/catalog/?q=malee+coco+coconut+water" },
  { name: "Shopee", note: "Thailand, search results", href: "https://shopee.co.th/search?keyword=malee%20coco%20coconut%20water" },
  { name: "Carrefour", note: "Pakistan, 330 ml box", href: "https://carrefour.pk/mafpak/ar/coconut-water/malee-coconut-water-juice-330ml/p/175820" },
];

// TODO: verify: replace with the studio's real email
export const STUDIO_EMAIL = "studio@example.com";

export const sections = [
  ["product", "Product"],
  ["details", "Details"],
  ["pros", "Pros"],
  ["cons", "Cons"],
  ["review", "Review"],
  ["buy", "Buy"],
  ["contact", "Contact"],
] as const;
