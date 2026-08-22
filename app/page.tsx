import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "@phosphor-icons/react/dist/ssr";
import CountUp from "./components/CountUp";
import DemoWelcomeModal from "./components/DemoWelcomeModal";
import { KOREAN_STEPS, TEAM, REVIEWS } from "./lib/data";

const PLANITY =
  "https://www.planity.com/hair-spa-head-spa-duo-lissage-et-soins-capillaires-69400-villefranche-sur-saone";

const UNIVERS = [
  {
    src: "/hairspa/salon-1.jpg",
    badge: "EXPERT HYDRO-SCALP · 170€",
    badgeColor: "sable" as const,
    title: "Head Spa Coréen",
    desc: "Le protocole signature en 14 étapes. Du diagnostic du cuir chevelu à la cascade d'eau relaxante.",
  },
  {
    src: "/hairspa/salon-2.webp",
    badge: "HEAD SPA DUO · SUR PLANITY",
    badgeColor: "jade" as const,
    title: "Head Spa Duo",
    desc: "Le soin à deux, côte à côte dans la même pièce. Un moment partagé, une parenthèse hors du temps.",
  },
  {
    src: "/hairspa/salon-3.webp",
    badge: "LISSAGE & SOINS · SUR PLANITY",
    badgeColor: "sable" as const,
    title: "Lissage & Soins",
    desc: "Lissage indien, botox capillaire, cryothérapie, couleur et balayage. La technicité au service de vos cheveux.",
  },
];

