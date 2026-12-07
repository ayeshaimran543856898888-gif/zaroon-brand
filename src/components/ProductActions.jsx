"use client";

import { useState, useRef } from "react";
import gsap from "gsap";

/**
 * ProductActions – client component for size selection, quantity, and cart.
 * Props: product (from products.js shape)
 */
export default function ProductActions({ product }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [confirmation, setConfirmation] = useState("");

  const confirmRef = useRef(null);
  const errorRef = useRef(null);
  const btnRef = useRef(null);

  /* ── Helpers ──────────────────────────────────────────────────────────── */
  const showConfirm = (msg) => {
    setConfirmation(msg);
    setSizeError(false);
    if (confirmRef.current) {
      gsap.fromTo(
        confirmRef.current,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
      );
      gsap.to(confirmRef.current, {
        opacity: 0,
        delay: 3,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => setConfirmation(""),
      });
    }
  };

  const shakeError = () => {
    setSizeError(true);
    if (errorRef.current) {
      gsap.fromTo(
        errorRef.current,
        { x: 0 },
        { x: [-6, 6, -4, 4, 0], duration: 0.4, ease: "power1.inOut" }
      );
    }
  };

  /* ── Add to basket ────────────────────────────────────────────────────── */
  const handleAdd = () => {
    if (!selectedSize) {
      shakeError();
      return;
    }

    const key = "zaroon-cart";
    const cart = JSON.parse(localStorage.getItem(key) || "[]");

    const existing = cart.find(
      (i) => i.slug === product.slug && i.size === selectedSize
    );

    if (existing) {
      existing.qty = Math.min(10, existing.qty + qty);
    } else {
      cart.push({
        slug: product.slug,
        name: product.name,
        image: product.image,
        price: product.price,
        size: selectedSize,
        qty: Math.min(10, qty),
      });
    }

    localStorage.setItem(key, JSON.stringify(cart));
    window.location.href="/cart"; // Redirect to cart page after adding

    // Pulse button
    if (btnRef.current) {
      gsap.fromTo(
        btnRef.current,
        { scale: 0.97 },
        { scale: 1, duration: 0.3, ease: "back.out(2)" }
      );
    }

    showConfirm(`✓ Added to basket — Size ${selectedSize}, Qty ${qty}`);
    setQty(1);
  };

  return (
    <div className="mt-7 flex flex-col gap-6">
      {/* ── Size Picker ──────────────────────────────────────────────────── */}
      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <p className="text-[11px] font-semibold tracking-widest uppercase text-zinc-500">
            Size
          </p>
          {selectedSize && (
            <span className="text-[11px] text-zinc-400">
              Selected:{" "}
              <span className="font-semibold text-zinc-700">{selectedSize}</span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {product.sizes.map((size) => {
            const active = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => {
                  setSelectedSize(size);
                  setSizeError(false);
                }}
                className={[
                  "min-w-[44px] min-h-[44px] flex items-center justify-center rounded border px-3 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200",
                  active
                    ? "border-[#2b2320] bg-[#2b2320] text-white shadow-md"
                    : "border-zinc-300 bg-white text-zinc-700 hover:border-[#2b2320] hover:text-[#2b2320]",
                ].join(" ")}
              >
                {size}
              </button>
            );
          })}
        </div>

        {/* Size error */}
        {sizeError && (
          <p
            ref={errorRef}
            className="mt-2 text-[11px] font-medium text-red-500"
          >
            Please select a size.
          </p>
        )}
      </div>

      {/* ── Quantity ─────────────────────────────────────────────────────── */}
      <div>
        <p className="mb-2.5 text-[11px] font-semibold tracking-widest uppercase text-zinc-500">
          Quantity
        </p>
        <div className="flex items-center gap-0 rounded border border-zinc-300 w-fit overflow-hidden">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="flex h-11 w-11 items-center justify-center text-base font-medium text-zinc-600 transition hover:bg-zinc-100 active:bg-zinc-200"
          >
            −
          </button>
          <span className="flex h-11 w-11 items-center justify-center border-x border-zinc-300 text-sm font-semibold text-zinc-800 select-none">
            {qty}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQty((q) => Math.min(10, q + 1))}
            className="flex h-11 w-11 items-center justify-center text-base font-medium text-zinc-600 transition hover:bg-zinc-100 active:bg-zinc-200"
          >
            +
          </button>
        </div>
      </div>

      {/* ── Add to Basket Button ─────────────────────────────────────────── */}
      <button
        ref={btnRef}
        type="button"
        onClick={handleAdd}
        className="w-full rounded bg-[#2b2320] px-6 py-3.5 text-sm font-semibold tracking-wider uppercase text-white transition hover:bg-black focus:outline-none focus:ring-2 focus:ring-[#2b2320] focus:ring-offset-2"
      >
        Add to Basket
      </button>

      {/* ── Confirmation message ─────────────────────────────────────────── */}
      {confirmation && (
        <p
          ref={confirmRef}
          className="rounded bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-[12px] font-medium text-emerald-700"
        >
          {confirmation}
        </p>
      )}
    </div>
  );
}

