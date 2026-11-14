
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";
import { Search, X, ArrowRight, Tag } from "lucide-react";

export default function SearchModal({ isOpen, onClose }) {
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const inputRef = useRef(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const popularSearches = [
    "Shirts",
    "T-Shirts",
    "Trousers",
    "Accessories",
    "Women",
    "Juniors",
  ];

  // Fetch real products from MongoDB API
  useEffect(() => {
    if (!isOpen) return;

    const controller = new AbortController();

    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "/api/products?limit=200",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to load products.");
        }

        const data = await response.json();

        setProducts(data.products || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Products load nahi ho sake. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => controller.abort();
  }, [isOpen]);

  // GSAP animation
  useEffect(() => {
    if (!overlayRef.current || !panelRef.current) return;

    gsap.killTweensOf([overlayRef.current, panelRef.current]);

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
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          ease: "power3.out",
        }
      );

      inputRef.current?.focus();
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

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Search products
  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return products.slice(0, 3);

    return products.filter((product) => {
      const searchableText = [
        product.name,
        product.category,
        product.gender,
        product.collection,
        product.slug,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [products, searchTerm]);

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 backdrop-blur-md opacity-0 pointer-events-none"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="mt-0 w-full max-w-4xl rounded-b-2xl border-b border-zinc-200 bg-white p-5 shadow-2xl sm:p-8"
      >
        {/* Search Input */}
        <div className="flex items-center justify-between gap-3 border-b border-zinc-200 pb-4">
          <div className="flex w-full items-center gap-3">
            <Search className="h-5 w-5 shrink-0 text-zinc-400" />

            <input
              ref={inputRef}
              type="text"
              placeholder="Search products, categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-base font-medium text-zinc-900 outline-none placeholder:text-zinc-400 sm:text-lg"
            />
          </div>

          <button
            onClick={onClose}
            aria-label="Close search"
            className="rounded-full p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Trending Searches */}
        <div className="pt-5">
          <div className="mb-3 flex items-center gap-2">
            <Tag className="h-3.5 w-3.5 text-zinc-400" />

            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
              Trending Searches
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {popularSearches.map((term) => (
              <button
                key={term}
                onClick={() => setSearchTerm(term)}
                className="rounded-full bg-zinc-100 px-3 py-1.5 text-xs text-zinc-700 transition hover:bg-zinc-200"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Actual Database Products */}
        <div className="mt-6 border-t border-zinc-100 pt-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
              {searchTerm.trim() ? "Search Results" : "Featured Products"}
            </span>

            {!loading && (
              <span className="text-xs text-zinc-400">
                {filteredProducts.length} Products
              </span>
            )}
          </div>

          {loading ? (
            <p className="py-8 text-center text-sm text-zinc-500">
              Loading products...
            </p>
          ) : error ? (
            <p className="py-8 text-center text-sm text-red-500">
              {error}
            </p>
          ) : filteredProducts.length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-500">
              No products found. Try another search.
            </p>
          ) : (
            <div className="grid max-h-[55vh] grid-cols-1 gap-3 overflow-y-auto sm:grid-cols-2 sm:grid-cols-3">
              {filteredProducts.map((product) => (
                <Link
                  key={product._id}
                  href={`/products/${product.slug}`}
                  onClick={onClose}
                  className="group flex items-center gap-3 rounded-lg border border-transparent p-2 transition hover:border-zinc-200 hover:bg-zinc-50"
                >
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded bg-zinc-100">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-zinc-400">
                        No Image
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-zinc-900 group-hover:text-amber-900">
                      {product.name}
                    </p>

                    <p className="mt-1 truncate text-[11px] capitalize text-zinc-500">
                      {product.gender || product.category}
                    </p>

                    <p className="mt-1 text-xs font-medium text-zinc-800">
                      {product.price}
                    </p>
                  </div>

                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-300 transition group-hover:text-black" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}