"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "./Footer";

const collection = [
  {
    title: "T-SHIRTS",
    image: "/t-shirts.webp",
    link: "/collection/t-shirts",
  },
  {
    title: "SHIRTS",
    image: "/shirts.webp",
    link: "/collection/shirts",
  },
  {
    title: "Sweatshirts",
    image: "/sweatshirts.webp",
    link: "/collection/sweatshirts",
  },
  {
    title: "Pents",
    image: "/pents.webp",
    link: "/collection/pants",
  },
  {
    title: "TROUSERS",
    image: "/trousers.webp",
    link: "/collection/trousers",
  },
  {
    title: "ACCESSORIES",
    image: "/accessories.webp",
    link: "/collection/accessories",
  },
];

const products = [
  {
    id: 1,
    name: "Women Leather Jacket",
    image: "/junnior-1.webp",
    hoverImage: "/junnior-1.webp",
    price: 1750,
    originalPrice: 3500,
    link: "/collection/juniors",
  },
  {
    id: 2,
    name: "Women Leather Jacket",
    image: "/junior-2.webp",
    hoverImage: "/junior--2.jpg",
    price: 999,
    originalPrice: 1500,
    link: "/collection/juniors",
  },
  {
    id: 3,
    name: "Women Leather Jacket",
    image: "/junior-3.webp",
    hoverImage: "/junior-3.webp",
    price: 1499,
    originalPrice: 3000,
    link: "/collection/juniors",
  },
  {
    id: 4,
    name: "Women Leather Jacket",
    image: "/junior-4.webp",
    hoverImage: "/junior--4.webp",
    price: 2499,
    originalPrice: 5000,
    link: "/collection/juniors",
  },
  {
    id: 5,
    name: "Boys Winter Tracksuit 2 Pocket",
    image: "/junior-5.webp",
    hoverImage: "/junior--5.webp",
    price: 1900,
    originalPrice: 4000,
    link: "/collection/juniors",
  },
  {
    id: 6,
    name: "Boys Tracksuit",
    image: "/junior-6.webp",
    hoverImage: "/junior--6.webp",
    price: 1900,
    originalPrice: 5000,
    link: "/collection/juniors",
  },
  {
    id: 7,
    name: "Women Leather Jacket",
    image: "/women-1.webp",
    hoverImage: "/women--1.webp",
    price: 6000,
    originalPrice: 15000,
    link: "/collection/womens",
  },
  {
    id: 8,
    name: "Women Leather Jacket",
    image: "/women-2.webp",
    hoverImage: "/women--2.webp",
    price: 1900,
    originalPrice: 4000,
    link: "/collection/womens",
  },
];

function ProductCard({ product }) {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );

  return (
    <Link href={product.link} className="group block">
      <div className="relative aspect-3/4 overflow-hidden bg-zinc-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
          className="object-cover transition-opacity duration-500 group-hover:opacity-0"
        />
        <Image
          src={product.hoverImage}
          alt={`${product.name} hover`}
          fill
          sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
          className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="absolute left-2 top-2 z-10 bg-black px-2 py-1 text-[10px] font-medium text-white sm:text-xs">
          {discount}% OFF
        </span>
        <div className="absolute inset-x-0 bottom-0 z-10 flex translate-y-0 items-center justify-between border-t border-zinc-200 bg-white px-3 py-2.5 transition-transform duration-300 sm:translate-y-full sm:group-hover:translate-y-0">
          <button
            type="button"
            className="text-xs text-zinc-800 hover:text-black sm:text-sm"
          >
            Add to Basket
          </button>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-zinc-800"
          >
            <path d="M6 7h12l1 13H5L6 7z" />
            <path d="M9 7V5a3 3 0 0 1 6 0v2" />
          </svg>
        </div>
      </div>

      <div className="px-1 pt-3 text-center">
        <h3 className="text-xs text-zinc-800 sm:text-sm">{product.name}</h3>
        <p className="mt-1 text-xs font-semibold text-zinc-900 sm:text-sm">
          Rs.{product.price.toLocaleString("en-PK")}{" "}
          <span className="font-normal text-zinc-500 line-through">
            Rs.{product.originalPrice.toLocaleString("en-PK")}
          </span>
        </p>
      </div>
    </Link>
  );
}
function QualitySection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-28">
        <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-zinc-600 sm:text-xs">
          Crafted with care
        </p>

        <h2 className="mt-4 text-2xl font-semibold leading-tight text-zinc-900 sm:text-4xl lg:text-5xl">
          Quality You Can Feel in Every Stitch
        </h2>

        <span className="mx-auto mt-8 block h-px w-24 bg-zinc-900" />

        <div className="mt-10 space-y-6 text-sm leading-relaxed text-zinc-700 sm:text-base">
          <p>
            At Zaroon, quality is never an afterthought. Every piece begins with
            carefully selected fabrics, is crafted for a modern fit, and finished
            with attention to every detail.
          </p>
          <p>
            From everyday essentials to standout styles, we create clothing that
            looks as good as it feels, designed for lasting comfort, lasting
            quality, and a style that stays with you, wash after wash.
          </p>
        </div>
        
        <Link
          href="/juniors"
          className="mt-12 inline-block bg-zinc-800 px-10 py-4 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-black sm:text-sm"
        >
          Shop the Collection
        </Link>
      </div>
    </section>
  );
}





