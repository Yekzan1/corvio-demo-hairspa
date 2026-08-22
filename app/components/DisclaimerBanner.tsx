"use client";

import { useEffect, useState } from "react";

const CORVIO = "https://corviofr.vercel.app";
const WELCOME_EVENT = "corvio:welcome-modal";
const BANNER_EVENT = "corvio:demo-banner";

export default function DisclaimerBanner() {
  const [visible, setVisible] = useState(true);
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  useEffect(() => {
    const onWelcome = (event: Event) => {
      const detail = (event as CustomEvent<{ open?: boolean }>).detail;
      setWelcomeOpen(Boolean(detail?.open));
    };
    window.addEventListener(WELCOME_EVENT, onWelcome);
    return () => window.removeEventListener(WELCOME_EVENT, onWelcome);
  }, []);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent(BANNER_EVENT, { detail: { open: visible && !welcomeOpen } }),
    );
  }, [visible, welcomeOpen]);

  if (!visible || welcomeOpen) return null;

  return (
    <div
      role="note"
      aria-label="Mention de démonstration"
      className="fixed inset-x-0 top-0 z-[60] flex h-9 items-center justify-center border-b border-black/10 bg-[#F28C28] px-12 text-[#24150B]"
    >
      <p className="text-center font-body text-[10px] font-bold uppercase tracking-[0.14em] sm:text-[11px] sm:tracking-[0.18em]">
        <span className="hidden sm:inline">Démonstration conçue par Corvio — </span>
        <a
          href={CORVIO}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-1 underline-offset-2 transition-opacity hover:opacity-70"
        >
          Découvrir l&apos;agence
        </a>
      </p>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Fermer le bandeau de démonstration"
        className="absolute right-2 flex h-8 w-8 items-center justify-center rounded-full text-[#24150B]/75 transition-colors hover:bg-black/10 hover:text-[#24150B] sm:right-3"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
