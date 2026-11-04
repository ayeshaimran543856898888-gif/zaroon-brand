"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { SlidersHorizontal, Grid2X2, Grip } from "lucide-react";

export default function PantsPage() {
  return (
    <>

      <main className="min-h-470px bg-white pt-5">
        {/* Collection toolbar */}
        <div className="flex items-center justify-end gap-6 px-6 md:px-12 py-6">
          <span className="text-sm text-gray-700">0 items</span>

          <button className="flex items-center gap-2 text-sm">
            Sort
            <span>⌄</span>
          </button>

          <Grid2X2 size={18} strokeWidth={1.5} />
          <Grip size={18} strokeWidth={1.5} />
        </div>

        {/* Empty collection */}
        <div className="flex min-h-[340px] flex-col items-center justify-center px-4 text-center">
          <h1 className="text-2xl md:text-3xl font-semibold text-black">
            No products found.
          </h1>

          <p className="mt-6 text-sm text-gray-700">
            Try using fewer filters, or{" "}
            <Link
              href="/collection/pants"
              className="underline underline-offset-2"
            >
              clear all filters.
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}