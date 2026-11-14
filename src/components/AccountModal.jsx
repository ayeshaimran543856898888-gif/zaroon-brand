"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { X, User, Lock, Mail, ShieldCheck, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AccountModal({ isOpen, onClose }) {
  const router = useRouter();
  const overlayRef = useRef(null);
  const modalRef = useRef(null);
  const [tab, setTab] = useState("login"); // 'login' | 'register'
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const endpoint = tab === "register" ? "/api/auth/register" : "/api/auth/login";
    const body = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Unable to continue.");
        return;
      }

      onClose();
      router.refresh();
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  useEffect(() => {
    if (!overlayRef.current || !modalRef.current) return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      gsap.to(overlayRef.current, {
        opacity: 1,
        pointerEvents: "auto",
        duration: 0.3,
        ease: "power2.out",
      });
      gsap.fromTo(
        modalRef.current,
        { scale: 0.94, opacity: 0, y: 15 },
        { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }
      );
    } else {
      document.body.style.overflow = "";
      gsap.to(overlayRef.current, {
        opacity: 0,
        pointerEvents: "none",
        duration: 0.25,
        ease: "power2.in",
      });
      gsap.to(modalRef.current, {
        scale: 0.96,
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
      });
    }
  }, [isOpen]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md opacity-0 pointer-events-none transition-opacity"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-zinc-100"
      >
        {/* Header */}
        <div className="relative bg-zinc-900 p-6 text-white text-center">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-amber-300">
            <User className="w-5 h-5" />
          </div>
          <h3 className="font-serif-luxury text-xl font-bold">
            ZAROON ATELIER
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Access your private client dashboard & appointments
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-zinc-200">
          <button
            type="button"
            onClick={() => {
              setTab("login");
              setError("");
            }}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
              tab === "login"
                ? "border-b-2 border-black text-black"
                : "text-zinc-400 hover:text-zinc-600"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("register");
              setError("");
            }}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
              tab === "register"
                ? "border-b-2 border-black text-black"
                : "text-zinc-400 hover:text-zinc-600"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-1">
            <label htmlFor="account-email" className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
              Email Address
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3 w-4 h-4 text-zinc-400" />
              <input
                id="account-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="client@zaroon.com"
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:border-black transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label htmlFor="account-password" className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                Password
              </label>
              {tab === "login" && (
                <a
                  href="#forgot"
                  className="text-[11px] text-zinc-500 hover:text-black underline"
                >
                  Forgot?
                </a>
              )}
            </div>
            <div className="relative flex items-center">
              <Lock className="absolute left-3 w-4 h-4 text-zinc-400" />
              <input
                id="account-password"
                name="password"
                type="password"
                autoComplete={tab === "login" ? "current-password" : "new-password"}
                minLength={tab === "register" ? 8 : undefined}
                required
                placeholder="••••••••••••"
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:border-black transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-black py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-zinc-800 transition-colors shadow-md mt-2"
          >
            {isSubmitting
              ? "Please wait..."
              : tab === "login"
                ? "Enter Atelier"
                : "Join Zaroon Club"}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {error && (
            <p role="alert" className="text-center text-xs text-red-700">
              {error}
            </p>
          )}

          <div className="flex items-center gap-2 justify-center text-[11px] text-zinc-400 pt-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Encrypted 256-bit client concierge security</span>
          </div>
        </form>
      </div>
    </div>
  );
}
