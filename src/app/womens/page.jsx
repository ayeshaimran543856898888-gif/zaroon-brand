"use client";

import { useState, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ShoppingBag } from "lucide-react";

const womenProducts = [
  { id: 1, name: "Women Fleece Trouser Wide Leg", price: 1699, mrp: 4000, image: "/women-2.jpg" },
  { id: 2, name: "Women Leather Jacket", price: 2499, mrp: 5000, image: "/women-1.webp" },
  { id: 3, name: "Off-White leather handbag", price: 1999, mrp: 4000, image: "/women3.jpg", hoverImage: "/women-4.jpg" },
  { id: 4, name: "Canvas Box Flap Bag", price: 1499, mrp: 3000, image: "/women-4.webp", hoverImage: "/women-5.webp" },
  { id: 5, name: "Pique Trouser (Black)", price: 1299, mrp: 2500, image: "/women-5.jpg" },
  { id: 6, name: "Two‑tone Leather Bag", price: 2499, mrp: 4500, image: "/women-6.jpg" },
  { id: 7, name: "Black Leather Bag", price: 1799, mrp: 3200, image: "/women-7.jpg" },
  { id: 8, name: "Brown leather crossbody bag", price: 899, mrp: 1800, image: "/women-9.webp" },
  { id: 9, name: "Vintage Leather Bag", price: 2299, mrp: 4200, image: "/women-14.webp", hoverImage: "/women-15.webp" },
  { id: 10, name: "Light lavender/purple Bag", price: 1399, mrp: 2600, image: "/women-10.webp" },
  { id: 11, name: "Mini Curve Ring Bag", price: 1599, mrp: 2800, image: "/women-11.webp" },
  { id: 12, name: "Emerald Green Mini Bowling Bag", price: 3999, mrp: 6500, image: "/women-15.jpg", hoverImage: "/women--17.jpg" },
  { id: 13, name: "Off-White Embossed Box Bag", price: 999, mrp: 2000, image: "/women-16.jpg", hoverImage: "/women-16.webp" },
  { id: 14, name: "Vintage Charm Box Bag - White", price: 2799, mrp: 5000, image: "/women-18.jpg", hoverImage: "/women-18.webp" },
  { id: 15, name: "Women Co-ord Set", price: 1899, mrp: 3500, image: "/women-17.jpg", hoverImage: "/women-17.webp" },
  { id: 16, name: "Women Cord Set", price: 2199, mrp: 4300, image: "/women--15.jpg" },
];

const slugify = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const getDiscount = (price, mrp) =>
  Math.round((1 - price / mrp) * 100);

const formatPrice = (n) => `Rs.${n.toLocaleString("en-PK")}`;

function ProductCard({ product }) {
  const [size, setSize] = useState("M");
  const [showSizes, setShowSizes] = useState(false);

  const href = `/products/women-${slugify(product.name)}-${product.id}`;

  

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
          className={`pointer-events-none object-cover transition-all duration-700 group-hover:scale-105 ${
            product.hoverImage ? "group-hover:opacity-0" : ""
          }`}
        />

        {product.hoverImage && (
          <Image
            src={product.hoverImage}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="pointer-events-none object-cover opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
        )}

        <button
          type="button"
        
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

export default function WomensPage() {
  const [sort, setSort] = useState("default");
  const container = useRef(null);

  const sorted = useMemo(() => {
    const list = [...womenProducts];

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
      <section ref={container} className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex items-center justify-between text-sm">
          <span className="text-neutral-600">{sorted.length} items</span>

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