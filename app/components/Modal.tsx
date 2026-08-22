"use client";

import { useCallback, useEffect, useRef } from "react";
import type { ReactNode } from "react";

const FOCUSABLES =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

type Props = {
  ouverte: boolean;
  onFermer: () => void;
  titre: string;
  children: ReactNode;
  labelFermer?: string;
};

export default function Modal({
  ouverte,
  onFermer,
  titre,
  children,
  labelFermer = "Fermer",
}: Props) {
  const carteRef = useRef<HTMLDivElement>(null);
  const elementPrecedentRef = useRef<HTMLElement | null>(null);
  const fermer = useCallback(() => onFermer(), [onFermer]);

  useEffect(() => {
    if (!ouverte) return;

    elementPrecedentRef.current = document.activeElement as HTMLElement | null;
    const overflowInitial = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.setTimeout(() => carteRef.current?.focus(), 60);

    const gererClavier = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        fermer();
        return;
      }
      if (event.key !== "Tab" || !carteRef.current) return;

      const elements = Array.from(
        carteRef.current.querySelectorAll<HTMLElement>(FOCUSABLES),
      ).filter((element) => element.offsetParent !== null);
      if (elements.length === 0) return;

      const premier = elements[0];
      const dernier = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === premier) {
        event.preventDefault();
        dernier.focus();
      } else if (!event.shiftKey && document.activeElement === dernier) {
        event.preventDefault();
        premier.focus();
      }
    };

    document.addEventListener("keydown", gererClavier);
    return () => {
      document.removeEventListener("keydown", gererClavier);
      document.body.style.overflow = overflowInitial;
      elementPrecedentRef.current?.focus?.();
    };
  }, [fermer, ouverte]);

  if (!ouverte) return null;

  return (
    <div
      className="fixed inset-0 z-[170] flex items-end justify-center overflow-y-auto bg-[#09120f]/68 p-4 backdrop-blur-md sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) fermer();
      }}
    >
      <div
        ref={carteRef}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        aria-label={titre}
        className="relative my-auto w-full max-w-[34rem] overflow-hidden rounded-[26px] bg-[#f6f1e7] text-[#142329] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)] outline-none"
      >
        <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#a85b45] via-[#c9a361] to-[#a85b45]" />
        <button
          type="button"
          onClick={fermer}
          aria-label={labelFermer}
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-[#68716d] transition-colors hover:bg-[#ece5d8] hover:text-[#142329]"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        <div className="px-6 pb-7 pt-9 sm:px-10 sm:pb-9 sm:pt-11">{children}</div>
      </div>
    </div>
  );
}
