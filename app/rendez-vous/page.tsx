import type { Metadata } from "next";
import { MapPin, Phone, Clock, EnvelopeSimple, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import RdvForm from "../components/RdvForm";

export const metadata: Metadata = {
  title: "Rendez-vous — Hair Spa Villefranche-sur-Saône",
  description:
    "Réservez votre head spa coréen ou votre soin au Hair Spa de Villefranche-sur-Saône. Sur rendez-vous uniquement, via Planity ou par téléphone.",
};

const PLANITY =
  "https://www.planity.com/hair-spa-head-spa-duo-lissage-et-soins-capillaires-69400-villefranche-sur-saone";

export default function RendezVousPage() {
  return (
    <section className="bg-foret px-6 pb-28 pt-44 md:pt-52">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
        {/* GAUCHE */}
        <div>
          <span className="font-body text-[11px] font-medium uppercase tracking-[0.25em] text-jade">
            Rendez-vous
          </span>
          <h1 className="mt-6 font-display text-4xl text-blanc md:text-6xl">
            Réservez votre rituel.
          </h1>

          <div className="mt-8 rounded-2xl border border-jade/40 bg-[rgba(184,212,204,0.06)] p-7">
            <p className="font-body text-[15px] font-light leading-relaxed text-texte">
              Réservation sur rendez-vous uniquement — directement sur Planity ou
              par téléphone.
            </p>
            <a
              href={PLANITY}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-jade px-7 py-3.5 font-body text-[12px] font-medium uppercase tracking-[0.18em] text-foret transition-colors duration-300 hover:bg-jade-h"
            >
              Ouvrir Planity
              <ArrowUpRight size={16} weight="bold" />
            </a>
          </div>

          <ul className="mt-9 space-y-5 font-body text-[15px] font-light text-argent">
            <li className="flex items-start gap-3">
              <MapPin size={19} className="mt-0.5 shrink-0 text-jade" />
              39 Rue d&apos;Anse, 69400 Villefranche-sur-Saône
            </li>
            <li className="flex items-start gap-3">
              <Clock size={19} className="mt-0.5 shrink-0 text-jade" />
              <span>
                Lundi–Vendredi 10h–19h · Samedi 9h–18h · Dimanche fermé
                <br />
                Sur rendez-vous uniquement
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={19} className="shrink-0 text-jade" />
              <a href="tel:0622465427" className="hover:text-blanc">
                06 22 46 54 27
              </a>
            </li>
            <li className="flex items-center gap-3">
              <EnvelopeSimple size={19} className="shrink-0 text-jade" />
              <a href="mailto:hairspalyon@gmail.com" className="hover:text-blanc">
                hairspalyon@gmail.com
              </a>
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-2.5">
            <span className="rounded-full border border-jade/30 px-4 py-1.5 font-body text-[11px] font-medium uppercase tracking-[0.15em] text-jade">
              Espace 100% féminin et enfants
            </span>
            <span className="rounded-full border border-sable/30 px-4 py-1.5 font-body text-[11px] font-medium uppercase tracking-[0.15em] text-sable">
              Service mariage sur devis
            </span>
          </div>
        </div>

        {/* DROITE — formulaire */}
        <div className="lg:pt-12">
          <RdvForm />
        </div>
      </div>
    </section>
  );
}
