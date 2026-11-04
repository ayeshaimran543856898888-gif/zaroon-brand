
export const navigationData = {
  mens: {
    id: "mens",
    title: "Men's Collection",
    tagline: "Explore our latest men's collection",

    categories: [
      {
        heading: "Featured",
        items: [
          { name: "SWEATSHIRTS & HOODIES", badge: "New", href: "/collection/sweatshirts" },
          { name: "PANTS", badge: "Trending", href: "/collection/pants" },
          { name: "TROUSERS", href: "/collection/trousers" },
          { name: "ACCESSORIES", href: "/collection/accessories" },
        ],
      },
      {
        heading: "Ready-To-Wear",
        items: [
          { name: "TOPS", href: "#mens-shirts" },
          { name: "Tailored Blazers & Suits", href: "#mens-suits" },
          { name: "Knitwear & Cashmere", href: "#mens-knitwear" },
          { name: "Trousers & Chinos", href: "#mens-trousers" },
          { name: "Outerwear & Trench", href: "#mens-outerwear" },
        ],
      },
      {
        heading: "Accessories & Shoes",
        items: [
          { name: "Leather Loafers & Boots", href: "#mens-shoes" },
          { name: "Handcrafted Belts & Wallets", href: "#mens-leather" },
          { name: "Silk Ties & Pocket Squares", href: "#mens-ties" },
          { name: "Artisanal Fragrance", href: "#mens-perfume" },
        ],
      },
    ],

    products: [
      {
        id: "m1",
        name: "*Export Mens Fleece Hoodies*",
        price: 1699,
        originalPrice: 4000,
        primaryImage: "men-1.jpg",
        altImage: "men--2.jpg",
      },
      {
        id: "m2",
        name: "Mens Sweat Shirt",
        price: 4200,
        originalPrice: 7999,
        primaryImage: "men-2.jpg",
        altImage: "t-shirts.webp",
      },
      {
        id: "m3",
        name: "Mens Sweat Shirt",
        price: 1999,
        originalPrice: 4000,
        primaryImage: "men-3.jpg",
        altImage: "men--3.jpg",
      },
    ],
  },

  womens: {
    id: "womens",
    title: "Women's Collection",
    tagline: "Discover elegant styles for every occasion",

    categories: [
      {
        heading: "Highlights",
        items: [
          { name: "TOPS", badge: "New", href: "#womens-new" },
          { name: "SWEATSHIRTS & HOODIES", badge: "Exclusive", href: "#womens-silk" },
          { name: "PANTS", href: "#womens-evening" },
          { name: "TROUSERS", href: "#womens-resort" },
          { name: "BAG", href: "#womens-resort" },
          { name: "JACKET", href: "#womens-resort" },
          { name: "ACCESSORIES", href: "#womens-resort" },
        ],
      },
    ],

    products: [
      {
        id: "w1",
        name: "Women Leather Jacket",
        price: 6999,
        originalPrice: 15000,
        primaryImage: "women-1.webp",
        altImage: "women-1.webp",
      },
      {
        id: "w2",
        name: "Off-White leather handbag",
        price: 3999,
        originalPrice: 7560,
        primaryImage: "women3.jpg",
        altImage: "women-4.jpg",
      },
      {
        id: "w3",
        name: "Women Fleece Trouser Wide Leg",
        price: 1450,
        originalPrice: 3000,
        primaryImage: "women-1.jpg",
        altImage: "women-2.jpg",
      },
    ],
  },

  juniors: {
    id: "juniors",
    title: "Junior's Collection",
    tagline: "Sophisticated styling for modern young gentlemen & young ladies",

    categories: [
      {
        heading: "Highlights",
        items: [
          { name: "GIRLS / BOYS", badge: "Featured", href: "#junior-shirts" },
          { name: "SWEATSHIRTS & HOODIES", badge: "New", href: "#junior-gentleman" },
          { name: "TOPS", badge: "New", href: "#junior-gentleman" },
          { name: "TRACKSUITS", badge: "New", href: "#junior-gentleman" },
          { name: "PANTS", badge: "New", href: "#junior-gentleman" },
          { name: "Holiday & Family Events", href: "#junior-events" },
          { name: "Everyday Comfort Essentials", href: "#junior-essentials" },
        ],
      },
    ],

    products: [
      {
        id: "j1",
        name: "Children’s quilted zip-front jacket",
        price: 1750,
        originalPrice: 3500,
        primaryImage: "juniorr1.webp",
        altImage: "junnior-1.webp",
      },
      {
        id: "j2",
        name: "Boys Winter Tracksuit 2 Pocket",
        price: 68,
        originalPrice: 85,
        primaryImage: "junior--5.webp",
        altImage: "junior-5.webp",
      },
      {
        id: "j3",
        name: "Boys Waffle-knit Sweater",
        price: 1250,
        originalPrice: 2500,
        primaryImage: "juniorr.webp",
        altImage: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=900&auto=format&fit=crop",
      },
    ],
  },
};
