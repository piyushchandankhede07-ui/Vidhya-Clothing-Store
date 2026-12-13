import type { Gender, Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    id: "men-cotton-shirt",
    name: "Everyday Oxford Cotton Shirt",
    price: 899,
    category: "Shirts",
    gender: "men",
    image: "/images/products/men-cotton-shirt.jpg",
    images: [
      {
        src: "/images/products/men-cotton-shirt.jpg",
        alt: "Everyday Oxford Cotton Shirt — front studio view",
        label: "Front View",
      },
      {
        src: "/images/products/gallery/weave-cotton.svg",
        alt: "Everyday Oxford Cotton Shirt — breathable cotton weave detail",
        label: "Fabric Detail",
      },
      {
        src: "/images/products/gallery/silhouette-tops.svg",
        alt: "Everyday Oxford Cotton Shirt — regular fit silhouette profile",
        label: "Fit Profile",
      },
    ],
    description:
      "Breathable 100% cotton Oxford weave in a relaxed regular fit for workdays and weekend outings.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Olive Sage", hex: "#6f775c" },
      { name: "Soft Ivory", hex: "#ebe4d5" },
      { name: "Slate Navy", hex: "#2f3d4e" },
    ],
    fabric: "100% Combed Oxford Cotton",
    fit: "Regular everyday fit with curved hem",
    care: "Machine wash cold with similar colors, gentle tumble dry",
    releaseOrder: 7,
    isFeatured: true,
  },
  {
    id: "men-polo-tee",
    name: "Combed Cotton Piqué Polo",
    price: 649,
    category: "T-Shirts & Polos",
    gender: "men",
    image: "/images/products/men-polo-tee.jpg",
    images: [
      {
        src: "/images/products/men-polo-tee.jpg",
        alt: "Combed Cotton Piqué Polo — front studio view",
        label: "Front View",
      },
      {
        src: "/images/products/gallery/weave-cotton.svg",
        alt: "Combed Cotton Piqué Polo — breathable piqué knit texture",
        label: "Fabric Detail",
      },
      {
        src: "/images/products/gallery/silhouette-tops.svg",
        alt: "Combed Cotton Piqué Polo — classic short-sleeve fit profile",
        label: "Fit Profile",
      },
    ],
    description:
      "Soft ribbed collar and pre-washed combed cotton piqué designed for all-day Indian weather comfort.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Deep Navy", hex: "#243044" },
      { name: "Charcoal", hex: "#353740" },
      { name: "Warm Sand", hex: "#c7b69c" },
    ],
    fabric: "100% Pre-Washed Cotton Piqué",
    fit: "Classic comfort fit with two-button placket",
    care: "Machine wash cold, dry in shade",
    releaseOrder: 10,
    isNewArrival: true,
  },
  {
    id: "men-chino-trousers",
    name: "Stretch Comfort Chino Trousers",
    price: 1199,
    category: "Trousers",
    gender: "men",
    image: "/images/products/men-chino-trousers.jpg",
    images: [
      {
        src: "/images/products/men-chino-trousers.jpg",
        alt: "Stretch Comfort Chino Trousers — front studio view",
        label: "Front View",
      },
      {
        src: "/images/products/gallery/weave-twill.svg",
        alt: "Stretch Comfort Chino Trousers — stretch twill weave detail",
        label: "Fabric Detail",
      },
      {
        src: "/images/products/gallery/silhouette-bottoms.svg",
        alt: "Stretch Comfort Chino Trousers — tapered leg fit profile",
        label: "Fit Profile",
      },
    ],
    description:
      "Tapered everyday chinos crafted from cotton-elastane twill for easy movement and crisp drape.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Sand Khaki", hex: "#bfa88a" },
      { name: "Espresso Olive", hex: "#505243" },
      { name: "Midnight Navy", hex: "#263142" },
    ],
    fabric: "98% Cotton, 2% Elastane Stretch Twill",
    fit: "Mid-rise tapered everyday fit",
    care: "Machine wash cold inside out, low iron",
    releaseOrder: 6,
    isFeatured: true,
  },
  {
    id: "men-linen-kurta",
    name: "Relaxed Linen Everyday Kurta",
    price: 1099,
    category: "Kurtas",
    gender: "men",
    image: "/images/products/men-linen-kurta.jpg",
    images: [
      {
        src: "/images/products/men-linen-kurta.jpg",
        alt: "Relaxed Linen Everyday Kurta — front studio view",
        label: "Front View",
      },
      {
        src: "/images/products/gallery/weave-linen.svg",
        alt: "Relaxed Linen Everyday Kurta — airy linen-cotton weave detail",
        label: "Fabric Detail",
      },
      {
        src: "/images/products/gallery/silhouette-tops.svg",
        alt: "Relaxed Linen Everyday Kurta — straight everyday fit profile",
        label: "Fit Profile",
      },
    ],
    description:
      "Lightweight linen-cotton straight kurta with clean mandarin collar and subtle textured finish.",
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Natural Oatmeal", hex: "#d6c8b4" },
      { name: "Ivory Cream", hex: "#ece5d8" },
    ],
    fabric: "55% Linen, 45% Breathable Cotton",
    fit: "Relaxed straight cut with side slits",
    care: "Gentle cold wash, line dry in shade",
    releaseOrder: 11,
    isNewArrival: true,
  },
  {
    id: "men-crewneck-tee",
    name: "Essential Heavyweight Crew Tee",
    price: 499,
    category: "T-Shirts & Polos",
    gender: "men",
    image: "/images/products/men-crewneck-tee.svg",
    images: [
      {
        src: "/images/products/men-crewneck-tee.svg",
        alt: "Essential Heavyweight Crew Tee — front studio view",
        label: "Front View",
      },
      {
        src: "/images/products/gallery/weave-cotton.svg",
        alt: "Essential Heavyweight Crew Tee — single-jersey cotton detail",
        label: "Fabric Detail",
      },
      {
        src: "/images/products/gallery/silhouette-tops.svg",
        alt: "Essential Heavyweight Crew Tee — relaxed everyday tee silhouette",
        label: "Fit Profile",
      },
    ],
    description:
      "Durable everyday crew-neck tee in soft single-jersey cotton that holds its shape wash after wash.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Heather Charcoal", hex: "#40434c" },
      { name: "Muted Ivory", hex: "#e6dfd3" },
      { name: "Forest Pine", hex: "#3d4d42" },
    ],
    fabric: "100% Single-Jersey Cotton (200 GSM)",
    fit: "Relaxed everyday crew fit",
    care: "Machine wash cold, do not bleach",
    releaseOrder: 3,
  },
  {
    id: "men-denim-overshirt",
    name: "Washed Twill Utility Overshirt",
    price: 1399,
    category: "Outerwear",
    gender: "men",
    image: "/images/products/men-denim-overshirt.svg",
    images: [
      {
        src: "/images/products/men-denim-overshirt.svg",
        alt: "Washed Twill Utility Overshirt — front studio view",
        label: "Front View",
      },
      {
        src: "/images/products/gallery/weave-twill.svg",
        alt: "Washed Twill Utility Overshirt — brushed cotton twill detail",
        label: "Fabric Detail",
      },
      {
        src: "/images/products/gallery/silhouette-tops.svg",
        alt: "Washed Twill Utility Overshirt — layering overshirt fit profile",
        label: "Fit Profile",
      },
    ],
    description:
      "Mid-weight cotton twill overshirt designed for effortless layering over tees and casual shirts.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Slate Blue", hex: "#45596e" },
      { name: "Charcoal", hex: "#30333c" },
    ],
    fabric: "100% Brushed Cotton Twill",
    fit: "Easy layering boxy fit with twin chest pockets",
    care: "Machine wash cold separately, steam lightly",
    releaseOrder: 12,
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
    images: [
      {
        src: "/images/products/women-cotton-kurti.jpg",
        alt: "Handblock Everyday Cotton Kurti — front studio view",
        label: "Front View",
      },
      {
        src: "/images/products/gallery/weave-cotton.svg",
        alt: "Handblock Everyday Cotton Kurti — soft breathable cotton weave",
        label: "Fabric Detail",
      },
      {
        src: "/images/products/gallery/silhouette-tops.svg",
        alt: "Handblock Everyday Cotton Kurti — straight tunic fit profile",
        label: "Fit Profile",
      },
    ],
    description:
      "Airy straight-cut cotton kurti with subtle tonal print detailing, tailored for effortless daily wear.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Warm Ivory", hex: "#ede5d6" },
      { name: "Muted Gold", hex: "#c9a653" },
    ],
    fabric: "100% Breathable Cambric Cotton",
    fit: "Straight regular fit with notched collar",
    care: "Gentle cold wash, line dry away from direct sun",
    releaseOrder: 9,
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
    images: [
      {
        src: "/images/products/women-midi-dress.jpg",
        alt: "Soft Viscose Tiered Midi Dress — front studio view",
        label: "Front View",
      },
      {
        src: "/images/products/gallery/weave-viscose.svg",
        alt: "Soft Viscose Tiered Midi Dress — fluid viscose drape detail",
        label: "Fabric Detail",
      },
      {
        src: "/images/products/gallery/silhouette-tops.svg",
        alt: "Soft Viscose Tiered Midi Dress — relaxed A-line fit profile",
        label: "Fit Profile",
      },
    ],
    description:
      "Fluid A-line silhouette in breathable viscose with gentle waist shaping and side-seam pockets.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Terracotta Rust", hex: "#a95c44" },
      { name: "Deep Olive", hex: "#545b47" },
    ],
    fabric: "100% Soft Liva-Style Viscose",
    fit: "Relaxed tiered A-line midi length",
    care: "Gentle hand or machine wash cold, steam iron",
    releaseOrder: 5,
    isFeatured: true,
  },
  {
    id: "women-relaxed-blouse",
    name: "Pleated Poplin Workwear Top",
    price: 749,
    category: "Tops",
    gender: "women",
    image: "/images/products/women-relaxed-blouse.svg",
    images: [
      {
        src: "/images/products/women-relaxed-blouse.svg",
        alt: "Pleated Poplin Workwear Top — front studio view",
        label: "Front View",
      },
      {
        src: "/images/products/gallery/weave-cotton.svg",
        alt: "Pleated Poplin Workwear Top — crisp cotton poplin weave detail",
        label: "Fabric Detail",
      },
      {
        src: "/images/products/gallery/silhouette-tops.svg",
        alt: "Pleated Poplin Workwear Top — comfortable everyday fit profile",
        label: "Fit Profile",
      },
    ],
    description:
      "Crisp cotton poplin top with delicate front pleats that pairs effortlessly with trousers or denim.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Off White", hex: "#ede6da" },
      { name: "Dusty Rose", hex: "#b98e89" },
      { name: "Midnight Navy", hex: "#283345" },
    ],
    fabric: "100% Cotton Poplin",
    fit: "Easy relaxed workwear fit",
    care: "Machine wash cold, light warm iron",
    releaseOrder: 8,
    isNewArrival: true,
  },
  {
    id: "women-palazzo-pants",
    name: "Wide-Leg Cotton Blend Trousers",
    price: 949,
    category: "Bottoms",
    gender: "women",
    image: "/images/products/women-palazzo-pants.svg",
    images: [
      {
        src: "/images/products/women-palazzo-pants.svg",
        alt: "Wide-Leg Cotton Blend Trousers — front studio view",
        label: "Front View",
      },
      {
        src: "/images/products/gallery/weave-linen.svg",
        alt: "Wide-Leg Cotton Blend Trousers — soft textured fabric detail",
        label: "Fabric Detail",
      },
      {
        src: "/images/products/gallery/silhouette-bottoms.svg",
        alt: "Wide-Leg Cotton Blend Trousers — high-rise wide-leg silhouette",
        label: "Fit Profile",
      },
    ],
    description:
      "High-rise relaxed wide-leg trousers with an elasticated back waistband for comfortable all-day wear.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Warm Taupe", hex: "#b5a48d" },
      { name: "Espresso Charcoal", hex: "#353338" },
    ],
    fabric: "70% Cotton, 30% Soft Viscose",
    fit: "High-rise relaxed wide-leg silhouette",
    care: "Machine wash cold on gentle cycle",
    releaseOrder: 2,
  },
  {
    id: "women-denim-jacket",
    name: "Cropped Everyday Denim Layer",
    price: 1499,
    category: "Outerwear",
    gender: "women",
    image: "/images/products/women-denim-jacket.svg",
    images: [
      {
        src: "/images/products/women-denim-jacket.svg",
        alt: "Cropped Everyday Denim Layer — front studio view",
        label: "Front View",
      },
      {
        src: "/images/products/gallery/weave-twill.svg",
        alt: "Cropped Everyday Denim Layer — cotton denim twill texture",
        label: "Fabric Detail",
      },
      {
        src: "/images/products/gallery/silhouette-tops.svg",
        alt: "Cropped Everyday Denim Layer — cropped everyday layering fit",
        label: "Fit Profile",
      },
    ],
    description:
      "Versatile mid-wash cotton denim jacket cut to layer cleanly over dresses, tops, and kurtis.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Mid-Wash Indigo", hex: "#3f5878" },
      { name: "Washed Charcoal", hex: "#383a42" },
    ],
    fabric: "100% Ring-Spun Cotton Denim",
    fit: "Regular cropped layering silhouette",
    care: "Wash inside out in cold water with mild detergent",
    releaseOrder: 4,
    isFeatured: true,
  },
  {
    id: "women-knit-cardigan",
    name: "Lightweight Button Knit Cardigan",
    price: 1099,
    category: "Knitwear",
    gender: "women",
    image: "/images/products/women-knit-cardigan.svg",
    images: [
      {
        src: "/images/products/women-knit-cardigan.svg",
        alt: "Lightweight Button Knit Cardigan — front studio view",
        label: "Front View",
      },
      {
        src: "/images/products/gallery/weave-viscose.svg",
        alt: "Lightweight Button Knit Cardigan — fine-gauge knit texture",
        label: "Fabric Detail",
      },
      {
        src: "/images/products/gallery/silhouette-tops.svg",
        alt: "Lightweight Button Knit Cardigan — relaxed button-front fit",
        label: "Fit Profile",
      },
    ],
    description:
      "Fine-gauge cotton-blend cardigan with tonal buttons for breezy evenings and air-conditioned offices.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Caramel Tan", hex: "#a87448" },
      { name: "Soft Ivory", hex: "#e6decb" },
    ],
    fabric: "80% Combed Cotton, 20% Modal Knit",
    fit: "Relaxed everyday button-front fit",
    care: "Cold gentle wash, dry flat to preserve knit shape",
    releaseOrder: 11,
    isNewArrival: true,
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getProductsByGender(gender: Gender): Product[] {
  return PRODUCTS.filter((product) => product.gender === gender);
}

export function getNewArrivals(): Product[] {
  return PRODUCTS.filter((product) => product.isNewArrival);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((product) => product.isFeatured);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const candidates = PRODUCTS.filter((item) => item.id !== product.id);
  const sameGenderAndCategory = candidates.filter(
    (item) => item.gender === product.gender && item.category === product.category
  );
  const sameGender = candidates.filter(
    (item) => item.gender === product.gender && item.category !== product.category
  );
  const sameCategoryCrossGender = candidates.filter(
    (item) => item.gender !== product.gender && item.category === product.category
  );
  const others = candidates.filter(
    (item) => item.gender !== product.gender && item.category !== product.category
  );

  return [
    ...sameGenderAndCategory,
    ...sameGender,
    ...sameCategoryCrossGender,
    ...others,
  ].slice(0, limit);
}
