const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const collections = {
  men: { path: "/mens", label: "Men's", sizes: ["S", "M", "L", "XL", "XXL"] },
  women: {
    path: "/womens",
    label: "Women's",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  juniors: {
    path: "/Juniors",
    label: "Juniors",
    sizes: ["2y", "4y", "6y", "8y", "10y", "12y"],
  },
  tshirts: {
    path: "/t-shirts",
    label: "T-Shirts",
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  shirts: {
    path: "/shirts",
    label: "Shirts",
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  sweatshirts: {
    path: "/sweatshirts",
    label: "Sweatshirts",
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  pants: {
    path: "/pants",
    label: "Pants",
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
   trousers: {
    path: "/trousers",
    label: "Trousers",
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
   accessories: {
    path: "/accessories",
    label: "Accessories",
    sizes: ["One Size"],
  },
};

const menRaw = [
  { id: 1, name: "*Export Mens Fleece Hoodies*", price: 1699, mrp: 4000, image: "men-1.jpg" },
  { id: 2, name: "Mens Sweat Shirt", price: 4999, mrp: 7500, image: "men-2.jpg" },
  { id: 3, name: "Mens Sweat Shirt", price: 1999, mrp: 4000, image: "men-3.jpg" },
  { id: 4, name: "Mens Thread & 11° Sweatshirt", price: 1499, mrp: 3000, image: "men--3.jpg" },
  { id: 5, name: "*Mens Fleece Trouser Wide Leg (Black)*", price: 1299, mrp: 2500, image: "men-5.jpg" },
  { id: 6, name: "*Mens Fleece Trouser Wide Leg (white)*", price: 2499, mrp: 4500, image: "men-6.jpg" },
  { id: 7, name: "Pique Trouser (Navy)", price: 1799, mrp: 3200, image: "men-7.jpg" },
  { id: 8, name: "Pique Trouser (white)", price: 899, mrp: 1800, image: "men-8.jpg" },
  { id: 9, name: "Men's Watch (Rose‑Gold)", price: 2299, mrp: 4200, image: "men-9.jpg" },
  { id: 10, name: "Men's Watch (Golden Face)", price: 1399, mrp: 2600, image: "men-10.jpg" },
  { id: 11, name: "Men's Watch ( Gray Face )", price: 1599, mrp: 2800, image: "men-11.jpg" },
  { id: 12, name: "Men's Watch ( Blue Face )", price: 3999, mrp: 6500, image: "men-12.jpg" },
  { id: 13, name: "Black Leather Belt", price: 999, mrp: 2000, image: "men-13.jpg" },
  { id: 14, name: "Black leather belt", price: 999, mrp: 2000, image: "men-14.jpg" },
  { id: 15, name: "Black Leather Wallet", price: 999, mrp: 2000, image: "men-15.jpg" },
  { id: 16, name: "Mens Thread & 11° Sweatshirt", price: 999, mrp: 2000, image: "men-16.jpg" },
  
];

const womenRaw = [
  {
    id: 1,
    name: "Women Fleece Trouser Wide Leg",
    price: 1699,
    mrp: 4000,
    image: "/women-2.jpg",
  },
  {
    id: 2,
    name: "Women Leather Jacket",
    price: 2499,
    mrp: 5000,
    image: "/women-1.webp",
  },
  {
    id: 3,
    name: "Off-White leather handbag",
    price: 1999,
    mrp: 4000,
    image: "/women3.jpg",
    hoverImage: "/women-4.jpg",
  },
  {
    id: 4,
    name: "Canvas Box Flap Bag",
    price: 1499,
    mrp: 3000,
    image: "/women-4.webp",
    hoverImage: "/women-5.webp",
  },
  {
    id: 5,
    name: "Pique Trouser (Black)",
    price: 1299,
    mrp: 2500,
    image: "/women-5.jpg",
  },
  {
    id: 6,
    name: "Two‑tone Leather Bag",
    price: 2499,
    mrp: 4500,
    image: "/women-6.jpg",
  },
  {
    id: 7,
    name: "Black Leather Bag",
    price: 1799,
    mrp: 3200,
    image: "/women-7.jpg",
  },
  {
    id: 8,
    name: "Brown leather crossbody bag",
    price: 899,
    mrp: 1800,
    image: "/women-9.webp",
  },
  {
    id: 9,
    name: "Vintage Leather Bag",
    price: 2299,
    mrp: 4200,
    image: "/women-14.webp",
    hoverImage: "/women-15.webp",
  },
  {
    id: 10,
    name: "Light lavender/purple Bag",
    price: 1399,
    mrp: 2600,
    image: "/women-10.webp",
  },
  {
    id: 11,
    name: "Mini Curve Ring Bag",
    price: 1599,
    mrp: 2800,
    image: "/women-11.webp",
  },
  {
    id: 12,
    name: "Emerald Green Mini Bowling Bag",
    price: 3999,
    mrp: 6500,
    image: "/women-15.jpg",
    hoverImage: "/women--17.jpg",
  },
  {
    id: 13,
    name: "Off-White Embossed Box Bag",
    price: 999,
    mrp: 2000,
    image: "/women-16.jpg",
    hoverImage: "/women-16.webp",
  },
  {
    id: 14,
    name: "Vintage Charm Box Bag - White",
    price: 2799,
    mrp: 5000,
    image: "/women-18.jpg",
    hoverImage: "/women-18.webp",
  },
  {
    id: 15,
    name: "Women Co-ord Set",
    price: 1899,
    mrp: 3500,
    image: "/women-17.jpg",
    hoverImage: "/women-17.webp",
  },
  {
    id: 16,
    name: "Women Cord Set",
    price: 2199,
    mrp: 4300,
    image: "/women--15.jpg",
  },
];

const juniorsRaw = [
  {
    id: 1,
    name: "Boys Waffle‑knit Sweater",
    price: 1999,
    mrp: 4000,
    image: "/juniorr.webp",
  },
  {
    id: 2,
    name: "Children’s quilted zip-front jacket",
    price: 1499,
    mrp: 3000,
    image: "juniorr1.webp",
    hoverImage: "/junnior-1.webp",
  },
  {
    id: 3,
    name: "Boys Winter Tracksuit 2 Pocket",
    price: 1499,
    mrp: 3000,
    image: "/junior--5.webp",
    hoverImage: "/junior-5.webp",
  },
  {
    id: 4,
    name: "Boys Sweatshirt Half Zip",
    price: 2499,
    mrp: 5000,
    image: "/junior-3.jpg",
  },
  {
    id: 5,
    name: "Girls Winter Tracksuit",
    price: 1299,
    mrp: 2600,
    image: "/junior-4.jpg",
    hoverImage: "/junior--4.jpg",
  },
  {
    id: 6,
    name: "Girls Winter Tracksuit “MINNIE”",
    price: 1699,
    mrp: 3400,
    image: "/junior-5.jpg",
    hoverImage: "/junior--4.jpg",
  },
  {
    id: 7,
    name: "Boys Winter Tracksuit",
    price: 799,
    mrp: 1600,
    image: "/junior-6.jpg",
    hoverImage: "/junior--4.jpg",
  },
  {
    id: 8,
    name: "*GIRLS WIDE LEG PANTS*",
    price: 1399,
    mrp: 2800,
    image: "/junior-7.jpg",
  },
  {
    id: 9,
    name: "*GIRLS WIDE LEG PANTS*",
    price: 1899,
    mrp: 3800,
    image: "/junior-8.jpg",
  },
  {
    id: 10,
    name: "Boys Co-Ord Set",
    price: 1599,
    mrp: 3200,
    image: "/junior-9.jpg",
  },
  {
    id: 11,
    name: "Boys Co-Ord Set",
    price: 1199,
    mrp: 2400,
    image: "/junior-10.jpg",
  },
  {
    id: 12,
    name: 'Boys "BEN 10" Tracksuit',
    price: 2999,
    mrp: 5800,
    image: "/junior-11.jpg",
    hoverImage: "/junior--4.jpg",
  },
];

const tshirtsRaw = [
  {
    id: 1,
    name: "Basic Crew Neck T-Shirt",
    price: 899,
    mrp: 1800,
    image: "/t-shirt.jpg",
  },
  {
    id: 2,
    name: "Oversized Graphic T-Shirt",
    price: 1099,
    mrp: 2200,
    image: "/t-shirts1.jpg",
  },
  {
    id: 3,
    name: "Polo T-Shirt",
    price: 1299,
    mrp: 2600,
    image: "/t-shirts2.jpg",
  },
  {
    id: 4,
    name: "Printed Round Neck T-Shirt",
    price: 999,
    mrp: 2000,
    image: "/t-shirt3.jpg",
  },
  {
    id: 5,
    name: "Full Sleeves T-Shirt",
    price: 1199,
    mrp: 2400,
    image: "/t-shirts3.jpg",
  },
  {
    id: 6,
    name: "Henley T-Shirt",
    price: 1399,
    mrp: 2800,
    image: "/t-shirt4.jpg",
  },
];

const shirtsRaw = [
  {
    id: 1,
    name: " Casual Shirt",
    price: 1499,
    mrp: 3000,
    image: "/shirts.jfif",
  },
  {
    id: 2,
    name: "casual  Shirt",
    price: 1799,
    mrp: 3600,
    image: "/shirt2.jpg",
  },
  {
    id: 3,
    name: "half sleeves Shirt",
    price: 1599,
    mrp: 3200,
    image: "/shirt3.jpg",
  },
  {
    id: 4,
    name: "formal Shirt",
    price: 1399,
    mrp: 2800,
    image: "/shirt4.jpg",
  },
  {
    id: 5,
    name: "printed Button Down Shirt",
    price: 1899,
    mrp: 3800,
    image: "/shirt6.jpg",
  },
  {
    id: 6,
    name: " Cotton Shirt",
    price: 1699,
    mrp: 3400,
    image: "/shirt1.jpg",
  },
];

const sweatshirtsRaw = [
  {
    id: 1,
    name: "*Export Mens Fleece Hoodies*",
    price: 1799,
    mrp: 3500,
    image: "/men-1.jpg",
    hoverImage: "/sweatshirt1-hover.jpg",
  },
  {
    id: 2,
    name: "Mens Sweat Shirt",
    price: 1999,
    mrp: 4000,
    image: "/men-2.jpg",
  },
  {
    id: 3,
    name: "Mens Sweat Shirt",
    price: 2199,
    mrp: 4500,
    image: "/men-3.jpg",
  },
  {
    id: 4,
    name: "*Export Mens Fleece Hoodies*",
    price: 1899,
    mrp: 3800,
    image: "/men--2.jpg",
  },
  {
    id: 5,
    name: "Half Zip Sweatshirt",
    price: 2499,
    mrp: 5000,
    image: "/men-16.jpg",
  },
  {
    id: 6,
    name: "Winter Fleece Sweatshirt",
    price: 2299,
    mrp: 4600,
    image: "/men--3.jpg",
  },
];

const trousersRaw = [
  {
    id: 1,
    name: "Classic Straight Fit Trousers",
    price: 2499,
    mrp: 3999,
    image: "/men-5.jpg",
  },
  {
    id: 2,
    name: "Premium Formal Trousers",
    price: 2799,
    mrp: 4499,
    image: "/men-6.jpg",
  },
  {
    id: 3,
    name: "Relaxed Fit Trousers",
    price: 2299,
    mrp: 3799,
    image: "/men-7.jpg",
  },
  {
    id: 4,
    name: "Wide Leg Trousers",
    price: 2599,
    mrp: 4199,
    image: "/men-8.jpg",
  },
  {
    id: 5,
    name: "Premium Cotton Trousers",
    price: 2699,
    mrp: 4299,
    image: "/men-9.jpg",
  },
  {
    id: 6,
    name: "Slim Fit Casual Trousers",
    price: 2399,
    mrp: 3899,
    image: "/men-1-jpg",
  },
];

const accessoriesRaw =[
  {
    id: 1,
    name: "Black Leather Wallet",
    price: 1299,
    mrp: 2500,
    image: "/men-15.jpg",
  },
  {
    id: 2,
    name: "Men's Watch (Golden Face)",
    price: 1499,
    mrp: 2800,
    image: "/men-10.jpg",
  },
  {
    id: 3,
    name: "Men's Watch ( Gray Face )",
    price: 999,
    mrp: 2000,
    image: "/men-11.jpg",
  },
  {
    id: 4,
    name: "Men's Watch ( Blue Face )",
    price: 1399,
    mrp: 2600,
    image: "/men-12.jpg",
  },
  {
    id: 5,
    name: "Black Leather Belt",
    price: 1599,
    mrp: 3000,
    image: "/men-13.jpg",
  },
  {
    id: 6,
    name: "Black leather belt",
    price: 1999,
    mrp: 3500,
    image: "/men-14.jpg",
  },
];

const build = (gender, list) =>
  list.map((p) => ({
    ...p,
    gender,
    category: collections[gender].label,
    collection: collections[gender].path,
    sizes: collections[gender].sizes,
    slug: `${gender}-${slugify(p.name)}-${p.id}`,
    description: `${p.name} made from soft, durable fabric with a comfortable fit for everyday wear.`,
  }));

export const products = [
  ...build("men", menRaw),
  ...build("women", womenRaw),
  ...build("juniors", juniorsRaw),
  ...build("tshirts", tshirtsRaw),
  ...build("shirts", shirtsRaw),
  ...build("sweatshirts", sweatshirtsRaw),
  ...build("pants", []),
  ...build("trousers", trousersRaw),
  ...build("accessories", accessoriesRaw),
];

export const formatPrice = (n) => `Rs.${n.toLocaleString("en-PK")}`;

export const getDiscount = (price, mrp) => Math.round((1 - price / mrp) * 100);

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) ?? null;
}

export function getRelatedProducts(product, limit = 4) {
  return products
    .filter((p) => p.gender === product.gender && p.slug !== product.slug)
    .slice(0, limit);
}
