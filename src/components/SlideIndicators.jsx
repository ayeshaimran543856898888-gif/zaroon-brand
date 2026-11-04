"use client";

import React from "react";

export default function SlideIndicators({
  total,
  currentIndex,
  progressRef,
  onSelectSlide,
}) {
  if (!total || total <= 1) return null;

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === currentIndex;

        return (
          <button
            key={index}
            onClick={() => onSelectSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className="group relative h-8 flex items-center justify-center cursor-pointer p-1 transition-all"
          >
            {/* Background pill track */}
            <div
              className={`h-0.75 rounded-full transition-all duration-300 overflow-hidden ${
                isActive
                  ? "w-16 bg-white/30"
                  : "w-8 bg-white/35 group-hover:bg-white/60 group-hover:w-10"
              }`}
            >
              {/* Active progress bar filler */}
              {isActive ? (
                <div
                  ref={progressRef}
                  className="h-full bg-white rounded-full will-change-[width]"
                  style={{ width: "0%" }}
                />
              ) : null}
            </div>
          </button>
        );
      })}
    </div>
  );
}
