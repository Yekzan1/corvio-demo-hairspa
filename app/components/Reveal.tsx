"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Active les éléments .reveal / .reveal-fade via IntersectionObserver.
 * Dépend de `pathname` → se ré-exécute à CHAQUE changement de route (navigation
 * SPA App Router). Sans ça, après un clic de nav le layout ne se remonte pas,
 * l'observer ne tourne jamais et le contenu des autres pages reste à opacity:0
 * (page blanche). rAF + fallback 1.2s garantissent qu'on ne laisse jamais le
 * contenu invisible.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reveal = (el: Element) => el.classList.add("is-visible");

    const collect = () =>
      Array.from(
        document.querySelectorAll<HTMLElement>(
          ".reveal:not(.is-visible), .reveal-fade:not(.is-visible)"
        )
      );

    let io: IntersectionObserver | null = null;

    const run = () => {
      const nodes = collect();
      if (nodes.length === 0) return;

      if (
        typeof IntersectionObserver === "undefined" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        nodes.forEach(reveal);
        return;
      }

      io = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              reveal(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );

      nodes.forEach((n) => io!.observe(n));
    };

    const raf = requestAnimationFrame(run);
    const fallback = window.setTimeout(() => collect().forEach(reveal), 1200);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fallback);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
