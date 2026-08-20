"use client";

import { useState } from "react";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { SERVICE_OPTIONS } from "../lib/data";

const inputCls =
  "w-full rounded-lg border px-4 py-3 font-body text-[15px] font-light text-texte outline-none transition-colors duration-300 placeholder:text-doux";
const inputStyle = {
  backgroundColor: "rgba(184,212,204,0.05)",
  borderColor: "rgba(184,212,204,0.15)",
};
const labelCls =
  "mb-2 block font-body text-[11px] font-medium uppercase tracking-[0.18em] text-argent";

export default function RdvForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-bezel bg-[rgba(184,212,204,0.04)] px-8 py-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-jade">
          <Check size={30} weight="bold" className="text-foret" />
        </div>
        <h3 className="mt-6 font-display text-2xl text-blanc">Demande envoyée</h3>
        <p className="mt-3 max-w-sm font-body text-[15px] font-light leading-relaxed text-argent">
          Merci. L&apos;équipe Hair Spa vous recontacte très vite pour confirmer
          votre rituel. Pour une réservation immédiate, retrouvez-nous sur
          Planity.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-8 font-body text-[11px] font-medium uppercase tracking-[0.2em] text-jade hover:text-jade-h"
        >
          Nouvelle demande
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-2xl border border-bezel bg-[rgba(184,212,204,0.04)] p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="prenom">Prénom</label>
          <input id="prenom" name="prenom" required className={inputCls} style={inputStyle} placeholder="Votre prénom" />
        </div>
        <div>
          <label className={labelCls} htmlFor="tel">Téléphone</label>
          <input id="tel" name="tel" type="tel" required className={inputCls} style={inputStyle} placeholder="06 00 00 00 00" />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="soin">Soin souhaité</label>
          <select id="soin" name="soin" required defaultValue="" className={inputCls} style={inputStyle}>
            <option value="" disabled>Choisir un soin</option>
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="date">Date</label>
          <input id="date" name="date" type="date" required className={inputCls} style={inputStyle} />
        </div>
        <div>
          <label className={labelCls} htmlFor="heure">Heure</label>
          <input id="heure" name="heure" type="time" required className={inputCls} style={inputStyle} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className={inputCls}
            style={inputStyle}
            placeholder="Longueur de cheveux, service mariage, séance en duo…"
          />
        </div>
      </div>

      <p className="mt-5 font-body text-xs font-light text-doux">
        Cette démo ne transmet aucune donnée réelle. Réservez officiellement sur
        Planity.
      </p>

      <button
        type="submit"
        className="mt-5 w-full rounded-full bg-jade px-6 py-4 font-body text-[12px] font-medium uppercase tracking-[0.18em] text-foret transition-colors duration-300 hover:bg-jade-h"
      >
        Envoyer ma demande
      </button>
    </form>
  );
}
