"use client";

import { useState } from "react";
import { Check } from "@phosphor-icons/react/dist/ssr";

const inputCls =
  "w-full rounded-lg border px-4 py-3 font-body text-[15px] font-light text-texte outline-none transition-colors duration-300 placeholder:text-doux";
const inputStyle = {
  backgroundColor: "rgba(184,212,204,0.05)",
  borderColor: "rgba(184,212,204,0.15)",
};
const labelCls =
  "mb-2 block font-body text-[11px] font-medium uppercase tracking-[0.18em] text-argent";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-bezel bg-[rgba(184,212,204,0.04)] px-8 py-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-jade">
          <Check size={30} weight="bold" className="text-foret" />
        </div>
        <h3 className="mt-6 font-display text-2xl text-blanc">Message envoyé</h3>
        <p className="mt-3 max-w-sm font-body text-[15px] font-light leading-relaxed text-argent">
          Merci de votre message. L&apos;équipe Hair Spa vous répond dans les
          meilleurs délais.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-8 font-body text-[11px] font-medium uppercase tracking-[0.2em] text-jade hover:text-jade-h"
        >
          Nouveau message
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
      <div className="grid gap-5">
        <div>
          <label className={labelCls} htmlFor="c-prenom">Prénom</label>
          <input id="c-prenom" name="prenom" required className={inputCls} style={inputStyle} placeholder="Votre prénom" />
        </div>
        <div>
          <label className={labelCls} htmlFor="c-email">Email</label>
          <input id="c-email" name="email" type="email" required className={inputCls} style={inputStyle} placeholder="vous@email.fr" />
        </div>
        <div>
          <label className={labelCls} htmlFor="c-message">Message</label>
          <textarea
            id="c-message"
            name="message"
            rows={5}
            required
            className={inputCls}
            style={inputStyle}
            placeholder="Votre demande…"
          />
        </div>
      </div>

      <p className="mt-5 font-body text-xs font-light text-doux">
        Cette démo ne transmet aucune donnée réelle.
      </p>

      <button
        type="submit"
        className="mt-5 w-full rounded-full bg-jade px-6 py-4 font-body text-[12px] font-medium uppercase tracking-[0.18em] text-foret transition-colors duration-300 hover:bg-jade-h"
      >
        Envoyer mon message
      </button>
    </form>
  );
}