export default function CategoriesGrid() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1800px] px-3 pt-3 pb-12 sm:px-5 sm:pb-16 lg:px-8">
        <div className="grid grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
          {collection.map((collection, index) => (
            <Link
              key={collection.title}
              href={collection.link}
              className="group relative block aspect-3/4 overflow-hidden bg-zinc-100"
            >
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                priority={index < 2}
                sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/15 transition-colors duration-500 group-hover:bg-black/35" />
              <div className="absolute inset-0 flex items-center justify-center p-3">
                <div className="whitespace-nowrap text-center">
                  <h3 className="text-[6px] font-semibold tracking-normal  text-white drop-shadow-lg sm:text-sm sm:tracking-wide md:text-xl">
                    {collection.title}
                  </h3>
                  <span className="mt-3 inline-block translate-y-2 border-b border-white pb-1 text-[10px] tracking-[0.2em] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:text-xs">
                    SHOP NOW
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1800px] grid-cols-1 gap-3 px-2 pb-12 sm:grid-cols-2 sm:gap-5 sm:px-4">
        <Link
          href="/womens"
          className="group relative block aspect-4/5 overflow-hidden bg-zinc-100"
        >
          <Image
            src="/women.jpg"
            alt="Women's Collection"
            fill
            sizes="(max-width: 639px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/35" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-xl font-semibold tracking-[0.2em] text-white sm:text-2xl">
              WOMEN'S COLLECTION
            </h2>
          </div>
        </Link>

        <Link
          href="/juniors"
          className="group relative block aspect-4/5 overflow-hidden bg-zinc-100"
        >
          <Image
            src="/juniors.jpg"
            alt="Juniors Collection"
            fill
            sizes="(max-width: 639px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/35" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-xl font-semibold tracking-[0.2em] text-white sm:text-2xl">
              JUNIORS COLLECTION
            </h2>
          </div>
        </Link>
      </div>

      <div className="mx-auto flex w-full max-w-[1800px] items-center justify-between px-3 py-6 sm:px-5 sm:py-8 lg:px-8">
        <h2 className="text-base font-medium uppercase tracking-[0.18em] text-zinc-900 sm:text-2xl">
          THE NEW EDIT
        </h2>
        <Link
          href="/juniors"
          className="group flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.15em] text-zinc-600 transition hover:text-black sm:text-xs"
        >
          VIEW ALL
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>

      <div className="mx-auto w-full max-w-[1800px] px-3 pb-12 sm:px-5 sm:pb-16 lg:px-8">
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
      
      <div className="mx-auto grid w-full max-w-[1800px] grid-cols-1 gap-3 px-2 pb-12 sm:grid-cols-2 sm:gap-5 sm:px-4">
        <Link
          href="/juniors"
          className="group relative block aspect-4/5 overflow-hidden bg-zinc-100"
        >
          <Image
            src="/Street_Ready.webp"
            alt="Street_Ready"
            fill
            sizes="(max-width: 639px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/35" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-xl font-semibold tracking-[0.2em] text-white sm:text-2xl">
              Street_Ready
            </h2>
          </div>
        </Link>

        <Link
          href="/juniors"
          className="group relative block aspect-4/5 overflow-hidden bg-zinc-100"
        >
          <Image
            src="/Cozy_Zip.webp"
            alt="Cozy_Zip"
            fill
            sizes="(max-width: 639px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/35" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-xl font-semibold tracking-[0.2em] text-white sm:text-2xl">
              Copy_Zip
            </h2>
          </div>
        </Link>
      </div>
      <QualitySection/>
    </section>
  )};
    