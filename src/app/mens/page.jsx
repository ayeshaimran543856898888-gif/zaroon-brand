"use client";

import { useState, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ShoppingBag } from "lucide-react";

gsap.registerPlugin(useGSAP);

const menProducts = [
  { id: 1, name: "*Export Mens Fleece Hoodies*", price: 1699, mrp: 4000, image: "men-1.jpg" },
  { id: 2, name: "Mens Sweat Shirt", price: 4999, mrp: 7500, image: "men-2.jpg" },
  { id: 3, name: "Mens Sweat Shirt", price: 1999, mrp: 4000, image: "men-3.jpg" },
  { id: 4, name: "Mens Thread & 11° Sweatshirt", price: 1499, mrp: 3000, image: "men--3.jpg" },
  { id: 5, name: "*Mens Fleece Trouser Wide Leg (Black)*", price: 1299, mrp: 2500, image: "men-5.jpg" },
  { id: 6, name: "*Mens Fleece Trouser Wide Leg (white)*", price: 2499, mrp: 4500, image: "/men-6.jpg" },
  { id: 7, name: "Pique Trouser (Navy)", price: 1799, mrp: 3200, image: "/men-7.jpg" },
  { id: 8, name: "Pique Trouser (white)", price: 899, mrp: 1800, image: "/men-8.jpg" },
  { id: 9, name: "Men's Watch (Rose-Gold)", price: 2299, mrp: 4200, image: "/men-9.jpg" },
  { id: 10, name: "Men's Watch (Golden Face)", price: 1399, mrp: 2600, image: "/men-10.jpg" },
  { id: 11, name: "Men's Watch (Gray Face)", price: 1599, mrp: 2800, image: "/men-11.jpg" },
  { id: 12, name: "Men's Watch (Blue Face)", price: 3999, mrp: 6500, image: "/men-12.jpg" },
  { id: 13, name: "Black Leather Belt", price: 999, mrp: 2000, image: "/men-13.jpg" },
  { id: 14, name: "Black leather belt", price: 999, mrp: 2000, image: "/men-14.jpg" },
  { id: 15, name: "Black Leather Wallet", price: 999, mrp: 2000, image: "/men-15.jpg" },
  { id: 16, name: "Mens Thread & 11° Sweatshirt", price: 999, mrp: 2000, image: "/men-16.jpg" },
];

const slugify = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const getDiscount = (price, mrp) =>
  Math.round((1 - price / mrp) * 100);

const formatPrice = (n) => `Rs.${n.toLocaleString("en-PK")}`;

function ProductCard({ product }) {
  const [size, setSize] = useState("M");
  const [showSizes, setShowSizes] = useState(false);

  const href = `/products/men-${slugify(product.name)}-${product.id}`;

  const sizes = ["S", "M", "L", "XL"];

  const handleAdd = () => {
    const key = "zaroon-cart";
    const cart = JSON.parse(localStorage.getItem(key) || "[]");

    const existing = cart.find(
      (item) => item.slug === href && item.size === size
    );

    if (existing) {
      existing.qty = Math.min(10, existing.qty + 1);
    } else {
      cart.push({
        slug: href,
        name: product.name,
        image: product.image,
        price: product.price,
        size,
        qty: 1,
      });
    }

    localStorage.setItem(key, JSON.stringify(cart));
    window.location.href = "/checkout";
  };

  return (
    <div className="product-card group flex flex-col">
      <div className="relative aspect-3/4 overflow-hidden bg-neutral-100">
        <Link
          href={href}
          aria-label={product.name}
          className="absolute inset-0 z-[1]"
        />

        <span className="absolute left-3 top-3 z-10 bg-black px-3 py-1 text-xs font-medium text-white">
          {getDiscount(product.price, product.mrp)}% OFF
        </span>

        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="pointer-events-none object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <button
          type="button"
          onClick={() => setShowSizes(!showSizes)}
          className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-white px-4 py-3 text-xs font-bold uppercase tracking-widest text-black transition-transform duration-300 md:translate-y-full md:group-hover:translate-y-0"
        >
          Add to Basket
          <ShoppingBag className="ml-2 h-4 w-4" />
        </button>
      </div>

      {showSizes && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`border px-3 py-1 text-xs ${
                  size === s
                    ? "bg-[#2b2320] text-white border-[#2b2320]"
                    : "border-neutral-300"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="bg-[#2b2320] px-4 py-2 text-xs uppercase tracking-wider text-white"
          >
            Confirm
          </button>
        </div>
      )}

      <Link href={href} className="mt-4 block text-center">
        <h3 className="text-sm text-neutral-800">{product.name}</h3>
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

export default function MensPage() {
  const [sort, setSort] = useState("default");
  const container = useRef(null);

  const sorted = useMemo(() => {
    const list = [...menProducts];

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
    <main className="min-h-screen bg-white">
      <section
        ref={container}
        className="mx-auto max-w-7xl px-6 py-10"
      >
        <div className="mb-8 flex items-center justify-between text-sm">
          <span className="text-neutral-600">
            {sorted.length} items
          </span>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-neutral-300 bg-white px-3 py-2 outline-none"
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
    </main>
  );
}