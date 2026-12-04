import type { Gender, Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    id: "men-cotton-shirt",
    name: "Everyday Oxford Cotton Shirt",
    price: 899,
    category: "Shirts",
    gender: "men",
    image: "/images/products/men-cotton-shirt.jpg",
    description:
      "Breathable 100% cotton Oxford weave in a relaxed regular fit for workdays and weekend outings.",
    isFeatured: true,
  },
  {
    id: "men-polo-tee",
    name: "Combed Cotton Piqué Polo",
    price: 649,
    category: "T-Shirts & Polos",
    gender: "men",
    image: "/images/products/men-polo-tee.jpg",
    description:
      "Soft ribbed collar and pre-washed combed cotton piqué designed for all-day Indian weather comfort.",
    isNewArrival: true,
  },
  {
    id: "men-chino-trousers",
    name: "Stretch Comfort Chino Trousers",
    price: 1199,
    category: "Trousers",
    gender: "men",
    image: "/images/products/men-chino-trousers.jpg",
    description:
      "Tapered everyday chinos crafted from cotton-elastane twill for easy movement and crisp drape.",
    isFeatured: true,
  },
  {
    id: "men-linen-kurta",
    name: "Relaxed Linen Everyday Kurta",
    price: 1099,
    category: "Kurtas",
    gender: "men",
    image: "/images/products/men-linen-kurta.jpg",
    description:
      "Lightweight linen-cotton straight kurta with clean mandarin collar and subtle textured finish.",
    isNewArrival: true,
  },
  {
    id: "men-crewneck-tee",
    name: "Essential Heavyweight Crew Tee",
    price: 499,
    category: "T-Shirts & Polos",
    gender: "men",
    image: "/images/products/men-crewneck-tee.svg",
    description:
      "Durable everyday crew-neck tee in soft single-jersey cotton that holds its shape wash after wash.",
  },
  {
    id: "men-denim-overshirt",
    name: "Washed Twill Utility Overshirt",
    price: 1399,
    category: "Outerwear",
    gender: "men",
    image: "/images/products/men-denim-overshirt.svg",
    description:
      "Mid-weight cotton twill overshirt designed for effortless layering over tees and casual shirts.",
    isNewArrival: true,
    isFeatured: true,
  },
  {
    id: "women-cotton-kurti",
    name: "Handblock Everyday Cotton Kurti",
    price: 799,
    category: "Kurtis & Tunics",
    gender: "women",
    image: "/images/products/women-cotton-kurti.jpg",
    description:
      "Airy straight-cut cotton kurti with subtle tonal print detailing, tailored for effortless daily wear.",
    isNewArrival: true,
    isFeatured: true,
  },
  {
    id: "women-midi-dress",
    name: "Soft Viscose Tiered Midi Dress",
    price: 1299,
    category: "Dresses",
    gender: "women",
    image: "/images/products/women-midi-dress.jpg",
    description:
      "Fluid A-line silhouette in breathable viscose with gentle waist shaping and side-seam pockets.",
    isFeatured: true,
  },
  {
    id: "women-relaxed-blouse",
    name: "Pleated Poplin Workwear Top",
    price: 749,
    category: "Tops",
    gender: "women",
    image: "/images/products/women-relaxed-blouse.svg",
    description:
      "Crisp cotton poplin top with delicate front pleats that pairs effortlessly with trousers or denim.",
    isNewArrival: true,
  },
  {
    id: "women-palazzo-pants",
    name: "Wide-Leg Cotton Blend Trousers",
    price: 949,
    category: "Bottoms",
    gender: "women",
    image: "/images/products/women-palazzo-pants.svg",
    description:
      "High-rise relaxed wide-leg trousers with an elasticated back waistband for comfortable all-day wear.",
  },
  {
    id: "women-denim-jacket",
    name: "Cropped Everyday Denim Layer",
    price: 1499,
    category: "Outerwear",
    gender: "women",
    image: "/images/products/women-denim-jacket.svg",
    description:
      "Versatile mid-wash cotton denim jacket cut to layer cleanly over dresses, tops, and kurtis.",
    isFeatured: true,
  },
  {
    id: "women-knit-cardigan",
    name: "Lightweight Button Knit Cardigan",
    price: 1099,
    category: "Knitwear",
    gender: "women",
    image: "/images/products/women-knit-cardigan.svg",
    description:
      "Fine-gauge cotton-blend cardigan with tonal buttons for breezy evenings and air-conditioned offices.",
    isNewArrival: true,
  },
];

export function getProductsByGender(gender: Gender): Product[] {
  return PRODUCTS.filter((product) => product.gender === gender);
}

export function getNewArrivals(): Product[] {
  return PRODUCTS.filter((product) => product.isNewArrival);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((product) => product.isFeatured);
}
