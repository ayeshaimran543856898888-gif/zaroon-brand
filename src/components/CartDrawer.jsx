"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { X, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function CartDrawer({ isOpen, onClose, items, onRemoveItem }) {
  const overlayRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!overlayRef.current || !drawerRef.current) return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      gsap.to(overlayRef.current, {
        opacity: 1,
        pointerEvents: "auto",
        duration: 0.3,
        ease: "power2.out",
      });
      gsap.fromTo(
        drawerRef.current,
        { x: "100%" },
        { x: "0%", duration: 0.4, ease: "power3.out" }
      );
    } else {
      document.body.style.overflow = "";
      gsap.to(overlayRef.current, {
        opacity: 0,
        pointerEvents: "none",
        duration: 0.25,
        ease: "power2.in",
      });
      gsap.to(drawerRef.current, {
        x: "100%",
        duration: 0.3,
        ease: "power3.in",
      });
    }
  }, [isOpen]);

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity"
      onClick={onClose}
    >
      <div
        ref={drawerRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between"
        style={{ transform: "translateX(100%)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-100">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-zinc-900" />
            <h3 className="font-serif-luxury text-lg font-bold text-zinc-900">
              Shopping Bag ({items.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-zinc-100 text-zinc-500 hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="h-16 w-16 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-400 mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="font-serif-luxury text-lg font-medium text-zinc-900">
                Your shopping bag is empty
              </p>
              <p className="text-xs text-zinc-500 max-w-xs mt-1">
                Explore the Zaroon Men's, Women's, or Junior collections to add luxury garments.
              </p>
              <button
                onClick={onClose}
                className="mt-6 rounded-full bg-black px-6 py-2.5 text-xs font-semibold text-white tracking-wider uppercase hover:bg-zinc-800 transition-colors"
              >
                Start Exploring
              </button>
            </div>
          ) : (
            items.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="flex items-center gap-4 p-3 bg-zinc-50 rounded-lg border border-zinc-100"
              >
                <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded bg-zinc-200">
                  <Image
                    src={item.primaryImage}
                    alt={item.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">
                    {item.category}
                  </span>
                  <h4 className="text-xs font-semibold text-zinc-900 truncate">
                    {item.name}
                  </h4>
                  <div className="text-xs font-bold text-zinc-900 mt-1">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
                <button
                  onClick={() => onRemoveItem && onRemoveItem(index)}
                  className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer with totals */}
        {items.length > 0 && (
          <div className="p-6 border-t border-zinc-100 bg-zinc-50/50">
            <div className="flex items-center justify-between text-xs text-zinc-500 mb-1">
              <span>Estimated Shipping</span>
              <span className="text-emerald-700 font-medium">Complimentary</span>
            </div>
            <div className="flex items-center justify-between text-sm font-bold text-zinc-900 mb-4 pt-2 border-t border-zinc-200">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-black py-3 px-4 text-xs font-bold text-white tracking-widest uppercase hover:bg-zinc-800 transition-colors shadow-lg">
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-center text-zinc-400 mt-3">
              Complimentary gift wrapping & 30-day global returns
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
