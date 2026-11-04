"use client";

import ProductCard from "@/components/ProductCard";

/**
 * "YOU MAY ALSO LIKE" section.
 * Renders a 2-col (mobile) → 3-col (sm) → 4-col (lg) responsive grid.
 * White background, #2b2320 heading, uppercase tracked — no new deps.
 */
export default function RelatedSection({ products }) {
  if (!products?.length) return null;

  return (
    <section className="w-full bg-white py-16 sm:py-20">
      {/* Section header */}
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col items-center gap-3 text-center">
          <p className="text-[10px] font-semibold tracking-[0.25em] uppercase text-zinc-400">
            Curated for you
          </p>
          <h2
            className="text-xl font-bold tracking-[0.18em] uppercase sm:text-2xl"
            style={{ color: "#2b2320" }}
          >
            You May Also Like
          </h2>
          {/* Decorative rule */}
          <span
            className="mt-1 block h-px w-12 bg-amber-700"
            aria-hidden="true"
          />
        </div>

        {/* Responsive grid: 2 cols → 3 cols → 4 cols */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
