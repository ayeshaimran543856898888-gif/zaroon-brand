"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useRouter } from "next/navigation";

function SignupForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const password = formData.get("password");
    if (password !== formData.get("confirmPassword")) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.get("firstName"),
          lastName: formData.get("lastName"),
          email: formData.get("email"),
          password,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Unable to create your account.");
        return;
      }

      router.replace("/");
      router.refresh();
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto space-y-5"
    >
      {/* Heading */}
      <div className="text-center mb-8">
        <h1 className="font-brand-luxury text-3xl tracking-widest text-[#2b2320] uppercase mb-2">
          Create Account
        </h1>
        <p className="text-zinc-500 text-sm tracking-wide">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-amber-800 hover:text-amber-600 underline underline-offset-2 transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>

      {/* First Name + Last Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label
            htmlFor="firstName"
            className="block text-xs font-semibold tracking-widest uppercase text-[#2b2320]"
          >
            First Name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            autoComplete="given-name"
            required
            placeholder="Aria"
            className="w-full border border-zinc-200 bg-zinc-50 rounded-none px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-[#2b2320] focus:ring-1 focus:ring-[#2b2320] transition"
          />
        </div>
        <div className="space-y-1">
          <label
            htmlFor="lastName"
            className="block text-xs font-semibold tracking-widest uppercase text-[#2b2320]"
          >
            Last Name
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            autoComplete="family-name"
            required
            placeholder="Laurent"
            className="w-full border border-zinc-200 bg-zinc-50 rounded-none px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-[#2b2320] focus:ring-1 focus:ring-[#2b2320] transition"
          />
        </div>
      </div>

      {/* Email */}
      <div className="space-y-1">
        <label
          htmlFor="email"
          className="block text-xs font-semibold tracking-widest uppercase text-[#2b2320]"
        >
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          className="w-full border border-zinc-200 bg-zinc-50 rounded-none px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-[#2b2320] focus:ring-1 focus:ring-[#2b2320] transition"
        />
      </div>

      {/* Password */}
      <div className="space-y-1">
        <label
          htmlFor="password"
          className="block text-xs font-semibold tracking-widest uppercase text-[#2b2320]"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          placeholder="••••••••"
          className="w-full border border-zinc-200 bg-zinc-50 rounded-none px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-[#2b2320] focus:ring-1 focus:ring-[#2b2320] transition"
        />
      </div>

      {/* Confirm Password */}
      <div className="space-y-1">
        <label
          htmlFor="confirmPassword"
          className="block text-xs font-semibold tracking-widest uppercase text-[#2b2320]"
        >
          Confirm Password
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          placeholder="••••••••"
          className="w-full border border-zinc-200 bg-zinc-50 rounded-none px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-[#2b2320] focus:ring-1 focus:ring-[#2b2320] transition"
        />
      </div>

      {/* Terms checkbox */}
      <div className="flex items-start gap-3 pt-1">
        <input
          id="terms"
          type="checkbox"
          required
          className="mt-0.5 w-4 h-4 accent-amber-800 cursor-pointer flex-shrink-0"
        />
        <label htmlFor="terms" className="text-xs text-zinc-500 leading-relaxed cursor-pointer">
          I agree to the{" "}
          <Link
            href="/terms"
            className="text-amber-800 hover:text-amber-600 underline underline-offset-2 transition-colors"
          >
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link
            href="/privacy"
            className="text-amber-800 hover:text-amber-600 underline underline-offset-2 transition-colors"
          >
            Privacy Policy
          </Link>
        </label>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#2b2320] text-white uppercase tracking-wider text-sm py-4 hover:bg-amber-800 transition-colors duration-300 font-semibold"
      >
        {isSubmitting ? "Creating Account..." : "Create Account"}
      </button>

      {error && (
        <p role="alert" className="text-center text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Divider */}
      <div className="relative flex items-center gap-4 py-2">
        <div className="flex-1 h-px bg-zinc-200" />
        <span className="text-xs text-zinc-400 tracking-widest uppercase">
          Or continue with
        </span>
        <div className="flex-1 h-px bg-zinc-200" />
      </div>

      {/* Google button */}
      <button
        type="button"
        className="w-full flex items-center justify-center gap-3 border border-zinc-200 bg-white hover:bg-zinc-50 py-3 text-sm text-zinc-700 tracking-wide transition-colors duration-200"
      >
        {/* Google SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          className="w-5 h-5 flex-shrink-0"
          aria-hidden="true"
        >
          <path
            fill="#FFC107"
            d="M43.6 20.5H42V20H24v8h11.3C33.7 32.8 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.8 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 20-8.9 20-20 0-1.2-.1-2.4-.4-3.5z"
          />
          <path
            fill="#FF3D00"
            d="M6.3 14.7l6.6 4.8C14.6 16.1 19 13 24 13c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.8 29.3 4 24 4c-7.7 0-14.4 4.4-17.7 10.7z"
          />
          <path
            fill="#4CAF50"
            d="M24 44c5.2 0 9.9-1.9 13.5-5.1l-6.2-5.3C29.4 35.2 26.8 36 24 36c-5.2 0-9.7-3.3-11.4-8H6.2C9.5 37.6 16.2 44 24 44z"
          />
          <path
            fill="#1976D2"
            d="M43.6 20.5H42V20H24v8h11.3c-.9 2.5-2.5 4.6-4.6 6.1l6.2 5.3C42.1 36.7 44 30.8 44 24c0-1.2-.1-2.4-.4-3.5z"
          />
        </svg>
        Continue with Google
      </button>

      {/* Security note */}
      <p className="text-center text-xs text-zinc-400 tracking-wide flex items-center justify-center gap-1.5 pt-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-3.5 h-3.5 text-zinc-400"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3A5.25 5.25 0 0012 1.5zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z"
            clipRule="evenodd"
          />
        </svg>
        256-bit encrypted connection
      </p>
    </form>
  );
}

