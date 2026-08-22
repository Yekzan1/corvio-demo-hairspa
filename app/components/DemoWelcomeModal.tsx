"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const CLE = "corvio-hairspa-welcome-dismissed";
const SITE_CORVIO = "https://corviofr.vercel.app";

export default function DemoWelcomeModal() {
  const [ouverte, setOuverte] = useState(false);
  const dialogueRef = useRef<HTMLDivElement>(null);
  const fermetureRef = useRef<HTMLButtonElement>(null);

  const fermer = useCallback(() => {
    setOuverte(false);
    try {
      window.sessionStorage.setItem(CLE, "1");
    } catch {
      // Le site reste utilisable si sessionStorage est indisponible.
    }
  }, []);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(CLE) === "1") return;
    } catch {
      // La modale reste affichable dans les contextes qui bloquent sessionStorage.
    }

    const minuteur = window.setTimeout(() => setOuverte(true), 220);
    return () => window.clearTimeout(minuteur);
  }, []);

  useEffect(() => {
    if (!ouverte) return;

    const elementActif = document.activeElement as HTMLElement | null;
    const overflowInitial = document.body.style.overflow;

    const gererClavier = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        fermer();
        return;
      }

      if (event.key !== "Tab" || !dialogueRef.current) return;
      const elements = dialogueRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
  }, [fermer, ouverte]);

  if (!ouverte) return null;

  return (
    <div
      className="fixed inset-0 z-[170] flex items-center justify-center overflow-y-auto bg-[#09120f]/88 p-3 backdrop-blur-xl sm:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) fermer();
      }}
    >
      <div
        ref={dialogueRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="hairspa-demo-title"
        aria-describedby="hairspa-demo-description"
        className="relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-[31rem] overflow-y-auto rounded-[1.5rem] border border-jade/35 bg-[linear-gradient(145deg,#15251f_0%,#0e1814_48%,#0b1511_100%)] text-center text-blanc shadow-[0_30px_90px_rgba(0,0,0,0.7),0_0_50px_rgba(184,212,204,0.14)] sm:rounded-[2rem]"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_at_top,rgba(184,212,204,0.2),transparent_68%)]" />
        <div className="pointer-events-none absolute -right-20 top-24 h-48 w-48 rounded-full bg-jade/12 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-44 w-44 rounded-full bg-sable/10 blur-3xl" />

        <button
          ref={fermetureRef}
          type="button"
          onClick={fermer}
          aria-label="Fermer et découvrir la démonstration"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-jade/25 bg-nuit/35 text-argent transition duration-200 hover:border-jade/60 hover:bg-white/10 hover:text-blanc focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade sm:right-5 sm:top-5"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="relative px-5 pb-5 pt-6 sm:px-8 sm:pb-7 sm:pt-8">
          <div className="mx-auto flex max-w-[22rem] flex-col items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-jade/30 bg-jade/10 shadow-[0_0_20px_rgba(184,212,204,0.14)]">
              <span className="font-display text-xl text-jade">H</span>
            </div>
            <p className="mt-3 font-display text-2xl leading-none tracking-[0.08em] text-blanc sm:text-[1.9rem]">Hair Spa</p>
            <p className="mt-1.5 font-body text-[8px] font-medium uppercase tracking-[0.2em] text-sable sm:text-[9px]">Head Spa · Soins capillaires</p>
          </div>

          <div className="mx-auto mt-4 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-jade/35 bg-jade/[0.08] px-3 py-1.5 font-body text-[8px] font-semibold uppercase tracking-[0.15em] text-jade sm:text-[9px] sm:tracking-[0.18em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-jade shadow-[0_0_10px_rgba(184,212,204,0.9)]" />
            Proposition digitale Corvio
          </div>

          <h2 id="hairspa-demo-title" className="mx-auto mt-4 max-w-sm font-display text-[1.6rem] leading-[1.05] text-blanc sm:text-[2rem]">
            Bienvenue chez <span className="text-jade italic">Hair Spa.</span>
          </h2>
          <div className="mx-auto mt-3.5 h-px w-14 bg-gradient-to-r from-transparent via-sable to-transparent" />

          <p id="hairspa-demo-description" className="mx-auto mt-4 max-w-md font-body text-[11px] font-light leading-relaxed text-argent sm:text-[13px]">
            Cette démonstration non contractuelle présente une direction digitale sur-mesure. Les informations affichées proviennent des supports publics de l&apos;établissement.
          </p>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={fermer}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-jade px-5 font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-foret shadow-[0_10px_28px_rgba(184,212,204,0.22)] transition duration-200 hover:bg-jade-h active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
            >
              Découvrir la démo
              <span aria-hidden="true">→</span>
            </button>
            <a
              href={SITE_CORVIO}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-jade/30 bg-white/[0.035] px-5 font-body text-[10px] font-medium uppercase tracking-[0.14em] text-blanc transition duration-200 hover:border-jade/60 hover:bg-white/[0.08] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
            >
              Découvrir Corvio
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <p className="mt-3.5 font-body text-[9px] font-light text-argent/60">Maquette interactive · Aucune donnée transmise</p>
        </div>
      </div>
    </div>
  );
}
