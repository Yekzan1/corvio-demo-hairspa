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
      // La modale reste affichable si sessionStorage est indisponible.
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
      className="fixed inset-0 z-[170] flex items-center justify-center overflow-y-auto bg-[#09120f]/68 p-4 backdrop-blur-md sm:p-6"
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
        className="relative my-auto w-full max-w-[34rem] overflow-hidden rounded-[1.75rem] border border-[#ddd5c5] border-t-4 border-t-sable bg-[#f6f1e7] text-[#142329] shadow-[0_26px_70px_rgba(0,0,0,0.34)]"
      >
        <button
          ref={fermetureRef}
          type="button"
          onClick={fermer}
          aria-label="Fermer et découvrir la démonstration"
          className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full text-[#53605c] transition duration-200 hover:bg-[#e9e2d5] hover:text-[#142329] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142329]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="px-6 pb-8 pt-8 text-center sm:px-10 sm:pb-9 sm:pt-10">
          <div className="mx-auto flex h-[5.4rem] w-40 flex-col items-center justify-center rounded-full border border-dashed border-[#6b776e]/45 bg-[#ece5d8]/50 sm:h-24 sm:w-44">
            <span className="font-display text-4xl leading-none text-foret">H</span>
            <span className="mt-1 font-display text-xl tracking-[0.1em] text-foret">Hair Spa</span>
          </div>

          <div className="mt-5 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-[#c99a84]/55 bg-[#efe4d8] px-4 py-1.5 font-body text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9b553f] sm:text-[10px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#a85b45]" />
            Démonstration non contractuelle
          </div>

          <h2 id="hairspa-demo-title" className="mt-5 font-display text-[1.95rem] leading-[1.08] text-[#142329] sm:text-[2.25rem]">
            Bienvenue sur la démonstration
          </h2>

          <p id="hairspa-demo-description" className="mx-auto mt-4 max-w-[28rem] font-body text-[12px] leading-[1.75] text-[#58615d] sm:text-[13px]">
            À partir de l&apos;audit remis, l&apos;agence <strong className="font-semibold text-[#142329]">Corvio</strong> a conçu cette <strong className="font-semibold text-[#142329]">démonstration non contractuelle</strong> pour présenter une proposition d&apos;expérience digitale sur-mesure pour Hair Spa. Les informations affichées proviennent des supports publics de l&apos;établissement.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={fermer}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#142329] px-5 font-body text-[10px] font-semibold uppercase tracking-[0.15em] text-[#f6f1e7] shadow-[0_8px_16px_rgba(20,35,41,0.18)] transition duration-200 hover:bg-[#21383b] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142329]"
            >
              Rester sur la démo
              <span aria-hidden="true">→</span>
            </button>
            <a
              href={SITE_CORVIO}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#d5cdbf] bg-transparent px-5 font-body text-[10px] font-semibold uppercase tracking-[0.15em] text-[#142329] transition duration-200 hover:bg-[#eee7da] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142329]"
            >
              Site Corvio
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <p className="mt-5 font-body text-[9px] leading-relaxed text-[#9a9a91]">Maquette interactive · Informations publiques · Aucune donnée transmise</p>
        </div>
      </div>
    </div>
  );
}
