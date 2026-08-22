import Image from "next/image";
import { ArrowUpRight, Clock, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import DemoWelcomeModal from "./components/DemoWelcomeModal";

const PLANITY =
  "https://www.planity.com/hair-spa-head-spa-duo-lissage-et-soins-capillaires-69400-villefranche-sur-saone";

const INSTAGRAM = "https://www.instagram.com/_hairspa_/";

const SIGNATURE_STEPS = [
  ["01", "Diagnostic personnalisé", "Une analyse du cuir chevelu et de la fibre pour orienter le soin."],
  ["02", "Hydro-Scalp & exfoliation", "Un nettoyage ciblé pour retirer les résidus et préparer les cheveux."],
  ["03", "Actifs adaptés", "Aloe vera, protéines de riz ou de soie : le protocole est choisi selon le diagnostic."],
  ["04", "Massage & cascade d’eau", "La séquence signature allie gestes de massage et temps de lâcher-prise."],
  ["05", "Soin des longueurs", "Le rituel se termine par le séchage, le coiffage léger et des conseils personnalisés."],
];

const SERVICES = [
  {
    eyebrow: "Le protocole signature",
    title: "Head Spa Coréen Expert Hydro-Scalp",
    time: "1 h 30",
    price: "170 €",
    description:
      "Diagnostic, purification Hydro-Scalp, actifs personnalisés, massage et cascade d’eau : une expérience complète consacrée au cuir chevelu.",
    accent: "jade",
  },
  {
    eyebrow: "À s’offrir pour soi",
    title: "Head Spa Essentiel",
    time: "1 h 05",
    price: "100 €",
    description:
      "Un format solo avec diagnostic, 40 minutes de massage, cerceau d’eau, serviette chaude et séchage.",
    accent: "sable",
  },
  {
    eyebrow: "Dans la même pièce",
    title: "Head Spa Essentiel Duo",
    time: "1 h 05",
    price: "200 €",
    description:
      "Une parenthèse à deux, proposée pour les femmes et les enfants, avec les mêmes attentions que le rituel essentiel.",
    accent: "jade",
  },
];

const REVIEWS = [
  "Salon très moderne, filles très attentionnées et conseillent bien.",
  "Super moment de relaxation grâce à ce head spa. Douceur et calme garantis.",
  "Parfait ! Très gentilles ! Agréable ! Et surtout très efficace.",
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-body text-[10px] font-medium uppercase tracking-[0.26em] text-jade sm:text-[11px]">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <DemoWelcomeModal />
      <a
        href="#contenu"
        className="sr-only fixed left-4 top-4 z-[70] rounded-full bg-jade px-4 py-3 font-body text-sm font-medium text-foret focus:not-sr-only"
      >
        Aller au contenu
      </a>

      <main id="contenu">
        <section className="relative isolate flex min-h-[760px] min-h-[100svh] items-end overflow-hidden bg-nuit px-5 pb-12 pt-36 sm:px-8 sm:pb-16 md:px-12 lg:px-16">
          <Image
            src="/hairspa/salon-1.jpg"
            alt="Espace d’accueil lumineux de Hair Spa à Villefranche-sur-Saône"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-[65%_center]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,18,14,0.94)_0%,rgba(11,24,18,0.74)_44%,rgba(11,24,18,0.32)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(0deg,rgba(8,18,14,0.68),transparent)]" />

          <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[minmax(0,1.2fr)_260px] lg:items-end lg:gap-16">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-jade/30 bg-nuit/35 px-3.5 py-2 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-jade" />
                <span className="font-body text-[10px] font-medium uppercase tracking-[0.22em] text-jade">
                  39 rue d&apos;Anse · Villefranche-sur-Saône
                </span>
              </div>
              <h1 className="mt-7 max-w-3xl font-display text-[clamp(3.35rem,10vw,7.5rem)] leading-[0.89] tracking-[-0.04em] text-blanc">
                Prendre soin
                <span className="block pl-[0.08em] text-jade italic">de la racine.</span>
              </h1>
              <p className="mt-7 max-w-xl font-body text-[15px] font-light leading-relaxed text-[#d7e4df] sm:text-lg">
                Hair Spa imagine des rituels dédiés à la beauté du cheveu et au bien-être du cuir chevelu : Head Spa coréen Expert Hydro-Scalp, instants duo et soins capillaires à Villefranche-sur-Saône.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={PLANITY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-jade px-6 font-body text-[11px] font-medium uppercase tracking-[0.18em] text-foret transition duration-200 ease-out hover:bg-jade-h active:scale-[0.98]"
                >
                  Prendre rendez-vous
                  <ArrowUpRight size={16} weight="bold" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#prestations"
                  className="inline-flex min-h-14 items-center justify-center rounded-full border border-blanc/25 bg-nuit/15 px-6 font-body text-[11px] font-medium uppercase tracking-[0.18em] text-blanc backdrop-blur-sm transition duration-200 hover:border-blanc/60 active:scale-[0.98]"
                >
                  Explorer les rituels
                </a>
              </div>
            </div>

            <aside className="border-l border-jade/30 pl-4 text-left sm:pl-5 lg:mb-2">
              <p className="font-display text-4xl leading-none text-jade">4,9</p>
              <p className="mt-2 font-body text-[10px] font-medium uppercase tracking-[0.21em] text-argent">
                Sur 204 avis Planity
              </p>
              <p className="mt-5 max-w-[210px] font-body text-xs font-light leading-relaxed text-[#d7e4df]">
                Réservation en ligne avec confirmation immédiate, 24 h/24.
              </p>
            </aside>
          </div>
        </section>

        <section className="bg-nuit px-5 py-12 sm:px-8 md:px-12 lg:px-16">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-y-7 divide-y divide-bezel border-y border-bezel py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-0 py-3 text-left sm:px-7 sm:text-center">
              <p className="font-display text-3xl text-jade">Expert Hydro-Scalp</p>
              <p className="mt-1.5 font-body text-[10px] uppercase tracking-[0.18em] text-argent">Protocole de soin du cuir chevelu</p>
            </div>
            <div className="px-0 py-3 text-left sm:px-7 sm:text-center">
              <p className="font-display text-3xl text-sable">Solo &amp; duo</p>
              <p className="mt-1.5 font-body text-[10px] uppercase tracking-[0.18em] text-argent">Des formats pensés pour votre moment</p>
            </div>
            <div className="px-0 py-3 text-left sm:px-7 sm:text-center">
              <p className="font-display text-3xl text-jade">À Villefranche</p>
              <p className="mt-1.5 font-body text-[10px] uppercase tracking-[0.18em] text-argent">39 rue d&apos;Anse · sur rendez-vous</p>
            </div>
          </div>
        </section>

        <section className="bg-foret px-5 py-24 sm:px-8 md:px-12 md:py-32 lg:px-16">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-20">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -left-3 -top-3 hidden h-full w-full rounded-[1.75rem] border border-sable/35 lg:block" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-nuit">
                <Image
                  src="/hairspa/salon-3.webp"
                  alt="Fauteuils de soin et espace coiffure de Hair Spa"
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(14,24,20,0.72)_100%)]" />
                <p className="absolute bottom-5 left-5 max-w-[16rem] font-body text-[11px] font-medium uppercase leading-relaxed tracking-[0.16em] text-blanc">
                  Un espace imaginé pour ralentir.
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <Eyebrow>L&apos;adresse</Eyebrow>
              <h2 className="mt-5 max-w-xl font-display text-4xl leading-[1.02] text-blanc sm:text-5xl lg:text-6xl">
                La technique, au service d&apos;un vrai moment pour soi.
              </h2>
              <p className="mt-7 max-w-xl font-body text-base font-light leading-relaxed text-argent sm:text-lg">
                Chez Hair Spa, le soin commence par un diagnostic et se poursuit à votre rythme. Le protocole Expert Hydro-Scalp associe nettoyage ciblé, sélection d&apos;actifs, massage crânien et soin des longueurs.
              </p>
              <p className="mt-5 max-w-xl font-body text-sm font-light leading-relaxed text-argent">
                Pour une première visite comme pour une pause régulière, le salon propose également des Head Spa solo ou duo, des lissages et des prestations de coiffure.
              </p>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-9 inline-flex items-center gap-2 font-body text-[11px] font-medium uppercase tracking-[0.2em] text-jade transition hover:text-blanc"
              >
                Découvrir l&apos;univers du salon
                <ArrowUpRight size={15} weight="bold" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </section>

        <section id="prestations" className="scroll-mt-24 bg-[#eff4f1] px-5 py-24 text-foret sm:px-8 md:px-12 md:py-32 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="font-body text-[10px] font-medium uppercase tracking-[0.26em] text-[#557369] sm:text-[11px]">Sélection de rituels</p>
                <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">
                  Choisir le temps qui vous ressemble.
                </h2>
              </div>
              <p className="max-w-xs font-body text-sm font-light leading-relaxed text-[#4d5d56] md:text-right">
                Une sélection des prestations et tarifs publiés. La disponibilité en temps réel est sur Planity.
              </p>
            </div>

            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {SERVICES.map((service, index) => (
                <article
                  key={service.title}
                  className={`group flex min-h-[340px] flex-col justify-between rounded-[1.5rem] border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    index === 0
                      ? "border-foret bg-foret text-blanc shadow-[0_16px_40px_-28px_rgba(20,32,28,0.8)]"
                      : "border-[#d5e0db] bg-blanc text-foret shadow-[0_16px_40px_-32px_rgba(20,32,28,0.45)]"
                  }`}
                >
                  <div>
                    <p className={`font-body text-[10px] font-medium uppercase tracking-[0.2em] ${index === 0 ? "text-jade" : service.accent === "sable" ? "text-[#9a7652]" : "text-[#54786c]"}`}>
                      {service.eyebrow}
                    </p>
                    <h3 className="mt-6 max-w-xs font-display text-3xl leading-[1.03]">{service.title}</h3>
                    <p className={`mt-5 font-body text-[15px] font-light leading-relaxed ${index === 0 ? "text-argent" : "text-[#53635c]"}`}>
                      {service.description}
                    </p>
                  </div>
                  <div className={`mt-8 flex items-end justify-between border-t pt-5 ${index === 0 ? "border-bezel" : "border-[#dce5e0]"}`}>
                    <span className={`font-body text-xs uppercase tracking-[0.16em] ${index === 0 ? "text-argent" : "text-[#5d7067]"}`}>{service.time}</span>
                    <span className={`font-display text-4xl ${index === 0 ? "text-jade" : "text-foret"}`}>{service.price}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 flex flex-col justify-between gap-5 border-t border-[#d5e0db] pt-7 sm:flex-row sm:items-center">
              <p className="font-body text-xs font-light leading-relaxed text-[#5b6a63]">
                Tarifs consultés le 22 août 2026. Selon la prestation, des suppléments peuvent s&apos;appliquer ; vérifiez le détail au moment de réserver.
              </p>
              <a href={PLANITY} target="_blank" rel="noopener noreferrer" className="group inline-flex shrink-0 items-center gap-2 font-body text-[11px] font-medium uppercase tracking-[0.18em] text-foret transition hover:text-[#557369]">
                Voir toutes les prestations
                <ArrowUpRight size={16} weight="bold" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </section>

        <section id="rituel" className="scroll-mt-24 bg-nuit px-5 py-24 sm:px-8 md:px-12 md:py-32 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <Eyebrow>Le protocole Expert</Eyebrow>
                <h2 className="mt-5 font-display text-4xl leading-[1.02] text-blanc sm:text-5xl">
                  Un rituel construit en quatorze étapes.
                </h2>
                <p className="mt-7 max-w-md font-body text-base font-light leading-relaxed text-argent">
                  La fiche de réservation décrit un déroulé complet allant de l&apos;analyse du cuir chevelu aux conseils personnalisés. Voici les grands temps du soin.
                </p>
                <a
                  href={PLANITY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-9 inline-flex items-center gap-2 rounded-full border border-jade/35 px-5 py-3.5 font-body text-[11px] font-medium uppercase tracking-[0.18em] text-jade transition hover:border-jade hover:bg-jade hover:text-foret active:scale-[0.98]"
                >
                  Consulter le déroulé complet
                  <ArrowUpRight size={15} weight="bold" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>

              <ol className="divide-y divide-bezel border-y border-bezel">
                {SIGNATURE_STEPS.map(([number, title, description]) => (
                  <li key={number} className="grid gap-3 py-6 sm:grid-cols-[60px_1fr] sm:gap-6 sm:py-7">
                    <span className="font-display text-xl text-jade">{number}</span>
                    <div>
                      <h3 className="font-body text-base font-medium text-blanc">{title}</h3>
                      <p className="mt-2 max-w-xl font-body text-sm font-light leading-relaxed text-argent">{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-foret px-5 py-24 sm:px-8 md:px-12 md:py-32 lg:px-16">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
            <div>
              <Eyebrow>Un moment partagé</Eyebrow>
              <h2 className="mt-5 max-w-xl font-display text-4xl leading-[1.02] text-blanc sm:text-5xl">
                Le Head Spa duo, sans se presser.
              </h2>
              <p className="mt-7 max-w-xl font-body text-base font-light leading-relaxed text-argent sm:text-lg">
                La formule duo se déroule dans la même pièce. Elle permet de vivre une parenthèse à deux tout en conservant la personnalisation propre à chaque diagnostic.
              </p>
              <a href={PLANITY} target="_blank" rel="noopener noreferrer" className="group mt-9 inline-flex items-center gap-2 font-body text-[11px] font-medium uppercase tracking-[0.19em] text-sable transition hover:text-blanc">
                Voir les créneaux duo
                <ArrowUpRight size={15} weight="bold" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/hairspa/salon-2.webp"
                  alt="Espace de soin Head Spa de Hair Spa à Villefranche-sur-Saône"
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(20,32,28,0.12),rgba(20,32,28,0.52))]" />
              </div>
              <div className="relative ml-auto -mt-12 mr-4 max-w-[15rem] rounded-2xl border border-bezel bg-nuit p-5 shadow-2xl sm:mr-8">
                <p className="font-display text-3xl text-sable">À deux</p>
                <p className="mt-2 font-body text-xs font-light leading-relaxed text-argent">Essentiel, Intense ou Prestige : les formats duo sont réservables en ligne.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#e9efec] px-5 py-24 text-foret sm:px-8 md:px-12 md:py-32 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-body text-[10px] font-medium uppercase tracking-[0.26em] text-[#557369] sm:text-[11px]">Avis publiés</p>
              <h2 className="mt-5 font-display text-4xl leading-[1.02] sm:text-5xl">Des mots simples, des instants qui comptent.</h2>
              <p className="mt-5 font-body text-sm font-light leading-relaxed text-[#5b6a63]">Extraits anonymisés d&apos;avis visibles sur la fiche Planity, consultée le 22 août 2026.</p>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {REVIEWS.map((review) => (
                <figure key={review} className="flex min-h-56 flex-col rounded-2xl border border-[#d5e0db] bg-blanc p-7 shadow-[0_14px_35px_-30px_rgba(20,32,28,0.65)]">
                  <div className="font-body text-xs tracking-[0.25em] text-[#a2774b]">★★★★★</div>
                  <blockquote className="mt-5 flex-1 font-display text-xl leading-snug text-foret">« {review} »</blockquote>
                  <figcaption className="mt-6 border-t border-[#e0e8e4] pt-4 font-body text-[10px] font-medium uppercase tracking-[0.17em] text-[#63756c]">Avis publié sur Planity</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-jade px-5 py-24 text-foret sm:px-8 md:px-12 md:py-32 lg:px-16">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="font-body text-[10px] font-medium uppercase tracking-[0.26em] text-[#37564b] sm:text-[11px]">Informations pratiques</p>
              <h2 className="mt-5 max-w-2xl font-display text-5xl leading-[0.96] sm:text-6xl lg:text-7xl">Votre prochain moment commence ici.</h2>
              <p className="mt-7 max-w-xl font-body text-base font-light leading-relaxed text-[#28473c] sm:text-lg">
                Réservez directement en ligne ou contactez le salon. Les informations et disponibilités affichées lors de la prise de rendez-vous font foi.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={PLANITY} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-foret px-6 font-body text-[11px] font-medium uppercase tracking-[0.18em] text-blanc transition duration-200 hover:bg-nuit active:scale-[0.98]">
                  Réserver sur Planity
                  <ArrowUpRight size={16} weight="bold" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a href="tel:+33622465427" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-foret/35 px-6 font-body text-[11px] font-medium uppercase tracking-[0.18em] text-foret transition duration-200 hover:border-foret active:scale-[0.98]">
                  <Phone size={16} weight="bold" />
                  06 22 46 54 27
                </a>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a href="https://maps.google.com/?q=39+Rue+d%27Anse,+69400+Villefranche-sur-Sa%C3%B4ne" target="_blank" rel="noopener noreferrer" className="group flex gap-4 rounded-2xl border border-foret/15 bg-[#d7e7e0]/70 p-5 transition hover:bg-[#e5f1eb]">
                <MapPin size={22} weight="bold" className="mt-0.5 shrink-0 text-foret" />
                <span>
                  <span className="block font-body text-[10px] font-medium uppercase tracking-[0.18em] text-[#3b5c50]">Adresse</span>
                  <span className="mt-1.5 block font-body text-sm leading-relaxed text-foret">39 rue d&apos;Anse<br />69400 Villefranche-sur-Saône</span>
                </span>
              </a>
              <div className="flex gap-4 rounded-2xl border border-foret/15 bg-[#d7e7e0]/70 p-5">
                <Clock size={22} weight="bold" className="mt-0.5 shrink-0 text-foret" />
                <span>
                  <span className="block font-body text-[10px] font-medium uppercase tracking-[0.18em] text-[#3b5c50]">Horaires publiés</span>
                  <span className="mt-1.5 block font-body text-sm leading-relaxed text-foret">Lun–Ven : 10 h–19 h<br />Sam : 9 h–18 h</span>
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
