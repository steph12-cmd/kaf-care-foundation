"use client";

import { useEffect, useRef, useState } from "react";

// A number that counts up from 0 when it scrolls into view.
// Example: <CountUp value={20} suffix="+" /> counts 0, 1, 2 ... 20 and then shows "20+"
export default function CountUp({
  value,
  suffix = "",
  duration = 2000, // how long the count takes, in milliseconds
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0); // the number being shown right now
  const ref = useRef<HTMLSpanElement>(null); // lets us watch this number on the screen

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Some people turn animations off on their phone. For them, just show the final number.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      return;
    }

    let frame = 0;

    // Counts from 0 up to the final number
    function startCounting() {
      const startTime = performance.now();

      function step(now: number) {
        const progress = Math.min((now - startTime) / duration, 1); // 0 at the start, 1 at the end
        const slowDown = 1 - Math.pow(1 - progress, 3); // makes it slow down near the end
        setCount(Math.round(value * slowDown));
        if (progress < 1) frame = requestAnimationFrame(step); // keep going
      }

      frame = requestAnimationFrame(step);
    }

    // Wait until the number is on the screen, then count (only once)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startCounting();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(element);

    // Clean up if the visitor leaves the page
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}