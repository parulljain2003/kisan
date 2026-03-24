export interface Product {
  id: number;
  slug: string;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  discount: number;
  size: string;
  category: string;
  image: string;
  description: string;
  features: string[];
  usage: string;
}

export const categories = [
  "All",
  "Fertilizers",
  "Seeds",
  "Crop Protection",
  "Tools & Equipment",
  "Bio Stimulants",
  "Organic",
];

export const products: Product[] = [
  {
    id: 1,
    slug: "organic-neem-fertilizer-1kg",
    name: "Organic Neem Fertilizer",
    brand: "GreenGrow",
    price: 299,
    originalPrice: 450,
    discount: 34,
    size: "1 Kg",
    category: "Fertilizers",
    image: "https://organicbazar.net/cdn/shop/files/Neem_Cake_Powder_organic_bazar_fertilizer_organic_fertilizer_organic_bazar_fertilizers.jpg?v=1755585281&width=990",
    description:
      "Premium organic neem-based fertilizer enriched with essential micro and macro nutrients. Ideal for all types of crops and garden plants. Improves soil health and promotes strong root development.",
    features: [
      "100% organic and chemical-free",
      "Rich in nitrogen, phosphorus, and potassium",
      "Improves soil structure and water retention",
      "Natural pest deterrent properties",
      "Safe for all crops and vegetables",
    ],
    usage:
      "Mix 50g per plant or 200g per square meter into soil. Apply every 3-4 weeks during the growing season. Water thoroughly after application.",
  },
  {
    id: 2,
    slug: "nano-dap-liquid-fertilizer-500ml",
    name: "Nano DAP Liquid Fertilizer",
    brand: "AgroTech",
    price: 195,
    originalPrice: 350,
    discount: 44,
    size: "500 ml",
    category: "Fertilizers",
    image: "https://organicbazar.net/cdn/shop/files/Neem_Cake_Powder_organic_bazar_fertilizer_organic_fertilizer_organic_bazar_fertilizers.jpg?v=1755585281&width=990",
    description:
      "Advanced nano DAP liquid fertilizer for foliar application. Provides quick absorption of phosphorus and nitrogen for rapid plant growth. Suitable for all field crops and horticulture.",
    features: [
      "Nano-technology based formula",
      "Quick absorption through leaves",
      "Reduces fertilizer usage by 50%",
      "Eco-friendly and sustainable",
      "Compatible with drip irrigation systems",
    ],
    usage:
      "Dilute 4ml per liter of water. Spray on leaves during early morning or evening. Apply at 25 and 45 days after sowing.",
  },
  {
    id: 3,
    slug: "hybrid-tomato-seeds-10g",
    name: "Hybrid Tomato Seeds - Rakshita",
    brand: "SeedMaster",
    price: 120,
    originalPrice: 180,
    discount: 33,
    size: "10 g",
    category: "Seeds",
    image: "https://organicbazar.net/cdn/shop/files/TomatoSeeds_tamatarKeBeej.jpg?v=1770811704&width=990",
    description:
      "High-yield hybrid tomato seeds with excellent disease resistance. Produces large, uniform red tomatoes suitable for both fresh consumption and processing. Matures in 65-70 days.",
    features: [
      "Disease-resistant hybrid variety",
      "High fruit yield per plant",
      "Uniform size and bright red color",
      "Excellent shelf life",
      "Suitable for all seasons",
    ],
    usage:
      "Sow seeds in nursery beds 1cm deep. Transplant seedlings after 25-30 days when 4-5 leaves appear. Maintain 60cm spacing between plants.",
  },
  {
    id: 4,
    slug: "humic-acid-fulvic-acid-fertilizer-400g",
    name: "Humic Acid + Fulvic Acid 98%",
    brand: "SoilRich",
    price: 349,
    originalPrice: 450,
    discount: 22,
    size: "400 g",
    category: "Fertilizers",
    image: "https://organicbazar.net/cdn/shop/files/TomatoSeeds_tamatarKeBeej.jpg?v=1770811704&width=990",
    description:
      "Activated humic acid combined with fulvic acid at 98% concentration. Dramatically improves soil fertility and nutrient uptake. Essential for sustainable farming practices.",
    features: [
      "98% concentrated formula",
      "Enhances nutrient absorption",
      "Improves soil microbial activity",
      "Increases root growth by 40%",
      "Water-soluble for easy application",
    ],
    usage:
      "Dissolve 2-3g per liter of water. Apply through drip irrigation or foliar spray. Use every 15 days during crop cycle.",
  },
  {
    id: 5,
    slug: "neem-oil-insecticide-1l",
    name: "Cold Pressed Neem Oil Insecticide",
    brand: "BioShield",
    price: 420,
    originalPrice: 580,
    discount: 28,
    size: "1 Liter",
    category: "Crop Protection",
    image: "https://organicbazar.net/cdn/shop/files/TomatoSeeds_tamatarKeBeej.jpg?v=1770811704&width=990",
    description:
      "Pure cold-pressed neem oil with high azadirachtin content. Acts as a natural insecticide, fungicide, and miticide. Safe for organic farming and integrated pest management.",
    features: [
      "3000+ PPM azadirachtin content",
      "Controls 200+ pest species",
      "Safe for beneficial insects",
      "Certified for organic farming",
      "No chemical residues on crops",
    ],
    usage:
      "Mix 5ml per liter of water with 1ml liquid soap as emulsifier. Spray on affected plants covering both sides of leaves. Repeat every 7-10 days.",
  },
  {
    id: 6,
    slug: "npk-20-20-20-water-soluble-1kg",
    name: "NPK 20:20:20 Water Soluble Fertilizer",
    brand: "FertiMax",
    price: 420,
    originalPrice: 550,
    discount: 24,
    size: "1 Kg",
    category: "Fertilizers",
    image: "https://organicbazar.net/cdn/shop/files/Neem_Cake_Powder_organic_bazar_fertilizer_organic_fertilizer_organic_bazar_fertilizers.jpg?v=1755585281&width=990",
    description:
      "Balanced NPK 20:20:20 water-soluble fertilizer for all crops. Provides equal nutrition of nitrogen, phosphorus, and potassium for balanced plant growth. Ideal for fertigation and foliar spray.",
    features: [
      "Fully water-soluble crystals",
      "Balanced nutrition ratio",
      "Quick plant absorption",
      "No chloride or sodium",
      "Compatible with all irrigation systems",
    ],
    usage:
      "Dissolve 5g per liter of water for foliar spray or 2-3kg per acre through drip irrigation. Apply at vegetative and flowering stages.",
  },
  {
    id: 7,
    slug: "seaweed-extract-bio-stimulant-500ml",
    name: "Seaweed Extract Bio-Stimulant",
    brand: "OceanGreen",
    price: 285,
    originalPrice: 380,
    discount: 25,
    size: "500 ml",
    category: "Bio Stimulants",
    image: "https://organicbazar.net/cdn/shop/files/TomatoSeeds_tamatarKeBeej.jpg?v=1770811704&width=990",
    description:
      "Concentrated seaweed extract bio-stimulant derived from Ascophyllum nodosum. Enhances plant immunity, improves flowering and fruit setting. Rich in natural growth hormones and trace elements.",
    features: [
      "Natural seaweed-derived formula",
      "Rich in cytokinins and auxins",
      "Improves stress tolerance",
      "Enhances flower and fruit development",
      "Suitable for all crop types",
    ],
    usage:
      "Dilute 2-3ml per liter of water. Apply as foliar spray at 15-day intervals. Start application from 20 days after transplanting.",
  },
  {
    id: 8,
    slug: "garden-pruning-shears-heavy-duty",
    name: "Heavy Duty Garden Pruning Shears",
    brand: "FarmTools Pro",
    price: 599,
    originalPrice: 850,
    discount: 29,
    size: "8 inch",
    category: "Tools & Equipment",
    image: "https://organicbazar.net/cdn/shop/files/TomatoSeeds_tamatarKeBeej.jpg?v=1770811704&width=990",
    description:
      "Professional-grade pruning shears with SK5 steel blades and ergonomic non-slip grip. Perfect for cutting branches up to 20mm thick. Features a safety lock mechanism and sap groove design.",
    features: [
      "SK5 high-carbon steel blades",
      "Ergonomic cushioned grip",
      "Safety lock mechanism",
      "Sap groove for clean cuts",
      "Rust-resistant coating",
    ],
    usage:
      "Ensure blades are clean before use. Make cuts at 45-degree angle above leaf nodes. Clean and oil blades after each use. Store with safety lock engaged.",
  },
 
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "All") return products;
  return products.filter((p) => p.category === category);
}
