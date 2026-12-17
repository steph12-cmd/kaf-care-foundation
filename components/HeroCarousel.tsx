"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/data/hero";

// The big sliding banner at the top of the home page.
export default function HeroCarousel() {
  const [current, setCurrent] = useState(0); // which slide is showing
  const [paused, setPaused] = useState(false); // true while the mouse is on the banner
  const total = heroSlides.length;

  function next() {
    setCurrent((current + 1) % total);
  }

  function prev() {
    setCurrent((current - 1 + total) % total);
  }

  // Move to the next slide every 5 seconds (unless paused)
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % total), 5000);
    return () => clearInterval(timer); // clean up when the effect re-runs
  }, [paused, total]);

  return (
    <section
      className="relative h-[600px] overflow-hidden bg-brand-900 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {heroSlides.map((slide, index) => {
        const isActive = index === current;

        return (
          <div
            key={slide.title}
            aria-hidden={!isActive}
            // Only the active slide is visible and clickable
            className={
              "absolute inset-0 transition-opacity duration-700 " +
              (isActive ? "opacity-100" : "pointer-events-none opacity-0")
            }
          >
            {/* Background: the photo, or a green gradient if there is no photo yet */}
            {slide.image ? (
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-brand-900 to-brand-500" />
            )}

            {/* Dark green layer so the white text is easy to read */}
            <div className="absolute inset-0 bg-brand-900/55" />

            {/* Text and buttons */}
            <div className="container-page relative flex h-full flex-col justify-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-100">
                KAF Care Foundation
              </p>
              <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight md:text-6xl">
                {slide.title}
              </h1>
              <p className="mt-5 max-w-xl text-lg text-white/90">{slide.text}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/donate" className="btn-primary">
                  Donate now
                </Link>
                <Link
                  href="/volunteer"
                  className="inline-block rounded-full border-2 border-white px-6 py-3 text-sm font-semibold transition hover:bg-white hover:text-brand-900"
                >
                  Become a volunteer
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      {/* Previous and next arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 hover:bg-white/40"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 hover:bg-white/40"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dots at the bottom */}
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.title}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={
              "h-3 rounded-full transition-all " +
              (index === current ? "w-8 bg-white" : "w-3 bg-white/50")
            }
          />
        ))}
      </div>
    </section>
  );
}