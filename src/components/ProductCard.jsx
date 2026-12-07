"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { Heart, ShoppingBag } from "lucide-react";
import { formatPrice, getDiscount } from "@/data/products";

export default function ProductCard({ product, onAddToCart }) {
  const primaryImgRef = useRef(null);
  const altImgRef = useRef(null);
  const overlayActionsRef = useRef(null);

  // Naye data (products.js) aur purane home data dono support karein
  const primarySrc = product.image ?? product.primaryImage;
  const altSrc = product.hoverImage ?? product.altImage;
  const href = product.slug ? `/products/${product.slug}` : "#";

  const hasRsPrice = product.mrp !== undefined;
  const discount = hasRsPrice ? getDiscount(product.price, product.mrp) : null;
  const badge = product.tag ?? (discount ? `${discount}% OFF` : null);
  const priceText = hasRsPrice
    ? formatPrice(product.price)
    : `$${product.price.toFixed(2)}`;
  const oldPriceText = hasRsPrice
    ? formatPrice(product.mrp)
    : product.originalPrice
      ? `$${product.originalPrice.toFixed(2)}`
      : null;

  const handleMouseEnter = () => {
    if (altSrc && primaryImgRef.current && altImgRef.current) {
      gsap.to(primaryImgRef.current, {
        opacity: 0,
        scale: 1.08,
        duration: 0.55,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(altImgRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.55,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (overlayActionsRef.current) {
      gsap.to(overlayActionsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const handleMouseLeave = () => {
    if (altSrc && primaryImgRef.current && altImgRef.current) {
      gsap.to(primaryImgRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.55,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(altImgRef.current, {
        opacity: 0,
        scale: 1.08,
        duration: 0.55,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (overlayActionsRef.current) {
      gsap.to(overlayActionsRef.current, {
        opacity: 0,
        y: 8,
        duration: 0.3,
        ease: "power2.in",
        overwrite: "auto",
      });
    }
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="product-card group relative flex flex-col rounded-lg border border-zinc-100/80 bg-white p-2.5 transition-all duration-300 hover:shadow-xl hover:shadow-zinc-900/5"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md bg-zinc-100">
        {/* Primary image */}
        <div
          ref={primaryImgRef}
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <Image
            src={primarySrc}
            alt={`${product.name} - Front view`}
            fill
            sizes="(max-width: 639px) 100vw, 50vw"
            className="object-cover object-top"
          />
        </div>

        {/* Hover image (sirf tab jab hoverImage ho) */}
        {altSrc && (
          <div
            ref={altImgRef}
            className="absolute inset-0 h-full w-full opacity-0 will-change-transform"
            style={{ transform: "scale(1.08)" }}
          >
            <Image
              src={altSrc}
              alt={`${product.name} - Alternative view`}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover object-top"
            />
          </div>
        )}

        {/* Clickable overlay: poori image product page par le jaye */}
        <Link
          href={href}
          aria-label={product.name}
          className="absolute inset-0 z-[5]"
        />

        {/* Badge */}
        {badge && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 rounded-sm bg-black/85 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white shadow-sm backdrop-blur-sm">
            {badge}
          </span>
        )}

        {/* Hover action bar (Link ke upar, is liye z-10) */}
        <div
          ref={overlayActionsRef}
          className="absolute inset-x-2.5 bottom-2.5 z-10 flex translate-y-2 items-center justify-between gap-1.5 opacity-0"
        >
          <button
            type="button"
            onClick={() => onAddToCart && onAddToCart(product)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded bg-white/95 px-3 py-2 text-xs font-medium text-zinc-900 shadow-md backdrop-blur-md transition-colors hover:bg-black hover:text-white"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Quick Add
          </button>
          <button
            type="button"
            aria-label="Wishlist"
            className="flex h-8 w-8 items-center justify-center rounded bg-white/95 text-zinc-700 shadow-md backdrop-blur-md transition-colors hover:bg-white hover:text-red-500"
          >
            <Heart className="h-4 w-4" />
          </button>
        </div>

        {/* Hover hint */}
        <div className="pointer-events-none absolute bottom-2 right-2 z-[6] transition-opacity duration-200 group-hover:opacity-0">
          <span className="rounded bg-black/40 px-1.5 py-0.5 text-[9px] tracking-tight text-white/90 backdrop-blur-xs">
            Hover to rotate
          </span>
        </div>
      </div>

      {/* Details: poora block product page ka link hai */}
      <Link href={href} className="mt-3 flex flex-col space-y-1">
        <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
          {product.category}
        </span>
        <h4 className="line-clamp-1 text-xs font-semibold text-zinc-900 transition-colors group-hover:text-amber-900">
          {product.name}
        </h4>

        <div className="flex items-center gap-2 pt-0.5">
          <span className="text-sm font-bold text-zinc-900">{priceText}</span>
          {oldPriceText && (
            <span className="text-xs text-zinc-400 line-through">{oldPriceText}</span>
          )}
        </div>
      </Link>

      {/* Color swatches */}
      {product.colors && product.colors.length > 0 && (
        <div className="flex items-center gap-1 pt-1">
          {product.colors.map((color) => (
            <span
              key={color}
              className="h-2.5 w-2.5 rounded-full border border-black/10 transition-transform hover:scale-125"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      )}
    </div>
  );
}