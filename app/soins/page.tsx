import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { SERVICES } from "../lib/data";

export const metadata: Metadata = {
  title: "Soins & Tarifs — Hair Spa Villefranche-sur-Saône",
  description:
    "Head spa coréen 14 étapes, head spa duo, lissage indien, cryothérapie, botox capillaire, balayage, extensions. Tous les soins et tarifs du Hair Spa.",
};

export default function SoinsPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-foret px-6 pb-16 pt-44 md:pt-52">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-body text-[11px] font-medium uppercase tracking-[0.25em] text-jade">
            Soins & tarifs
          </span>
          <h1 className="mt-6 font-display text-4xl text-blanc md:text-6xl">
            Des soins d&apos;exception.
          </h1>
          <p className="mx-auto mt-6 max-w-xl font-body text-base font-light leading-relaxed text-argent">
            Du head spa coréen aux soins techniques les plus pointus. Chaque
            prestation est pensée comme un rituel, dans un espace 100% féminin.
          </p>
          <span className="mt-7 inline-block rounded-full border border-jade/30 px-4 py-1.5 font-body text-[11px] font-medium uppercase tracking-[0.18em] text-jade">
            Espace 100% féminin et enfants
          </span>
        </div>
      </section>

      {/* CATÉGORIES */}
      <section className="bg-foret px-6 pb-28 pt-8 md:pb-36">
        <div className="mx-auto max-w-4xl space-y-16">
          {SERVICES.map((cat) => (
            <div key={cat.key} className="reveal">
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-8 bg-jade" />
                <h2 className="font-body text-[12px] font-medium uppercase tracking-[0.25em] text-jade">
                  {cat.label}
                </h2>
              </div>

              <div className="overflow-hidden rounded-2xl border border-bezel">
                {cat.items.map((it, i) => (
                  <div
                    key={it.name}
                    className={`flex items-start justify-between gap-6 bg-[rgba(184,212,204,0.04)] px-5 py-5 transition-colors duration-300 hover:bg-[rgba(184,212,204,0.08)] sm:px-7 ${
                      i !== cat.items.length - 1
                        ? "border-b border-[rgba(184,212,204,0.08)]"
                        : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-body text-base font-medium text-blanc">
                          {it.name}
                        </h3>
                        {it.badge === "SIGNATURE" && (
                          <span className="rounded-full bg-sable px-2.5 py-0.5 font-body text-[9px] font-medium uppercase tracking-[0.15em] text-foret">
                            Signature
                          </span>
                        )}
                        {it.badge === "EXCLUSIF" && (
                          <span className="rounded-full bg-jade px-2.5 py-0.5 font-body text-[9px] font-medium uppercase tracking-[0.15em] text-foret">
                            Exclusif
                          </span>
                        )}
                      </div>
                      {it.desc && (
                        <p className="mt-1.5 font-body text-[14px] font-light leading-relaxed text-argent">
                          {it.desc}
                        </p>
                      )}
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-display text-xl text-sable">
                        {it.price}
                      </p>
                      <p className="mt-1 font-body text-[12px] font-light uppercase tracking-[0.12em] text-doux">
                        {it.duration}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <p className="reveal mx-auto max-w-xl text-center font-body text-[13px] font-light leading-relaxed text-doux">
            Tarifs indicatifs selon la longueur des cheveux et la technicité du
            soin, confirmés en salon. Prestation mariage sur devis, déplacement
            possible.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-nuit px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl text-blanc md:text-5xl">
            Prête pour votre rituel ?
          </h2>
          <Link
            href="/rendez-vous"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-jade px-8 py-4 font-body text-[12px] font-medium uppercase tracking-[0.18em] text-foret transition-colors duration-300 hover:bg-jade-h"
          >
            Réserver ma séance
            <ArrowUpRight size={16} weight="bold" />
          </Link>
        </div>
      </section>
    </>
  );
}