// ── Page (Server Component) ─────────────────────────────────────────────────
export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar isScrolledFromParent={true} />

      <main className="flex-1 flex flex-col lg:flex-row">
        {/* ── Left panel (brand) ── */}
        <div className="hidden lg:flex lg:w-1/2 bg-[#2b2320] flex-col items-center justify-center px-12 py-20 relative overflow-hidden">
          {/* Decorative background texture rings */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] border border-white/5 rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] border border-white/5 rounded-full" />
          </div>

          <div className="relative z-10 text-center space-y-8 max-w-sm">
            {/* Diamond Z icon */}
            <div className="flex items-center justify-center">
              <div className="w-16 h-16 rotate-45 border-2 border-amber-600 flex items-center justify-center">
                <span className="-rotate-45 font-brand-luxury text-amber-600 text-2xl font-bold">
                  Z
                </span>
              </div>
            </div>

            {/* Brand name */}
            <div>
              <h2 className="font-brand-luxury text-5xl tracking-[0.3em] text-white uppercase">
                Zaroon
              </h2>
              <p className="mt-3 text-amber-600 text-xs tracking-[0.4em] uppercase font-semibold">
                Join the private atelier
              </p>
            </div>

            {/* Decorative divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-white/15" />
              <div className="w-1.5 h-1.5 rotate-45 bg-amber-600" />
              <div className="flex-1 h-px bg-white/15" />
            </div>

            {/* Quote */}
            <blockquote className="text-white/60 text-sm leading-relaxed italic font-serif-luxury">
              &ldquo;Style is a way to say who you are without having to
              speak.&rdquo;
            </blockquote>
            <p className="text-white/35 text-xs tracking-widest uppercase">
              — Rachel Zoe
            </p>
          </div>
        </div>

        {/* ── Right panel (form) ── */}
        <div className="flex-1 lg:w-1/2 flex items-center justify-center px-6 py-16 sm:px-10 lg:px-16 bg-white">
          <SignupForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}
