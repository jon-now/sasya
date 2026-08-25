export type CategorySlug =
  | "manures-fertilizers"
  | "growing-media"
  | "pots-planters"
  | "hanging-pots"
  | "metal-stands"
  | "plates-accessories";

export type ProductVariant = {
  label: string;
  price?: number;
  mrp?: number;
  isAvailable?: boolean;
};

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  image: string;
  description: string;
  variants: ProductVariant[];
  usage?: string;
  keywords: string[];
  isAvailable?: boolean;
  isPublished?: boolean;
  isFeatured?: boolean;
  offerBadge?: string;
  discountPercent?: number;
};

export type Category = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
  countLabel: string;
};

const images = {
  leafy: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=82",
  pot: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=82",
  soil: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=82",
  hanging: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=900&q=82",
  stand: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=82",
  garden: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=82",
};

export const categories: Category[] = [
  {
    slug: "manures-fertilizers",
    name: "Organic Manures & Fertilizers",
    shortName: "Manures & fertilizers",
    description: "Earth-friendly nourishment for everyday growing.",
    image: "/images/fertilizers/Goat Manure Powder.png",
    countLabel: "11 products",
  },
  {
    slug: "growing-media",
    name: "Potting Mix & Growing Media",
    shortName: "Growing media",
    description: "Build the right base for roots, seedlings and blooms.",
    image: "/images/fertilizers/POTTING SOIL.png",
    countLabel: "7 products",
  },
  {
    slug: "pots-planters",
    name: "Pots & Planters",
    shortName: "Pots & planters",
    description: "Everyday nursery pots to decorative planter designs.",
    image: images.pot,
    countLabel: "7 products",
  },
  {
    slug: "hanging-pots",
    name: "Hanging Pots",
    shortName: "Hanging pots",
    description: "Bring plants up and make more room for green.",
    image: images.hanging,
    countLabel: "4 products",
  },
  {
    slug: "metal-stands",
    name: "Metal Plant Stands",
    shortName: "Metal stands",
    description: "Practical stands that give your plants a little lift.",
    image: images.stand,
    countLabel: "8 products",
  },
  {
    slug: "plates-accessories",
    name: "Plates & Accessories",
    shortName: "Plates & accessories",
    description: "Simple finishing pieces for a tidier plant setup.",
    image: images.leafy,
    countLabel: "3 products",
  },
];

