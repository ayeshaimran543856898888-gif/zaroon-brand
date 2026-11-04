"use client";

import { useState, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ShoppingBag } from "lucide-react";

gsap.registerPlugin(useGSAP);

const juniorsProducts = [
  { id: 1, name: "Boys Waffle‑knit Sweater", price: 1999, mrp: 4000, image: "/juniorr.webp" },
  { id: 2, name: "Children’s quilted zip-front jacket", price: 1499, mrp: 3000, image: "juniorr1.webp", hoverImage: "/junnior-1.webp" },
  { id: 3, name: "Boys Winter Tracksuit 2 Pocket", price: 1499, mrp: 3000, image: "/junior--5.webp", hoverImage: "/junior-5.webp" },
  { id: 4, name: "Boys Sweatshirt Half Zip", price: 2499, mrp: 5000, image: "/junior-3.jpg" },
  { id: 5, name: "Girls Winter Tracksuit", price: 1299, mrp: 2600, image: "/junior-4.jpg", hoverImage: "/junior--4.jpg" },
  { id: 6, name: "Girls Winter Tracksuit “MINNIE”", price: 1699, mrp: 3400, image: "/junior-5.jpg", hoverImage: "/junior--4.jpg" },
  { id: 7, name: "Boys Winter Tracksuit", price: 799, mrp: 1600, image:"/junior-6.jpg", hoverImage: "/junior--4.jpg" },
  { id: 8, name: "*GIRLS WIDE LEG PANTS*", price: 1399, mrp: 2800, image: "/junior-7.jpg" },
  { id: 9, name: "*GIRLS WIDE LEG PANTS*", price: 1899, mrp: 3800, image: "/junior-8.jpg", },
  { id: 10, name: "Boys Co-Ord Set", price: 1599, mrp: 3200, image: "/junior-9.jpg" },
  { id: 11, name: "Boys Co-Ord Set", price: 1199, mrp: 2400, image: "/junior-10.jpg" },
  { id: 12, name: "Boys \"BEN 10\" Tracksuit", price: 2999, mrp: 5800, image: "/junior-11.jpg", hoverImage: "/junior--4.jpg" },
];

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const getDiscount = (price, mrp) => Math.round((1 - price / mrp) * 100);
const formatPrice = (n) => `Rs.${n.toLocaleString("en-PK")}`;

function ProductCard({ product }) {
  const discount = getDiscount(product.price, product.mrp);
  const href = `/products/juniors-${slugify(product.name)}-${product.id}`;

  return (
    <div className="product-card group relative flex flex-col border border-transparent p-2 transition-all duration-300 hover:border-black/20">
      <div className="relative aspect-3/4 overflow-hidden bg-neutral-100">
        <Link href={href} aria-label={product.name} className="absolute inset-0 z-5" />

        <span className="pointer-events-none absolute left-3 top-3 z-10 bg-black px-3 py-1 text-xs font-medium text-white">
          {discount}% OFF
        </span>

        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className={`pointer-events-none object-cover transition-all duration-500 group-hover:scale-105 ${
            product.hoverImage ? "group-hover:opacity-0" : ""
          }`}
        />

        {product.hoverImage && (
          <Image
            src={product.hoverImage}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="pointer-events-none object-cover opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
          />
        )}

        <button
          type="button"
          className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-white px-4 py-3 text-xs font-bold uppercase tracking-widest text-black transition-transform duration-300 md:translate-y-full md:group-hover:translate-y-0"
        >
          Add to Basket
          <ShoppingBag className="h-4 w-4" />
        </button>
      </div>

      <Link href={href} className="mt-4 block text-center">
        <h3 className="text-sm text-neutral-800 hover:underline">{product.name}</h3>
        <p className="mt-1 text-sm font-semibold text-black">
          {formatPrice(product.price)}{" "}
          <span className="font-normal text-neutral-400 line-through">
            {formatPrice(product.mrp)}
          </span>
        </p>
      </Link>
    </div>
  );
}

export default function JuniorsPage() {
  const [sort, setSort] = useState("default");
  const container = useRef(null);

  const sorted = useMemo(() => {
    const list = [...juniorsProducts];
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [sort]);

  useGSAP(
    () => {
      gsap.fromTo(
        ".product-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
        }
      );
    },
    { scope: container, dependencies: [sort] }
  );

  return (
    <div ref={container} className="min-h-screen bg-white text-neutral-900">
      

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex items-center justify-between text-sm">
          <span className="text-neutral-600">{sorted.length} items</span>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-neutral-300 bg-white px-3 py-2 text-neutral-900 outline-none"
          >
            <option value="default">Sort</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {sorted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}