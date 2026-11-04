"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Search, X, ArrowRight, Tag } from "lucide-react";
import Image from "next/image";

export default function SearchModal({ isOpen, onClose }) {
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");

  const popularSearches = [
    "Linen Overshirt",
    "Tailored Blazer",
    "Silk Charmeuse Blouse",
    "Junior Oxford Shirt",
    "Double-Breasted Trench",
    "Cashmere Knitwear",
  ];

  const quickResults = [
    {
      name: "Italian Structured Linen Shirt",
      category: "Men's Luxury Shirts",
      price: "$185",
      img: "men-1.jpg",
    },
    {
      name: "Junior Classic Oxford Button-Down",
      category: "Junior Stylish Shirts",
      price: "$78",
      img: "men-2.jpg",
    },
    {
      name: "Draped Silk Charmeuse Blouse",
      category: "Women's Tops",
      price: "$240",
      img: "men-3.jpg",
    },
  ];

  useEffect(() => {
    if (!overlayRef.current || !panelRef.current) return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      gsap.to(overlayRef.current, {
        opacity: 1,
        pointerEvents: "auto",
        duration: 0.3,
        ease: "power2.out",
      });
      gsap.fromTo(
        panelRef.current,
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" }
      );
      setTimeout(() => inputRef.current?.focus(), 150);
    } else {
      document.body.style.overflow = "";
      gsap.to(overlayRef.current, {
        opacity: 0,
        pointerEvents: "none",
        duration: 0.25,
        ease: "power2.in",
      });
      gsap.to(panelRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
      });
    }
  }, [isOpen]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-md opacity-0 pointer-events-none transition-opacity"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-white shadow-2xl rounded-b-2xl p-6 sm:p-8 mt-0 border-b border-zinc-200"
      >
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
          <div className="flex items-center gap-3 w-full">
            <Search className="w-5 h-5 text-zinc-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search Zaroon Atelier: linen shirts, tailoring, dresses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-base sm:text-lg font-medium text-zinc-900 placeholder-zinc-400 focus:outline-none"
            />
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-zinc-100 text-zinc-500 hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Popular Searches */}
        <div className="pt-5">
          <div className="flex items-center gap-2 mb-3">
            <Tag className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
              Trending Searches
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {popularSearches.map((term, idx) => (
              <button
                key={idx}
                onClick={() => setSearchTerm(term)}
                className="text-xs bg-zinc-100 hover:bg-zinc-200 text-zinc-700 px-3 py-1.5 rounded-full transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Result Suggestions */}
        <div className="mt-6 pt-5 border-t border-zinc-100">
          <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-3">
            Featured in Zaroon Collection
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {quickResults.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-50 transition-colors cursor-pointer group border border-transparent hover:border-zinc-200"
              >
                <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded bg-zinc-100">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-zinc-900 truncate group-hover:text-amber-900">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-zinc-500">{item.price}</div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-300 group-hover:text-black transition-colors shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
