import tomato from "@/assets/p-tomato.jpg";
import onion from "@/assets/p-onion.jpg";
import grapes from "@/assets/p-grapes.jpg";
import spinach from "@/assets/p-spinach.jpg";
import mango from "@/assets/p-mango.jpg";
import potato from "@/assets/p-potato.jpg";
import rice from "@/assets/p-rice.jpg";
import carrot from "@/assets/p-carrot.jpg";

export type Product = {
  id: string;
  name: string;
  sub: string;
  price: number;
  mrp: number;
  unit: string;
  image: string;
  category: "Vegetables" | "Fruits" | "Grains" | "Leafy" | "Pulses" | "Herbs";
  rating: number;
  reviews: number;
  badge?: "Farm Fresh" | "Organic" | "Bestseller" | "New";
  delivery: string;
  description: string;
};

export const products: Product[] = [
  { id: "tomato", name: "Premium Tomatoes", sub: "Grade A · Pune Rural", price: 22, mrp: 35, unit: "1 kg", image: tomato, category: "Vegetables", rating: 4.6, reviews: 1280, badge: "Farm Fresh", delivery: "in 15 mins", description: "Hand-picked ripe tomatoes from verified farmers in Pune. Pesticide-free and sun-ripened for maximum flavor." },
  { id: "onion", name: "Fresh Red Onions", sub: "Nashik · Premium", price: 28, mrp: 40, unit: "1 kg", image: onion, category: "Vegetables", rating: 4.5, reviews: 980, badge: "Bestseller", delivery: "in 18 mins", description: "Sharp, flavorful red onions sourced directly from Nashik farms. Perfect for everyday cooking." },
  { id: "grapes", name: "Sonaka Green Grapes", sub: "Seedless · Sangli", price: 89, mrp: 120, unit: "500 g", image: grapes, category: "Fruits", rating: 4.8, reviews: 2104, badge: "Organic", delivery: "in 20 mins", description: "Crisp seedless green grapes from the vineyards of Sangli. Naturally sweet and juicy." },
  { id: "spinach", name: "Baby Spinach", sub: "Tender leaves · Hydroponic", price: 35, mrp: 45, unit: "250 g bunch", image: spinach, category: "Leafy", rating: 4.7, reviews: 542, badge: "Farm Fresh", delivery: "in 15 mins", description: "Hydroponically grown baby spinach. Soft, mild and packed with iron." },
  { id: "mango", name: "Alphonso Mangoes", sub: "King of Fruits · Ratnagiri", price: 499, mrp: 699, unit: "Box of 6", image: mango, category: "Fruits", rating: 4.9, reviews: 3211, badge: "Bestseller", delivery: "Tomorrow", description: "The legendary Hapus from Ratnagiri orchards. Naturally ripened with hay, no chemicals." },
  { id: "potato", name: "Farm Potatoes", sub: "All-purpose · Indore", price: 30, mrp: 38, unit: "2 kg", image: potato, category: "Vegetables", rating: 4.4, reviews: 760, delivery: "in 18 mins", description: "Versatile potatoes ideal for curries, fries and rotis." },
  { id: "rice", name: "Basmati Rice Premium", sub: "Aged 12 months", price: 245, mrp: 320, unit: "5 kg", image: rice, category: "Grains", rating: 4.7, reviews: 1844, badge: "New", delivery: "Tomorrow", description: "Long-grain aged basmati rice with extraordinary aroma." },
  { id: "carrot", name: "Organic Carrots", sub: "Ooty · Hand-pulled", price: 48, mrp: 65, unit: "500 g", image: carrot, category: "Vegetables", rating: 4.6, reviews: 612, badge: "Organic", delivery: "in 18 mins", description: "Sweet, crunchy carrots from the cool Ooty hills. Perfect for salads and juicing." },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
