"use client";

import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SlideIndicators from "./SlideIndicators";

export default function Hero({ images = [] }) {
  const containerRef = useRef(null);
  const slidesRef = useRef([]);
  const progressRef = useRef(null);
  const whatsappRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentIndexRef = useRef(0);

  const isTransitioningRef = useRef(false);
  const isHoveredRef = useRef(false);

  const autoplayTlRef = useRef(null);
  const slideTlRef = useRef(null);

  const totalSlides = images.length;
  currentIndexRef.current = currentIndex;

  const goToSlide = useCallback(
    (nextIndex) => {
      if (
        nextIndex === currentIndexRef.current ||
        isTransitioningRef.current ||
        totalSlides <= 1
      ) {
        return;
      }

      isTransitioningRef.current = true;

      const previousIndex = currentIndexRef.current;
      setCurrentIndex(nextIndex);

      const previousSlide = slidesRef.current[previousIndex];
      const nextSlide = slidesRef.current[nextIndex];

      autoplayTlRef.current?.kill();
      slideTlRef.current?.kill();

      if (previousSlide) gsap.killTweensOf(previousSlide);
      if (nextSlide) gsap.killTweensOf(nextSlide);

      slideTlRef.current = gsap.timeline({
        onComplete: () => {
          isTransitioningRef.current = false;
          startAutoplayProgress();
        },
      });

      if (previousSlide) {
        slideTlRef.current.to(
          previousSlide,
          {
            opacity: 0,
            duration: 1.2,
            ease: "power2.inOut",
          },
          0,
        );
      }

      if (nextSlide) {
        slideTlRef.current.fromTo(
          nextSlide,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1.2,
            ease: "power2.inOut",
          },
          0,
        );
      }
    },
    [totalSlides],
  );

  const startAutoplayProgress = useCallback(() => {
    autoplayTlRef.current?.kill();

    if (!progressRef.current || totalSlides <= 1) return;

    gsap.killTweensOf(progressRef.current);
    gsap.set(progressRef.current, { width: "0%" });

    autoplayTlRef.current = gsap.timeline({
      onComplete: () => {
        if (!isHoveredRef.current) {
          const next = (currentIndexRef.current + 1) % totalSlides;
          goToSlide(next);
        }
      },
    });

    autoplayTlRef.current.to(progressRef.current, {
      width: "100%",
      duration: 5,
      ease: "none",
    });

    if (isHoveredRef.current) {
      autoplayTlRef.current.pause();
    }
  }, [totalSlides, goToSlide]);

  useGSAP(
    () => {
      if (totalSlides === 0) return;

      slidesRef.current.forEach((slide, index) => {
        if (slide) {
          gsap.set(slide, {
            opacity: index === 0 ? 1 : 0,
          });
        }
      });

      startAutoplayProgress();

      if (whatsappRef.current) {
        gsap.to(whatsappRef.current, {
          scale: 1.05,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
      }

      return () => {
        autoplayTlRef.current?.kill();
        slideTlRef.current?.kill();
        gsap.killTweensOf(whatsappRef.current);
        gsap.killTweensOf(progressRef.current);
      };
    },
    {
      scope: containerRef,
      dependencies: [totalSlides, startAutoplayProgress],
      revertOnUpdate: true,
    },
  );

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    autoplayTlRef.current?.pause();
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;

    if (!isTransitioningRef.current) {
      autoplayTlRef.current?.play();
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full select-none"
    >
      <div className="relative w-full aspect-[2/1] lg:fixed lg:inset-x-0 lg:top-0 lg:z-0 lg:h-[100svh] lg:aspect-auto overflow-hidden bg-black">
        {totalSlides === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 text-sm text-white">
            Hero images nahi mili. public/hero folder check kariye.
          </div>
        )}
        <Link
          href="/"
          className="absolute inset-0 block h-full w-full"
          aria-label="Explore Zaroon Winter Collection"
        >
          {images.map((src, index) => (
            <div
              key={src || index}
              ref={(el) => {
                slidesRef.current[index] = el;
              }}
              className="absolute inset-0 h-full w-full"
              style={{ opacity: index === 0 ? 1 : 0 }}
            >
              <Image
                src={src}
                alt={`Zaroon Winter Collection ${index + 1}`}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-contain lg:object-cover object-center"
              />
            </div>
          ))}
        </Link>

        <div className="pointer-events-auto relative z-20">
          <SlideIndicators
            total={totalSlides}
            currentIndex={currentIndex}
            progressRef={progressRef}
            onSelectSlide={goToSlide}
          />
        </div>
      </div>

      <a
        ref={whatsappRef}
        href="https://wa.me/?text=Hello%20Zaroon%20Brand"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-colors hover:bg-[#20ba5a] sm:bottom-7 sm:right-7 sm:h-14 sm:w-14"
      >
        <svg
          className="h-6 w-6 fill-current sm:h-7 sm:w-7"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.301-.15-1.782-.879-2.058-.98-.276-.1-.476-.15-.677.15-.2.301-.777.98-.953 1.181-.176.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.895-.799-1.5-1.787-1.676-2.088-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.526.15-.176.2-.301.301-.502.1-.2.05-.376-.025-.526-.075-.15-.677-1.631-.928-2.235-.245-.589-.494-.509-.677-.518-.175-.01-.376-.01-.577-.01-.2 0-.527.075-.803.376-.276.301-1.053 1.029-1.053 2.509 0 1.48 1.079 2.91 1.229 3.111.15.2 2.122 3.24 5.141 4.544.718.31 1.279.495 1.716.634.721.23 1.378.197 1.897.12.579-.087 1.782-.728 2.032-1.431.251-.703.251-1.305.176-1.431-.075-.126-.276-.201-.577-.351zM12.04 2C6.52 2 2.03 6.49 2.03 12.01c0 1.88.52 3.64 1.43 5.16L2 22l4.98-1.43a9.98 9.98 0 0 0 5.06 1.44c5.52 0 10.01-4.49 10.01-10.01C22.05 6.49 17.56 2 12.04 2zm0 18.25c-1.63 0-3.17-.46-4.5-1.28l-.32-.2-3.34.96.98-3.26-.21-.34a8.21 8.21 0 0 1-1.27-4.37c0-4.56 3.71-8.27 8.28-8.27 4.56 0 8.27 3.71 8.27 8.27 0 4.56-3.71 8.27-8.27 8.27z" />
        </svg>
      </a>
    </div>
  );
}
