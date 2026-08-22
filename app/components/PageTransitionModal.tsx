"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const CLE_TRANSITION = "corvio-hairspa-page-transition-warned";

export default function PageTransitionModal() {
  const [destination, setDestination] = useState<string | null>(null);
  const dialogueRef = useRef<HTMLDivElement>(null);
  const fermetureRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const memoriserChoix = useCallback(() => {
    try {
      window.sessionStorage.setItem(CLE_TRANSITION, "1");
    } catch {
      // La navigation reste disponible si sessionStorage est indisponible.
    }
  }, []);

  const resterSurAccueil = useCallback(() => {
    memoriserChoix();
    setDestination(null);
  }, [memoriserChoix]);

  const continuer = useCallback(() => {
    const href = destination;
    memoriserChoix();
    setDestination(null);
    if (href) router.push(href);
  }, [destination, memoriserChoix, router]);

  useEffect(() => {
    const intercepterLienInterne = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      try {
        if (window.sessionStorage.getItem(CLE_TRANSITION) === "1") return;
      } catch {
        // L’avertissement peut s’afficher à chaque navigation dans ce cas rare.
      }

      const cible = event.target as HTMLElement | null;
      const lien = cible?.closest<HTMLAnchorElement>("a[href]");
      if (!lien || lien.target === "_blank" || lien.hasAttribute("download")) return;

      const href = lien.getAttribute("href");
      if (!href || href === "/" || href === pathname || href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http://") || href.startsWith("https://")) return;

      if (href.startsWith("/")) {
        event.preventDefault();
        event.stopPropagation();
        setDestination(href);
      }
    };

    document.addEventListener("click", intercepterLienInterne, true);
    return () => document.removeEventListener("click", intercepterLienInterne, true);
  }, [pathname]);

  useEffect(() => {
    if (!destination) return;

    const elementActif = document.activeElement as HTMLElement | null;
    const overflowInitial = document.body.style.overflow;

    const gererClavier = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        resterSurAccueil();
        return;
      }

      if (event.key !== "Tab" || !dialogueRef.current) return;
      const elements = dialogueRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      );
      const premier = elements[0];
      const dernier = elements[elements.length - 1];
      if (!premier || !dernier) return;

      if (event.shiftKey && document.activeElement === premier) {
        event.preventDefault();
        dernier.focus();
      } else if (!event.shiftKey && document.activeElement === dernier) {
        event.preventDefault();
        premier.focus();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", gererClavier);
    fermetureRef.current?.focus();

    return () => {
      document.body.style.overflow = overflowInitial;
      document.removeEventListener("keydown", gererClavier);
      elementActif?.focus();
    };
  }, [destination, resterSurAccueil]);

  if (!destination) return null;

  return (
    <div
      className="fixed inset-0 z-[180] flex items-center justify-center overflow-y-auto bg-[#09120f]/90 p-3 backdrop-blur-xl sm:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) resterSurAccueil();
      }}
    >
      <div
        ref={dialogueRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="hairspa-transition-title"
        aria-describedby="hairspa-transition-description"
        className="relative my-auto w-full max-w-[33rem] overflow-hidden rounded-[1.65rem] border border-sable/35 bg-[linear-gradient(145deg,#18261f_0%,#0d1712_52%,#09120f_100%)] p-6 text-center text-blanc shadow-[0_30px_90px_rgba(0,0,0,0.78),0_0_50px_rgba(212,191,165,0.12)] sm:rounded-[2.25rem] sm:p-10"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-sable/14 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-52 w-52 rounded-full bg-jade/12 blur-3xl" />

        <button
          ref={fermetureRef}
          type="button"
          onClick={resterSurAccueil}
          aria-label="Fermer et rester sur la page d’accueil"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-sable/25 bg-nuit/40 text-argent transition duration-200 hover:border-sable/65 hover:bg-white/10 hover:text-blanc focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sable sm:right-5 sm:top-5"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="relative">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-sable/35 bg-sable/[0.08] px-4 py-2 font-body text-[9px] font-semibold uppercase tracking-[0.18em] text-sable sm:text-[10px] sm:tracking-[0.22em]">
            <span className="h-1.5 w-1.5 rounded-full bg-sable shadow-[0_0_10px_rgba(212,191,165,0.85)]" />
            Note de démonstration
          </div>

          <h2 id="hairspa-transition-title" className="mx-auto mt-6 max-w-sm font-display text-3xl leading-[1.04] text-blanc sm:text-[2.45rem]">
            Vous quittez la page <span className="text-sable italic">principale.</span>
          </h2>
          <div className="mx-auto mt-5 h-px w-16 bg-gradient-to-r from-transparent via-sable to-transparent" />

          <p id="hairspa-transition-description" className="mx-auto mt-5 max-w-md font-body text-[12px] font-light leading-relaxed text-argent sm:text-sm">
            La page d&apos;accueil a bénéficié de la refonte complète. Les pages secondaires restent des maquettes de démonstration et ne proposent pas encore le même niveau de finition.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={resterSurAccueil}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sable px-5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-foret shadow-[0_10px_28px_rgba(212,191,165,0.18)] transition duration-200 hover:bg-sable-h active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sable"
            >
              Rester sur l&apos;accueil
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              onClick={continuer}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-sable/35 bg-white/[0.035] px-5 font-body text-[11px] font-medium uppercase tracking-[0.14em] text-blanc transition duration-200 hover:border-sable/65 hover:bg-white/[0.08] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sable"
            >
              Voir la page
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