export default function Home() {
  return (
    <>
      <DemoWelcomeModal />
      {/* HERO */}
      <section className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-[120px] text-center">
        <Image
          src="/hairspa/salon-2.webp"
          alt="Intérieur lumineux du salon Hair Spa à Villefranche-sur-Saône"
          fill
          priority
          unoptimized
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(20,32,28,0.82)" }}
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="inline-block rounded-full border border-jade/40 px-4 py-1.5 font-body text-[11px] font-medium uppercase tracking-[0.25em] text-jade">
            Lyon · Villefranche-sur-Saône · Beauté du cheveu
          </span>
          <h1 className="mt-8 font-display text-5xl leading-[1.05] text-blanc md:text-7xl lg:text-8xl">
            Hair Spa.
            <br />
            Le rituel commence ici.
          </h1>
          <p className="mx-auto mt-7 max-w-xl font-body text-base font-light leading-relaxed text-argent">
            Head Spa coréen Hydro-Scalp, Head Spa Duo, lissages et soins capillaires. Une expérience pensée pour la beauté du cheveu et la santé du cuir chevelu.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/rendez-vous"
              className="group inline-flex items-center gap-2 rounded-full bg-jade px-7 py-4 font-body text-[12px] font-medium uppercase tracking-[0.18em] text-foret transition-colors duration-300 hover:bg-jade-h"
            >
              Réserver ma séance
              <ArrowUpRight
                size={16}
                weight="bold"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <Link
              href="/soins"
              className="inline-flex items-center gap-2 rounded-full border border-blanc/20 px-7 py-4 font-body text-[12px] font-medium uppercase tracking-[0.18em] text-blanc transition-colors duration-300 hover:border-blanc/50"
            >
              Découvrir les soins
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-nuit">
        <div className="mx-auto grid max-w-5xl grid-cols-1 divide-y divide-[rgba(184,212,204,0.12)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-12 text-center">
            <p className="font-display text-5xl text-jade">
              <CountUp end={204} />
            </p>
            <p className="mt-2 font-body text-[11px] font-medium uppercase tracking-[0.22em] text-argent">
              Avis Planity
            </p>
          </div>
          <div className="px-6 py-12 text-center">
            <p className="font-display text-5xl text-sable">4,9★</p>
            <p className="mt-2 font-body text-[11px] font-medium uppercase tracking-[0.22em] text-argent">
              Note moyenne
            </p>
          </div>
          <div className="px-6 py-12 text-center">
            <p className="font-display text-5xl text-jade">
              <CountUp end={4} />
            </p>
            <p className="mt-2 font-body text-[11px] font-medium uppercase tracking-[0.22em] text-argent">
              Expertes
            </p>
          </div>
        </div>
      </section>

      {/* TROIS UNIVERS */}
      <section className="bg-foret px-6 py-28 md:py-36">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl text-blanc md:text-5xl">
              Trois univers. Une seule intention.
            </h2>
            <p className="mt-5 font-body text-base font-light text-argent">
              Chaque soin est une cérémonie.
            </p>
          </div>

          <div className="reveal mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-bezel bg-[rgba(184,212,204,0.04)] md:grid-cols-3">
            {UNIVERS.map((u) => (
              <article
                key={u.title}
                className="group flex flex-col bg-foret transition-colors duration-500 hover:bg-nuit"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={u.src}
                    alt={u.title}
                    fill
                    unoptimized
                    className="object-cover transition-all duration-700 group-hover:brightness-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(20,32,28,0.9) 0%, rgba(20,32,28,0.1) 60%)",
                    }}
                  />
                  <span
                    className={`absolute left-4 top-4 rounded-full px-3 py-1 font-body text-[10px] font-medium uppercase tracking-[0.18em] ${
                      u.badgeColor === "jade"
                        ? "bg-jade text-foret"
                        : "bg-sable text-foret"
                    }`}
                  >
                    {u.badge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-2xl text-blanc">{u.title}</h3>
                  <p className="mt-3 font-body text-[15px] font-light leading-relaxed text-argent">
                    {u.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROTOCOLE CORÉEN */}
      <section className="bg-nuit px-6 py-28 md:py-36">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="reveal lg:sticky lg:top-32 lg:self-start">
            <span className="font-body text-[11px] font-medium uppercase tracking-[0.25em] text-jade">
              Le protocole
            </span>
            <h2 className="mt-5 font-display text-3xl text-blanc md:text-4xl">
              Le Head Spa Coréen Expert Hydro-Scalp : 14 étapes.
            </h2>
            <p className="mt-5 font-body text-base font-light leading-relaxed text-argent">
              Un protocole adapté après diagnostic du cuir chevelu : purification, actifs personnalisés, massage relaxant et soin des longueurs. La fiche Planity indique une durée d’environ 1h30 et un tarif de 170€ pour le protocole présenté.
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {["Détoxifie", "Stimule", "Hydrate", "Relaxe", "Illumine"].map(
                (b) => (
                  <span
                    key={b}
                    className="rounded-full border border-jade/30 px-4 py-1.5 font-body text-[11px] font-medium uppercase tracking-[0.15em] text-jade"
                  >
                    {b}
                  </span>
                )
              )}
            </div>
            <Link
              href="/rendez-vous"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-jade px-7 py-4 font-body text-[12px] font-medium uppercase tracking-[0.18em] text-foret transition-colors duration-300 hover:bg-jade-h"
            >
              Réserver le head spa coréen
              <ArrowUpRight size={16} weight="bold" />
            </Link>
          </div>

          <ol className="reveal overflow-hidden rounded-2xl border border-bezel">
            {KOREAN_STEPS.map((step, i) => (
              <li
                key={step}
                className="flex items-baseline gap-4 border-b border-[rgba(184,212,204,0.08)] bg-[rgba(184,212,204,0.04)] px-5 py-3.5 last:border-b-0"
              >
                <span className="font-display text-sm text-jade">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-body text-sm font-light text-texte">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ÉQUIPE */}
      <section className="bg-foret px-6 py-28 md:py-36">
        <div className="mx-auto max-w-6xl">
          <div className="reveal max-w-2xl">
            <h2 className="font-display text-3xl text-blanc md:text-4xl">
              Charline, Mounia, Ines &amp; Mallaury.
            </h2>
            <p className="mt-5 font-body text-base font-light text-argent">
              Quatre expertes, une seule conviction : le soin que vous méritez.
            </p>
          </div>

          <div className="reveal mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {TEAM.map((m) => (
              <article
                key={m.name}
                className="overflow-hidden rounded-2xl border border-bezel bg-[rgba(184,212,204,0.04)]"
              >
                <div className="flex aspect-[3/4] items-center justify-center bg-[rgba(184,212,204,0.08)]">
                  <span className="font-display text-6xl text-jade">
                    {m.initial}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-body text-base font-medium text-blanc">
                    {m.name}
                  </h3>
                  <p className="mt-1 font-body text-[13px] font-light text-argent">
                    {m.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AVIS */}
      <section className="bg-nuit px-6 py-28 md:py-36">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mx-auto max-w-2xl text-center">
            <span className="font-body text-[11px] font-medium uppercase tracking-[0.25em] text-jade">
              Elles l&apos;ont vécu
            </span>
            <h2 className="mt-5 font-display text-3xl text-blanc md:text-4xl">
              4,9 sur 204 avis.
            </h2>
          </div>

          <div className="reveal mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-bezel md:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <figure
                key={i}
                className="flex flex-col bg-[rgba(184,212,204,0.04)] p-8"
              >
                <div className="font-body text-sm tracking-[0.3em] text-sable">
                  ★★★★★
                </div>
                <blockquote className="mt-5 flex-1 font-display text-lg italic leading-relaxed text-texte">
                  « {r.text} »
                </blockquote>
                <figcaption className="mt-6 font-body text-[13px] font-light text-argent">
                  {r.name} · {r.date}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-jade px-6 py-28 md:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-5xl text-foret md:text-7xl">
            Réservez votre rituel.
          </h2>
          <p className="mx-auto mt-6 max-w-lg font-body text-base font-light text-[#14201C]/70">
            39 Rue d&apos;Anse, 69400 Villefranche-sur-Saône · Sur rendez-vous
            uniquement
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={PLANITY}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foret px-7 py-4 font-body text-[12px] font-medium uppercase tracking-[0.18em] text-blanc transition-opacity duration-300 hover:opacity-90"
            >
              Réserver sur Planity
              <ArrowUpRight size={16} weight="bold" />
            </a>
            <a
              href="tel:0622465427"
              className="inline-flex items-center gap-2 rounded-full border border-foret/40 px-7 py-4 font-body text-[12px] font-medium uppercase tracking-[0.18em] text-foret transition-colors duration-300 hover:border-foret"
            >
              <Phone size={16} weight="bold" />
              06 22 46 54 27
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
