"use client";

import { useEffect, useRef } from "react";

const fmt = (n: number) => n.toLocaleString("en-US");

/** Counts up to `value` when scrolled into view. SSR and reduced-motion show the final value. */
export default function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !window.IntersectionObserver) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let started = false;
    node.textContent = `0${suffix}`;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      observer.disconnect();
      const start = performance.now();
      const duration = value > 1000 ? 1400 : 1100;
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        node.textContent = `${fmt(Math.round(value * eased))}${suffix}`;
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = `${fmt(value)}${suffix}`;
    };
  }, [value, suffix]);

  return <span ref={ref}>{`${fmt(value)}${suffix}`}</span>;
}
