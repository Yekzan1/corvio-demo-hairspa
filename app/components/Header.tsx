"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react/dist/ssr";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/soins", label: "Soins & Tarifs" },
  { href: "/rendez-vous", label: "Rendez-vous" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(true);

  useEffect(() => {
    const onWelcome = (event: Event) => {
      const detail = (event as CustomEvent<{ open?: boolean }>).detail;
      const modalOpen = detail?.open === true;
      setWelcomeOpen(modalOpen);
      if (modalOpen) setOpen(false);
    };
    const onBanner = (event: Event) => {
      const detail = (event as CustomEvent<{ open?: boolean }>).detail;
      setBannerOpen(Boolean(detail?.open));
    };

    window.addEventListener("corvio:welcome-modal", onWelcome);
    window.addEventListener("corvio:demo-banner", onBanner);
    return () => {
      window.removeEventListener("corvio:welcome-modal", onWelcome);
      window.removeEventListener("corvio:demo-banner", onBanner);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (welcomeOpen) return null;

  return (
    <header className="fixed inset-x-0 z-50 px-4" style={{ top: bannerOpen ? "36px" : "0" }}>
      <div className="mx-auto mt-3 max-w-5xl">
        <nav
          className={`flex items-center justify-between rounded-full border px-5 py-2.5 transition-all duration-500 ${
            scrolled
              ? "border-[rgba(184,212,204,0.28)] bg-[rgba(20,32,28,0.92)] shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              : "border-[rgba(184,212,204,0.14)] bg-[rgba(20,32,28,0.55)] backdrop-blur-md"
          }`}
        >
          <Link href="/" className="flex items-baseline gap-2 leading-none">
            <span className="font-display text-lg tracking-[0.12em] text-blanc">
              Hair Spa
            </span>
          </Link>

          <ul className="hidden items-center gap-7 md:flex">
            {LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`font-body text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                      active ? "text-jade" : "text-argent hover:text-blanc"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:block">
            <Link
              href="/rendez-vous"
              className="rounded-full bg-jade px-5 py-2 font-body text-[11px] font-medium uppercase tracking-[0.18em] text-foret transition-colors duration-300 hover:bg-jade-h"
            >
              Réserver
            </Link>
          </div>

          <button
            type="button"
            aria-label="Ouvrir le menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(184,212,204,0.28)] text-blanc md:hidden"
          >
            {open ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
          </button>
        </nav>
      </div>

      {open && (
        <div className="fixed inset-0 top-0 z-40 bg-foret/97 px-6 pt-32 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1">
            {LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`block border-b border-[rgba(184,212,204,0.12)] py-4 font-display text-2xl tracking-wide ${
                      active ? "text-jade" : "text-blanc"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/rendez-vous"
            onClick={() => setOpen(false)}
            className="mt-8 block rounded-full bg-jade px-6 py-4 text-center font-body text-sm font-medium uppercase tracking-[0.18em] text-foret"
          >
            Réserver ma séance
          </Link>
          <p className="mt-6 text-center font-body text-sm text-argent">
            06 22 46 54 27 · 39 Rue d&apos;Anse, Villefranche
          </p>
        </div>
      )}
    </header>
  );
}
