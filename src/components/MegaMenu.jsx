"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import ProductCard from "./ProductCard";

export default function MegaMenu({
  data,
  isOpen,
  onMouseEnter,
  onMouseLeave,
  onAddToCart,
}) {
  const menuRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    gsap.killTweensOf(menu);

    if (isOpen) {
      menu.style.display = "block";

      gsap.fromTo(
        menu,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }
      );
    } else {
      gsap.to(menu, {
        opacity: 0,
        y: -5,
        duration: 0.18,
        onComplete: () => {
          if (menu) menu.style.display = "none";
        },
      });
    }
  }, [isOpen, data?.id]);

  if (!data) return null;

  const categories = (data.categories || [])
    .flatMap((group) => group.items || [])
    .slice(0, 5);

  return (
    <div
      ref={menuRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ display: "none", opacity: 0 }}
      className="absolute top-full left-0 right-0 z-50 w-full bg-white border-t border-zinc-200 shadow-xl text-zinc-900"
    >
      <div className="grid w-full grid-cols-12 gap-4 px-6 py-5 md:px-10">
        {/* Left side: 5 category links */}
        <div
          ref={leftRef}
          className="col-span-4 flex flex-col justify-center gap-5"
        >
          {categories.map((item, index) => (
            <Link
              key={`${item.href}-${index}`}
              href={item.href}
              className="text-xs md:text-sm font-medium uppercase tracking-wide text-zinc-800 hover:text-amber-700"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Right side: 3 product pictures */}
        <div
          ref={rightRef}
          className="col-span-8 grid grid-cols-3 gap-3 md:gap-5"
        >
          {(data.products || []).slice(0, 3).map((product) => (
            <div key={product.id} className="min-w-0">
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}