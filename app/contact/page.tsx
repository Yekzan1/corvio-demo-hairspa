import type { Metadata } from "next";
import { MapPin, Phone, Clock, EnvelopeSimple, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Hair Spa Villefranche-sur-Saône",
  description:
    "Contactez le Hair Spa de Villefranche-sur-Saône. 39 Rue d'Anse, 06 22 46 54 27, hairspalyon@gmail.com. Espace 100% féminin sur rendez-vous.",
};

const PLANITY =
  "https://www.planity.com/hair-spa-head-spa-duo-lissage-et-soins-capillaires-69400-villefranche-sur-saone";
const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Hair+Spa+39+Rue+d%27Anse+69400+Villefranche-sur-Sa%C3%B4ne";

export default function ContactPage() {
  return (
    <section className="bg-foret px-6 pb-28 pt-44 md:pt-52">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="font-body text-[11px] font-medium uppercase tracking-[0.25em] text-jade">
            Contact
          </span>
          <h1 className="mt-6 font-display text-4xl text-blanc md:text-6xl">
            Parlons de votre soin.
          </h1>
        </div>

        <div className="mt-14 grid gap-16 lg:grid-cols-5">
          {/* GAUCHE — infos */}
          <div className="lg:col-span-2">
            <ul className="space-y-6 font-body text-[15px] font-light text-argent">
              <li className="flex items-start gap-3">
                <MapPin size={19} className="mt-0.5 shrink-0 text-jade" />
                <a
                  href={MAPS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blanc"
                >
                  39 Rue d&apos;Anse, 69400 Villefranche-sur-Saône
                </a>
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
              <li className="flex items-start gap-3">
                <Clock size={19} className="mt-0.5 shrink-0 text-jade" />
                <span>
                  Lundi–Vendredi 10h–19h · Samedi 9h–18h · Dimanche fermé
                  <br />
                  Sur rendez-vous uniquement
                </span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <span className="rounded-full border border-jade/30 px-4 py-1.5 font-body text-[11px] font-medium uppercase tracking-[0.15em] text-jade">
                100% féminin et enfants
              </span>
              <span className="rounded-full border border-sable/30 px-4 py-1.5 font-body text-[11px] font-medium uppercase tracking-[0.15em] text-sable">
                Service mariage — déplacement possible
              </span>
            </div>

            <a
              href={PLANITY}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-jade px-7 py-3.5 font-body text-[12px] font-medium uppercase tracking-[0.18em] text-foret transition-colors duration-300 hover:bg-jade-h"
            >
              Réserver sur Planity
              <ArrowUpRight size={16} weight="bold" />
            </a>
          </div>

          {/* DROITE — formulaire */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