export const products: Product[] = [
  {
    slug: "goat-manure-powder",
    name: "Goat Manure Powder",
    category: "manures-fertilizers",
    image: "/images/fertilizers/Goat Manure Powder.png",
    description: "A natural manure powder for garden soil and potted plants.",
    variants: [{ label: "5 Kg", price: 90 }, { label: "25 Kg", price: 250 }],
    keywords: ["goat", "manure", "organic", "fertilizer"],
  },
  {
    slug: "vermicompost",
    name: "Vermicompost",
    category: "manures-fertilizers",
    image: "/images/fertilizers/VERMI COMPOST.png",
    description: "Compost for adding organic matter to your growing routine.",
    variants: [{ label: "5 Kg", price: 80 }, { label: "25 Kg", price: 200 }],
    keywords: ["vermicompost", "compost", "organic", "fertilizer"],
  },
  {
    slug: "cow-manure",
    name: "Cow Manure",
    category: "manures-fertilizers",
    image: "/images/fertilizers/COW ORGANIC MANURE.png",
    description: "A garden manure option for soil and plant care.",
    variants: [{ label: "5 Kg", price: 90 }, { label: "25 Kg", price: 250 }],
    keywords: ["cow", "manure", "organic"],
  },
  {
    slug: "neem-powder",
    name: "Neem Powder",
    category: "manures-fertilizers",
    image: "/images/fertilizers/Neem Powder.png",
    description: "Neem powder for plant-care routines.",
    variants: [{ label: "1 Kg", price: 35 }],
    keywords: ["neem", "powder", "plant care"],
  },
  {
    slug: "bone-meal",
    name: "Bone Meal",
    category: "manures-fertilizers",
    image: "/images/fertilizers/Bone Meal.png",
    description: "A garden soil amendment available from the shop.",
    variants: [{ label: "1 Kg", price: 50 }],
    keywords: ["bone", "meal", "fertilizer"],
  },
  {
    slug: "mustard-cake-fertilizer",
    name: "Mustard Cake Fertilizer",
    category: "manures-fertilizers",
    image: "/images/fertilizers/MUSTARD CAKE FERTILIZER.png",
    description: "Mustard cake fertilizer for flowering, vegetable and fruit plants.",
    variants: [{ label: "Price on enquiry" }],
    usage: "Suitable for flowering, vegetable and fruit plants.",
    keywords: ["mustard", "cake", "fertilizer", "flowering", "vegetable", "fruit"],
  },
  {
    slug: "honge-cake",
    name: "Honge Cake",
    category: "manures-fertilizers",
    image: "/images/fertilizers/Honge Cake.png",
    description: "A natural cake fertilizer option for the home garden.",
    variants: [{ label: "Price on enquiry" }],
    keywords: ["honge", "cake", "fertilizer"],
  },
  {
    slug: "organic-rock-mineral-fertiliser",
    name: "Organic Rock Mineral Fertiliser & Soil Improver",
    category: "manures-fertilizers",
    image: "/images/fertilizers/ROCK MINERAl FERTILISER AND SOIL IMPROVER.png",
    description: "Organic rock mineral fertiliser and soil improver.",
    variants: [{ label: "Price on enquiry" }],
    keywords: ["rock", "mineral", "fertiliser", "soil improver"],
  },
  {
    slug: "epsom-salt",
    name: "Epsom Salt",
    category: "manures-fertilizers",
    image: "/images/fertilizers/EPSOM SALT.png",
    description: "An easy-to-store plant-care essential.",
    variants: [{ label: "1 Kg", price: 50 }],
    keywords: ["epsom", "salt", "plant care"],
  },
  {
    slug: "silk-worm-compost",
    name: "Silk Worm Compost",
    category: "manures-fertilizers",
    image: "/images/fertilizers/Silk Worm Compost.png",
    description: "Compost for gardeners looking to enrich their growing medium.",
    variants: [{ label: "Price on enquiry" }],
    keywords: ["silk worm", "compost", "organic"],
  },
  {
    slug: "compost-maker",
    name: "Compost Maker",
    category: "manures-fertilizers",
    image: "/images/fertilizers/COMPOST MAKER.png",
    description: "Organic accelerator for fast, odour-free kitchen and garden waste composting.",
    variants: [{ label: "Price on enquiry" }],
    usage: "Sprinkle over organic waste layers to accelerate breakdown into rich compost.",
    keywords: ["compost maker", "compost", "organic", "waste", "fertilizer"],
  },
  {
    slug: "gaarden-pros-potting-soil-all-purpose",
    name: "Gaarden Pros Potting Soil — All Purpose",
    category: "growing-media",
    image: "/images/fertilizers/POTTING SOIL.png",
    description: "All-purpose potting soil for a range of home gardening needs.",
    variants: [{ label: "5 Kg", price: 90 }, { label: "25 Kg", price: 300 }],
    keywords: ["potting soil", "soil", "all purpose", "gaarden pros"],
  },
  {
    slug: "cocopeat-powder",
    name: "Cocopeat Powder",
    category: "growing-media",
    image: "/images/fertilizers/COCO PEAT POWDER.png",
    description: "Cocopeat powder for potting and growing media mixes.",
    variants: [{ label: "5 Kg", price: 90 }, { label: "25 Kg", price: 250 }],
    keywords: ["cocopeat", "powder", "potting", "growing media"],
  },
  {
    slug: "cocopeat-block",
    name: "Cocopeat Block",
    category: "growing-media",
    image: "/images/fertilizers/Cocopeat Block.png",
    description: "Compressed cocopeat available in practical sizes.",
    variants: [{ label: "1.5 Kg", price: 90 }, { label: "3 Kg", price: 150 }, { label: "5 Kg", price: 250 }],
    keywords: ["cocopeat", "block", "growing media"],
  },
  {
    slug: "rose-mix",
    name: "Rose Mix",
    category: "growing-media",
    image: "/images/fertilizers/ROSE MIX.png",
    description: "A dedicated mix for rose-growing routines.",
    variants: [{ label: "Price on enquiry" }],
    keywords: ["rose", "mix", "potting soil"],
  },
  {
    slug: "succulent-cactus-potting-mix",
    name: "Succulent & Cactus Potting Mix",
    category: "growing-media",
    image: "/images/fertilizers/Succulent & Cactus (Potting Soil Mix).png",
    description: "Potting mix for succulent and cactus collections.",
    variants: [{ label: "Price on enquiry" }],
    keywords: ["succulent", "cactus", "potting mix"],
  },
  {
    slug: "perlite",
    name: "Perlite",
    category: "growing-media",
    image: "/images/fertilizers/Perlite (Improver Drainage & Aeration In Potting Mixes).png",
    description: "A lightweight growing-media ingredient for potting mixes.",
    variants: [{ label: "Price on enquiry" }],
    keywords: ["perlite", "growing media", "potting"],
  },
  {
    slug: "vermiculite",
    name: "Vermiculite",
    category: "growing-media",
    image: "/images/fertilizers/VERMICULITE (Improve the Aeration of Soil).png",
    description: "A growing-media ingredient for gardeners and plant enthusiasts.",
    variants: [{ label: "Price on enquiry" }],
    keywords: ["vermiculite", "growing media", "potting"],
  },
  ...[
    ["normal-pots", "Normal Pots"],
    ["nursery-pots", "Nursery Pots"],
    ["royal-pots", "Royal Pots"],
    ["square-pots", "Square Pots"],
    ["divinity-pots", "Divinity Pots"],
    ["galaxy-pots", "Galaxy Pots"],
    ["other-planter-designs", "Other Planter Designs"],
  ].map(([slug, name]) => ({
    slug,
    name,
    category: "pots-planters" as CategorySlug,
    image: images.pot,
    description: `${name} for home gardens, nurseries and plant displays.`,
    variants: [{ label: "Price on enquiry" }],
    keywords: ["pots", "planters", name.toLowerCase()],
  })),
  ...[
    ["classic-hanging-pot", "Classic Hanging Pot"],
    ["double-hook", "Double Hook"],
    ["stick-hanging", "Stick Hanging"],
    ["chain-hanging", "Chain Hanging"],
  ].map(([slug, name]) => ({
    slug,
    name,
    category: "hanging-pots" as CategorySlug,
    image: images.hanging,
    description: `${name} for adding a hanging plant display at home.`,
    variants: [{ label: "Price on enquiry" }],
    keywords: ["hanging", "pots", name.toLowerCase()],
  })),
  ...[
    ["part-1", "Part-1"],
    ["boxer", "Boxer"],
    ["indigo", "Indigo"],
    ["indigo-elite", "Indigo Elite"],
    ["2-feet-box", "2 Feet Box"],
    ["1mtr-single-tire", "1mtr Single Tire"],
    ["2-step-stand", "2 Step Stand"],
    ["3-step-stand", "3 Step Stand"],
  ].map(([slug, name]) => ({
    slug,
    name,
    category: "metal-stands" as CategorySlug,
    image: images.stand,
    description: `${name} metal plant stand for displaying your greenery.`,
    variants: [{ label: "Price on enquiry" }],
    keywords: ["plant stand", "metal", "stand", name.toLowerCase()],
  })),
  ...[
    ["round-plates", "Round Plates"],
    ["square-brown-plates", "Square Brown Plates"],
    ["plant-accessories", "Plant Accessories"],
  ].map(([slug, name]) => ({
    slug,
    name,
    category: "plates-accessories" as CategorySlug,
    image: images.pot,
    description: `${name} to complete a neat, well-kept plant setup.`,
    variants: [{ label: "Price on enquiry" }],
    keywords: ["plates", "accessories", "plant", name.toLowerCase()],
  })),
];

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
export const getCategory = (slug: CategorySlug) => categories.find((category) => category.slug === slug);
export const getProductsByCategory = (slug: CategorySlug) => products.filter((product) => product.category === slug);
export const formatPrice = (price?: number) => (price === undefined ? "Price on enquiry" : `₹${price}`);
