"use client";

import { useState, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ShoppingBag } from "lucide-react";

gsap.registerPlugin(useGSAP);

const accessoriesProducts = [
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

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const getDiscount = (price, mrp) =>
  Math.round((1 - price / mrp) * 100);

const formatPrice = (n) => `Rs.${n.toLocaleString("en-PK")}`;

function ProductCard({ product }) {
  const discount = getDiscount(product.price, product.mrp);

  const href = `/products/accessories-${slugify(product.name)}-${product.id}`;

  return (
    <div className="product-card group relative flex flex-col border border-transparent p-2 transition-all duration-300 hover:border-black/20">

      <div className="relative aspect-3/4 overflow-hidden bg-neutral-100">

        <Link
          href={href}
          aria-label={product.name}
          className="absolute inset-0 z-[5]"
        />

        <span className="pointer-events-none absolute left-3 top-3 z-10 bg-black px-3 py-1 text-xs font-medium text-white">
          {discount}% OFF
        </span>

        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="pointer-events-none object-cover transition-all duration-500 group-hover:scale-105"
        />

        <Link
          href={href}
          className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-black px-4 py-3 text-xs font-bold uppercase tracking-widest text-white transition-transform duration-300 md:translate-y-full md:group-hover:translate-y-0"
        >
          Add to Basket
          <ShoppingBag className="h-4 w-4" />
        </Link>

      </div>

      <Link href={href} className="mt-4 block text-center">
        <h3 className="text-sm text-neutral-800 hover:underline">
          {product.name}
        </h3>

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

export default function AccessoriesPage() {
  const [sort, setSort] = useState("default");
  const container = useRef(null);

  const sorted = useMemo(() => {
    const list = [...accessoriesProducts];

    if (sort === "low")
      list.sort((a, b) => a.price - b.price);

    if (sort === "high")
      list.sort((a, b) => b.price - a.price);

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
    <div
      ref={container}
      className="min-h-screen bg-white text-neutral-900"
    >

      <div className="mx-auto max-w-7xl px-6 pt-12 text-center">
        <h1 className="font-serif text-4xl tracking-wide">
          ACCESSORIES
        </h1>

        <p className="mt-3 text-sm text-neutral-500">
          Discover our latest accessories collection.
        </p>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-10">

        <div className="mb-8 flex items-center justify-between text-sm">
          <span className="text-neutral-600">
            {sorted.length} items
          </span>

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