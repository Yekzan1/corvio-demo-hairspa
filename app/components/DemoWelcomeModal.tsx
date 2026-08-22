"use client";

import { useEffect, useState } from "react";
import Modal from "./Modal";

const CLE = "corvio-hairspa-welcome-dismissed";
const SITE_CORVIO = "https://corviofr.vercel.app";

export default function DemoWelcomeModal() {
  const [ouverte, setOuverte] = useState(false);

  useEffect(() => {
    let dejaVue = false;
    try {
      dejaVue = window.sessionStorage.getItem(CLE) === "1";
    } catch {
      dejaVue = true;
    }
    if (dejaVue) return;

    try {
      window.sessionStorage.setItem(CLE, "1");
    } catch {
      // Le site reste utilisable si sessionStorage est indisponible.
    }

    const minuteur = window.setTimeout(() => setOuverte(true), 350);
    return () => window.clearTimeout(minuteur);
  }, []);

  return (
    <Modal
      ouverte={ouverte}
      onFermer={() => setOuverte(false)}
      titre="À propos de cette démonstration"
      labelFermer="Fermer et voir la démonstration"
    >
      <div className="text-center">
        <div className="mx-auto flex h-[128px] w-[196px] items-center justify-center">
          <div
            role="img"
            aria-label="Logo Hair Spa"
            className="h-28 w-28 rounded-full border border-[#c9a361]/70 bg-[#ece5d8] bg-[url('/hairspa/logo-hairspa.webp')] bg-[length:auto_170%] bg-center bg-no-repeat shadow-[0_6px_16px_rgba(88,64,24,0.12)]"
          />
        </div>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#a85b45]/30 bg-[#a85b45]/10 px-3.5 py-1 font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-[#a85b45]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#a85b45]" />
          Démonstration non contractuelle
        </div>

        <h2 className="mt-4 font-display text-[1.75rem] leading-[1.15] text-[#142329] sm:text-[2rem]">
          Bienvenue sur la démonstration
        </h2>

        <p className="mx-auto mt-4 max-w-[30rem] font-body text-sm leading-relaxed text-[#64706a]">
          <strong className="font-semibold text-[#142329]">À partir de l&apos;audit que nous vous avons remis</strong>, l&apos;agence <strong className="font-semibold text-[#a85b45]">Corvio</strong> a conçu cette <strong className="font-semibold text-[#142329]">démonstration non contractuelle</strong> pour présenter une proposition d&apos;expérience digitale sur-mesure pour sublimer le savoir-faire de <strong className="font-semibold text-[#142329]">Hair Spa</strong>. Les informations affichées proviennent des supports publics de l&apos;établissement.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setOuverte(false)}
            className="flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-full bg-[#142329] px-6 font-body text-[13px] font-semibold uppercase tracking-[0.08em] text-[#f6f1e7] shadow-md transition-colors hover:bg-[#a85b45]"
          >
            <span>Rester sur la démo</span>
            <span aria-hidden="true">→</span>
          </button>
          <a
            href={SITE_CORVIO}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-full border border-[#142329]/20 px-6 font-body text-[12.5px] font-semibold uppercase tracking-[0.07em] text-[#142329] transition-colors hover:border-[#a85b45] hover:text-[#a85b45]"
          >
            <span>Site Corvio</span>
            <span className="text-xs" aria-hidden="true">↗</span>
          </a>
        </div>

        <p className="mt-5 font-body text-[11px] text-[#64706a]/60">Maquette interactive · Informations publiques · Aucune donnée transmise</p>
      </div>
    </Modal>
  );
}
