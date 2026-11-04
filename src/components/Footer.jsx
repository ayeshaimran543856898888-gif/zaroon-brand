"use client";

import Link from "next/link";

const infoLinks = [
  { label: "About Us", href: "/about" },
  { label: "Frequently Asked Questions", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const supportLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Return & Refund Policy", href: "/return-policy" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 w-full bg-[#2b2320] text-white">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-6 pt-14 pb-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:px-10">
        <div>
          <h4 className="text-sm font-semibold">Welcome to Zaroon Store</h4>
          <div className="mt-6 space-y-4 text-xs leading-relaxed text-zinc-200 sm:text-sm">
            <p>
              <span className="font-semibold">Contact us at:</span> +923262400505
            </p>
            <p>
              <span className="font-semibold">Email Address:</span>
              <br />
              zaroonstorepk@gmail.com
            </p>
            <p>
              <span className="font-semibold">Address:</span> Bahria Town Lahore
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Information</h4>
          <ul className="mt-6 space-y-3 text-xs text-zinc-200 sm:text-sm">
            {infoLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Support</h4>
          <ul className="mt-6 space-y-3 text-xs text-zinc-200 sm:text-sm">
            {supportLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Join our email list</h4>
          <p className="mt-6 text-xs leading-relaxed text-zinc-200 sm:text-sm">
            Get exclusive deals and early access to new products.
          </p>
          <form className="mt-4 flex" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Email address"
              className="min-w-0 flex-1 bg-zinc-100/90 px-4 py-3 text-xs text-zinc-900 placeholder:text-zinc-500 focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="shrink-0 bg-zinc-200 px-5 text-xs font-medium text-zinc-900 transition hover:bg-white sm:text-sm"
            >
              Sign up
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-5 px-6 pb-8 text-center sm:flex-row sm:text-left lg:px-10">
        <div className="flex items-center gap-5">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="transition hover:text-zinc-400"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" />
            </svg>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="transition hover:text-zinc-400"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
            </svg>
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
            className="transition hover:text-zinc-400"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.6a5.7 5.7 0 1 0 4.9 5.6V8.9a7.4 7.4 0 0 0 4.3 1.4V7.2a4.3 4.3 0 0 1-3.2-1.4z" />
            </svg>
          </a>
        </div>

        <p className="text-xs text-zinc-300 sm:text-sm">
          Copyright © 2026 Zaroon all rights reserved. Developed by{" "}
          <span className="font-medium text-white">Your Name</span>
        </p>
      </div>
    </footer>
  );
}