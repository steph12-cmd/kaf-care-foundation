"use client";

import { useEffect, useRef, useState } from "react";

type Stat = {
  value: number | string; // e.g. 20, or "20+"
  suffix?: string; // optional text after the number, like "+"
  label: string;
};

const DURATION = 2500; // how long the counting takes, in milliseconds

// The dark green strip with the big numbers.
// All the numbers wait until the strip is on the screen, then count up together.
export default function StatsCounter({ stats }: { stats: Stat[] }) {
  const sectionRef = useRef<HTMLElement>(null); // lets us watch the strip on the screen
  const [progress, setProgress] = useState(0); // 0 = just started, 1 = finished

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Some people turn animations off on their device. For them, just show the final numbers.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let frame = 0;
    let delay: ReturnType<typeof setTimeout>;

    // Moves "progress" from 0 to 1 over a few seconds
    function startCounting() {
      const startTime = performance.now();

      function step(now: number) {
        const time = Math.min((now - startTime) / DURATION, 1); // 0 at the start, 1 at the end
        setProgress(1 - Math.pow(1 - time, 3)); // makes it slow down near the end
        if (time < 1) frame = requestAnimationFrame(step); // keep going
      }

      frame = requestAnimationFrame(step);
    }

    // Wait until most of the strip is on the screen, pause a moment, then count (only once)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          delay = setTimeout(startCounting, 400);
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(section);

    // Clean up if the visitor leaves the page
    return () => {
      observer.disconnect();
      clearTimeout(delay);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-brand-900 py-12 text-white">
      <div className="container-page grid grid-cols-2 gap-8 text-center md:grid-cols-4">
        {stats.map((stat) => {
          // Turn 20 or "20+" into the number 20, and keep any "+" for the end
          const target = parseInt(String(stat.value), 10) || 0;
          const suffix = stat.suffix ?? String(stat.value).replace(/[0-9]/g, "");

          return (
            <div key={stat.label}>
              <p className="text-5xl font-bold text-brand-500">
                {Math.round(target * progress)}
                {suffix}
              </p>
              <p className="mt-2 text-sm text-brand-100">{stat.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}