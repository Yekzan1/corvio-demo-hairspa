"use client";

import { useEffect, useState } from "react";

const CLE = "corvio-hairspa-welcome-dismissed";
const SITE_CORVIO = "https://corviofr.vercel.app";

export default function DemoWelcomeModal() {
  const [ouverte, setOuverte] = useState(false);

  useEffect(() => {
    let dejaVue = false;
    try {
      dejaVue = window.sessionStorage.getItem(CLE) === "1";
    } catch {
      dejaVue = false;
    }

    if (dejaVue) return;
    const minuteur = window.setTimeout(() => setOuverte(true), 350);
    return () => window.clearTimeout(minuteur);
  }, []);

  useEffect(() => {
    if (!ouverte) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const fermerAvecEchap = (event: KeyboardEvent) => {
      if (event.key === "Escape") fermer();
    };
    document.addEventListener("keydown", fermerAvecEchap);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", fermerAvecEchap);
    };
  }, [ouverte]);

  const fermer = () => {
    setOuverte(false);
    try {
      window.sessionStorage.setItem(CLE, "1");
    } catch {
      // Certains modes privés bloquent sessionStorage.
    }
  };

  if (!ouverte) return null;

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-[#14201c]/90 p-4 backdrop-blur-xl sm:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) fermer();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hairspa-demo-title"
        className="hairspa-modal-card relative w-full max-w-lg overflow-hidden rounded-[2.4rem] border border-jade/40 bg-gradient-to-b from-nuit via-nuit to-foret p-7 text-center text-blanc shadow-[0_30px_90px_rgba(0,0,0,0.92),0_0_42px_rgba(184,212,204,0.18)] sm:p-10"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-jade/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-sable/10 blur-3xl" />

        <button
          type="button"
          onClick={fermer}
          aria-label="Fermer et voir la démonstration"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-jade/25 bg-white/[0.04] text-blanc/70 transition-all hover:border-jade/60 hover:bg-white/10 hover:text-blanc"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="relative mx-auto mb-5 max-w-[19rem]">
          <p className="font-display text-[2.35rem] leading-none text-jade drop-shadow-[0_2px_12px_rgba(184,212,204,0.35)]">
            Hair Spa
          </p>
          <p className="mt-2 font-body text-[9px] font-semibold uppercase tracking-[0.22em] text-sable">
            Head Spa · Soins capillaires
          </p>
        </div>

        <div className="relative mb-4 inline-flex items-center gap-2 rounded-full border border-jade/40 bg-jade/[0.09] px-4 py-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.24em] text-jade shadow-[0_2px_10px_rgba(184,212,204,0.14)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-jade" />
          Démonstration non contractuelle
        </div>

        <h2 id="hairspa-demo-title" className="relative font-display text-2xl font-medium leading-tight text-blanc sm:text-3xl">
          Bienvenue sur la démonstration
        </h2>
        <div className="relative mx-auto my-4 h-px w-20 bg-gradient-to-r from-transparent via-jade to-transparent" />

        <p className="relative mx-auto mt-3.5 max-w-md font-body text-xs leading-relaxed text-argent sm:text-sm">
          À partir de l&apos;audit que nous vous avons remis, l&apos;agence <strong className="font-semibold text-jade">Corvio</strong> a conçu cette <strong className="font-semibold text-blanc">démonstration non contractuelle</strong> pour présenter une proposition d&apos;expérience digitale sur-mesure pour sublimer le savoir-faire de <strong className="font-semibold text-blanc">Hair Spa</strong>. Les informations présentées sont issues des supports publics de l&apos;établissement.
        </p>

        <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={fermer}
            className="w-full rounded-full bg-jade px-5 py-3.5 font-body text-xs font-bold text-foret shadow-[0_8px_25px_rgba(184,212,204,0.28)] transition-all duration-300 hover:bg-jade-h active:scale-95 sm:flex-1 sm:text-sm"
          >
            Rester sur la démo <span className="ml-2">→</span>
          </button>
          <a
            href={SITE_CORVIO}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-jade/35 bg-white/[0.04] px-5 py-3.5 font-body text-xs font-semibold text-blanc backdrop-blur-md transition-all duration-300 hover:border-jade/60 hover:bg-white/10 active:scale-95 sm:flex-1 sm:text-sm"
          >
            Site Corvio
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <p className="relative mt-5 font-body text-[10.5px] text-argent/55">
          Maquette interactive · Aucune donnée transmise.
        </p>
      </div>
    </div>
  );
}
