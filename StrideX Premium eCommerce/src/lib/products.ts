import runningProX from "@/assets/running-pro-x.jpg";
import urbanStreetOne from "@/assets/urban-street-one.jpg";
import mountainTrekBoots from "@/assets/mountain-trek-boots.jpg";
import courtElite from "@/assets/court-elite.jpg";
import speedFootballPro from "@/assets/speed-football-pro.jpg";
import powerTrainingMax from "@/assets/power-training-max.jpg";

export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  colors: { name: string; hex: string }[];
  sizes: string[];
  badge?: string;
  bestSeller?: boolean;
};

export const SIZES = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"];

export const products: Product[] = [
  {
    id: "running-pro-x",
    name: "Running Pro X",
    category: "Running Shoes",
    description: "Responsive cushioning engineered for personal bests.",
    image: runningProX,
    price: 6499,
    originalPrice: 8999,
    rating: 4.9,
    reviews: 1284,
    colors: [
      { name: "Electric Blue", hex: "#2563EB" },
      { name: "Jet Black", hex: "#0a0a0a" },
    ],
    sizes: SIZES,
    badge: "28% OFF",
    bestSeller: true,
  },
  {
    id: "urban-street-one",
    name: "Urban Street One",
    category: "Lifestyle Sneakers",
    description: "Everyday premium leather for the modern city.",
    image: urbanStreetOne,
    price: 5299,
    originalPrice: 6999,
    rating: 4.8,
    reviews: 942,
    colors: [
      { name: "Cloud White", hex: "#f4f4f4" },
      { name: "Storm Grey", hex: "#9ca3af" },
    ],
    sizes: SIZES,
    badge: "24% OFF",
  },
  {
    id: "mountain-trek-boots",
    name: "Mountain Trek Boots",
    category: "Hiking Boots",
    description: "Waterproof leather, vibram grip, all-terrain confidence.",
    image: mountainTrekBoots,
    price: 8499,
    originalPrice: 11499,
    rating: 4.9,
    reviews: 612,
    colors: [
      { name: "Espresso", hex: "#5b3a29" },
      { name: "Onyx", hex: "#111111" },
    ],
    sizes: SIZES,
    badge: "26% OFF",
    bestSeller: true,
  },
  {
    id: "court-elite",
    name: "Court Elite",
    category: "Basketball Shoes",
    description: "High-top support with signature court response.",
    image: courtElite,
    price: 7299,
    originalPrice: 9499,
    rating: 4.7,
    reviews: 458,
    colors: [
      { name: "Black / Blue", hex: "#0a0a0a" },
      { name: "Ice", hex: "#e5e7eb" },
    ],
    sizes: SIZES,
    badge: "23% OFF",
  },
  {
    id: "speed-football-pro",
    name: "Speed Football Pro",
    category: "Football Boots",
    description: "Featherweight upper with precision-strike stud pattern.",
    image: speedFootballPro,
    price: 6899,
    originalPrice: 8999,
    rating: 4.8,
    reviews: 371,
    colors: [
      { name: "Electric Blue", hex: "#2563EB" },
      { name: "Volt", hex: "#c6f200" },
    ],
    sizes: SIZES,
    badge: "23% OFF",
  },
  {
    id: "power-training-max",
    name: "Power Training Max",
    category: "Training Shoes",
    description: "Stable platform built for lifts, HIIT and hybrid work.",
    image: powerTrainingMax,
    price: 5799,
    originalPrice: 7499,
    rating: 4.8,
    reviews: 528,
    colors: [
      { name: "Triple Black", hex: "#0a0a0a" },
      { name: "Graphite", hex: "#4b5563" },
    ],
    sizes: SIZES,
    badge: "22% OFF",
  },
];

export const heroProducts = products.filter((p) =>
  ["running-pro-x", "urban-street-one", "mountain-trek-boots"].includes(p.id),
);

export const categories = [
  { name: "Running Shoes", image: runningProX },
  { name: "Lifestyle Sneakers", image: urbanStreetOne },
  { name: "Training Shoes", image: powerTrainingMax },
  { name: "Basketball Shoes", image: courtElite },
  { name: "Football Boots", image: speedFootballPro },
  { name: "Hiking Boots", image: mountainTrekBoots },
];

export const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
