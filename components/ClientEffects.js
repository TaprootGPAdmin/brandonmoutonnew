"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ClientEffects() {
  const pathname = usePathname();

  useEffect(() => {
    // Scroll to top on route change (parity with original SPA)
    window.scrollTo(0, 0);

    const observers = [];

    // --- Scroll reveal ---
    const reveals = document.querySelectorAll(".reveal:not(.revealed)");
    if (reveals.length) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
      );
      reveals.forEach((el) => revealObserver.observe(el));
      observers.push(revealObserver);
    }

    // --- Number counter animation ---
    const stats = document.querySelectorAll(".stat__number[data-count]");
    if (stats.length) {
      const statObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
              entry.target.dataset.animated = "true";
              const target = parseInt(entry.target.dataset.count, 10);
              const suffix = entry.target.dataset.suffix || "";
              const duration = 1500;
              const startTime = performance.now();
              entry.target.textContent = "0" + suffix;
              const update = (now) => {
                const progress = Math.min((now - startTime) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                entry.target.textContent = Math.floor(eased * target) + suffix;
                if (progress < 1) requestAnimationFrame(update);
                else entry.target.textContent = target + suffix;
              };
              requestAnimationFrame(update);
              statObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 }
      );
      stats.forEach((el) => statObserver.observe(el));
      observers.push(statObserver);
    }

    return () => observers.forEach((o) => o.disconnect());
  }, [pathname]);

  return null;
}
