import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  products,
  getProductBySlug,
  getRelatedProducts,
  getDiscount,
  formatPrice,
} from "@/data/products";
import ProductActions from "@/components/ProductActions";
import ProductCard from "@/components/ProductCard";
import RelatedSection from "@/components/RelatedSection";

/* ── Static params for full SSG ────────────────────────────────────────── */
export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

/* ── Metadata ───────────────────────────────────────────────────────────── */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found | ZAROON" };
  return {
    title: `${product.name} | ZAROON`,
    description: product.description,
  };
}

/* ── Page ───────────────────────────────────────────────────────────────── */
export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const discount = getDiscount(product.price, product.mrp);

  // Normalise image paths to always have a leading slash
  const mainImage = product.image?.startsWith("/")
    ? product.image
    : `/${product.image}`;
  const hoverImage = product.hoverImage
    ? product.hoverImage.startsWith("/")
      ? product.hoverImage
      : `/${product.hoverImage}`
    : null;

  return (
    <div className="min-h-screen w-full bg-white text-zinc-900">
      {/* ── Product Detail ─────────────────────────────────────────────── */}
      <main className="mx-auto max-w-1400px px-4 pt-28 pb-16 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">

          {/* ── Gallery ──────────────────────────────────────────────────── */}
          <div className="w-full lg:w-[55%]">
            <div className="flex flex-col gap-3">

              {/* Main image */}
              <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl bg-zinc-100">
                <Image
                  src={mainImage}
                  alt={`${product.name} – front`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-top"
                  priority
                />
                {/* Discount badge */}
                {discount > 0 && (
                  <span className="absolute top-3 left-3 z-10 rounded-sm bg-black/85 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-medium tracking-wider uppercase text-white">
                    {discount}% OFF
                  </span>
                )}
              </div>

              {/* Hover / secondary image */}
              {hoverImage && (
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-zinc-100">
                  <Image
                    src={hoverImage}
                    alt={`${product.name} – alternate view`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover object-top"
                  />
                </div>
              )}
            </div>
          </div>

          {/* ── Info panel ───────────────────────────────────────────────── */}
          <div className="w-full lg:w-[45%] lg:pt-4">

            {/* Breadcrumb */}
            <nav
              aria-label="breadcrumb"
              className="mb-6 flex items-center gap-2 text-[11px] tracking-widest uppercase text-zinc-400"
            >
              <Link href="/" className="hover:text-zinc-700 transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-zinc-500">{product.category}</span>
              <span>/</span>
              <span className="line-clamp-1 text-zinc-700">{product.name}</span>
            </nav>

            {/* Category label */}
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-amber-700 mb-2">
              {product.category}
            </p>

            {/* Name */}
            <h1 className="font-[var(--font-playfair)] text-2xl font-bold leading-snug text-zinc-900 sm:text-3xl lg:text-4xl">
              {product.name}
            </h1>

            {/* Pricing */}
            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <span className="text-2xl font-bold text-zinc-900">
                {formatPrice(product.price)}
              </span>
              <span className="text-base text-zinc-400 line-through">
                {formatPrice(product.mrp)}
              </span>
              {discount > 0 && (
                <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                  {discount}% OFF
                </span>
              )}
            </div>

            {/* Description */}
            <div className="mt-7 border-t border-zinc-100 pt-6">
              <p className="text-sm leading-relaxed text-zinc-600">
                {product.description}
              </p>
            </div>

            {/* ── Size selector, qty & add-to-basket (client) ─────────────── */}
            <ProductActions product={product} />

            {/* Trust badges */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-zinc-100 pt-6 text-center">
              {[
                { icon: "🚚", label: "Free delivery\nover Rs.5000" },
                { icon: "↩️", label: "7-day\nreturns" },
                { icon: "🔒", label: "Secure\ncheckout" },
              ].map(({ icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1">
                  <span className="text-lg">{icon}</span>
                  <span className="text-[10px] leading-snug text-zinc-500 whitespace-pre-line">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* ── You May Also Like ──────────────────────────────────────────────── */}
      {related.length > 0 && <RelatedSection products={related} />}
    </div>
  );
}
