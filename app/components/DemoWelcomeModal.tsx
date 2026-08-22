"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "corvio-hairspa-welcome-dismissed";
const CORVIO_URL = "https://corviofr.vercel.app";

export default function DemoWelcomeModal() {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Le site reste accessible quand sessionStorage est indisponible.
    }
  }, []);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // La modale reste affichable dans un contexte qui bloque sessionStorage.
    }

    if (!dismissed) {
      const id = window.setTimeout(() => setOpen(true), 300);
      return () => window.clearTimeout(id);
    }
  }, []);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("corvio:welcome-modal", { detail: { open } }),
    );
    return () => {
      window.dispatchEvent(
        new CustomEvent("corvio:welcome-modal", { detail: { open: false } }),
      );
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [close, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[170] flex items-center justify-center overflow-y-auto bg-[#0d1d1a]/90 p-4 backdrop-blur-xl"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-[2rem] border border-[#c9a361]/50 bg-[#0d1d1a] p-7 text-center text-[#f6f1e7] shadow-[0_30px_90px_rgba(0,0,0,.65)] sm:p-10"
        role="dialog"
        aria-modal="true"
        aria-labelledby="hairspa-demo-title"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Fermer la modale"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#f6f1e7]/20 text-[#f6f1e7]/70 transition hover:border-[#f6f1e7]/50 hover:text-[#f6f1e7]"
        >
          ×
        </button>

        <p className="mt-2 font-body text-[10px] font-semibold uppercase tracking-[.22em] text-[#f6f1e7]/60">Head Spa · Soins capillaires · Villefranche-sur-Saône</p>
        <p className="mx-auto mt-6 inline-flex rounded-full border border-[#c9a361]/50 px-4 py-1.5 font-body text-[10px] font-semibold uppercase tracking-[.18em] text-[#d8bd7e]">Démonstration non contractuelle</p>

        <h2 id="hairspa-demo-title" className="mt-5 font-display text-2xl font-black uppercase leading-tight sm:text-3xl">Bienvenue sur la démonstration</h2>
        <div className="mx-auto my-4 h-px w-16 bg-[#c9a361]" />

        <p className="mx-auto max-w-md font-body text-sm leading-relaxed text-[#f6f1e7]/75">
          Cette démonstration a été préparée par <strong className="text-[#d8bd7e]">Corvio</strong> à partir de l&apos;audit partagé. Elle illustre ce que pourrait être l&apos;expérience en ligne de <strong className="text-[#f6f1e7]">Hair Spa</strong>. Les informations affichées proviennent de sources publiques identifiées et les photos sont les visuels réels du salon publiés sur sa fiche Planity.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={close}
            className="flex-1 rounded-full bg-[#a85b45] px-5 py-3.5 font-body text-sm font-semibold text-[#f6f1e7] transition hover:bg-[#c0785d]"
          >
            Voir la démonstration →
          </button>
          <a
            href={CORVIO_URL}
            target="_blank"
            rel="noreferrer"
            className="flex-1 rounded-full border border-[#f6f1e7]/25 px-5 py-3.5 font-body text-sm font-semibold transition hover:border-[#f6f1e7]/60"
          >
            Site Corvio ↗
          </a>
        </div>

        <p className="mt-5 font-body text-[10px] text-[#f6f1e7]/45">Maquette de démonstration · Aucune donnée transmise.</p>
      </div>
    </div>
  );
}
