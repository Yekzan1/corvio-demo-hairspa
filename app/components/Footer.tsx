import Link from "next/link";
import { Clock, EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";

const PLANITY =
  "https://www.planity.com/hair-spa-head-spa-duo-lissage-et-soins-capillaires-69400-villefranche-sur-saone";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[rgba(184,212,204,0.14)] bg-nuit">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:px-12 lg:px-16">
        <div className="grid gap-12 md:grid-cols-[1.45fr_1fr_1fr]">
          <div>
            <span className="font-display text-2xl tracking-[0.1em] text-blanc">Hair Spa</span>
            <p className="mt-5 max-w-sm font-body text-[15px] font-light leading-relaxed text-argent">
              Head Spa coréen Expert Hydro-Scalp, rituels solo et duo, lissages et soins capillaires à Villefranche-sur-Saône.
            </p>
            <p className="mt-6 flex items-center gap-2 font-body text-xs uppercase tracking-[0.2em] text-sable">
              <span className="text-jade">★ 4,9</span> — 204 avis Planity
            </p>
          </div>

          <div>
            <h2 className="font-body text-[11px] font-medium uppercase tracking-[0.25em] text-jade">Le salon</h2>
            <ul className="mt-5 space-y-3 font-body text-[15px] font-light text-argent">
              <li className="flex items-start gap-2.5">
                <MapPin size={17} className="mt-0.5 shrink-0 text-doux" />
                <a href="https://maps.google.com/?q=39+Rue+d%27Anse,+69400+Villefranche-sur-Sa%C3%B4ne" target="_blank" rel="noopener noreferrer" className="hover:text-blanc">
                  39 Rue d&apos;Anse, 69400 Villefranche-sur-Saône
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={17} className="shrink-0 text-doux" />
                <a href="tel:+33622465427" className="hover:text-blanc">06 22 46 54 27</a>
              </li>
              <li className="flex items-center gap-2.5">
                <EnvelopeSimple size={17} className="shrink-0 text-doux" />
                <a href="mailto:hairspalyon@gmail.com" className="hover:text-blanc">hairspalyon@gmail.com</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={17} className="mt-0.5 shrink-0 text-doux" />
                <span>Lun–Ven : 10 h–19 h<br />Sam : 9 h–18 h</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-body text-[11px] font-medium uppercase tracking-[0.25em] text-jade">Navigation</h2>
            <ul className="mt-5 space-y-3 font-body text-[15px] font-light text-argent">
              <li><Link href="/soins" className="hover:text-blanc">Soins &amp; tarifs</Link></li>
              <li><Link href="/rendez-vous" className="hover:text-blanc">Rendez-vous</Link></li>
              <li><Link href="/contact" className="hover:text-blanc">Contact</Link></li>
              <li><a href={PLANITY} target="_blank" rel="noopener noreferrer" className="hover:text-blanc">Réserver sur Planity</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[rgba(184,212,204,0.1)] pt-6 font-body text-xs font-light text-doux sm:flex-row sm:items-center sm:justify-between">
          <p>Démo non contractuelle Corvio — informations consultées sur Planity le 22 août 2026.</p>
          <p className="text-argent">Réalisée par Yekzan KUS</p>
        </div>
      </div>
    </footer>
  );
}
