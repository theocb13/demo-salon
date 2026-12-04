import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Booking from "@/components/Booking";
import OpenStatus from "@/components/OpenStatus";
import RitualIndex from "@/components/RitualIndex";
import Diagnostic from "@/components/Diagnostic";
import Team from "@/components/Team";
import Testimonial from "@/components/Testimonial";
import GiftCard from "@/components/GiftCard";
import LastMinute from "@/components/LastMinute";
import AccessMap from "@/components/AccessMap";
import { openingHours, photos, salon } from "@/lib/data";
import { fmtTime } from "@/lib/format";

const sommaire = [
  { href: "#rituels", n: "01", label: "Rituels & tarifs" },
  { href: "#diagnostic", n: "02", label: "Le diagnostic" },
  { href: "#lookbook", n: "03", label: "Lookbook" },
  { href: "#equipe", n: "04", label: "L'équipe" },
  { href: "#reserver", n: "05", label: "Réserver" },
  { href: "#infos", n: "06", label: "Venir au salon" },
];

const stats = [
  { value: `${salon.founded}`, label: "Ouverture du salon" },
  { value: "3", label: "Experts, pas de turnover" },
  { value: "100 %", label: "Soins vegan, sans sulfates" },
  { value: "0 min", label: "D'attente sur place" },
];

const lookbook = [
  { ...photos.coiffage, caption: "Le geste, avant tout." },
  { ...photos.couleur, caption: "Châtain lumineux, patine miel." },
  { ...photos.brushing, caption: "Brushing souple, jamais figé." },
  { ...photos.miroirs, caption: "Six fauteuils, pas un de plus." },
  { ...photos.rasoir, caption: "Rasoir droit, serviette chaude." },
  { ...photos.espace, caption: "La lumière du jour, pour juger la couleur." },
];

function SectionHead({ n, kicker, title, aside, dark }: { n: string; kicker: string; title: React.ReactNode; aside?: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`reveal mb-12 grid gap-6 border-t pt-5 md:mb-16 md:grid-cols-12 ${dark ? "border-bone/30" : "border-jet"}`}>
      <p className={`kicker md:col-span-3 ${dark ? "text-blush" : "text-graphite"}`}>
        <span className={dark ? "text-bone" : "text-jet"}>{n}</span> — {kicker}
      </p>
      <h2 className="display text-[3.2rem] md:col-span-6 md:text-[5.5rem]">{title}</h2>
      {aside && <div className={`self-end md:col-span-3 ${dark ? "text-bone/70" : "text-graphite"}`}>{aside}</div>}
    </div>
  );
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: `${salon.name} (démo)`,
  description: "Site de démonstration d'un salon de coiffure fictif, réalisé par Théo, développeur web freelance.",
  url: salon.url,
  image: `${photos.interieur.src}?w=1200&q=70&auto=format`,
  telephone: "+33123456789",
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: salon.street,
    postalCode: salon.postalCode,
    addressLocality: salon.city,
    addressCountry: "FR",
  },
  openingHoursSpecification: openingHours
    .filter((o) => o.hours)
    .map((o) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][o.dow]}`,
      opens: o.hours![0],
      closes: o.hours![1],
    })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <Header />

      <main id="top" className="pt-16">
        {/* Héros : une couverture de magazine */}
        <section className="mx-auto max-w-[1440px] px-4 md:px-8">
          <div className="grid grid-cols-2 gap-4 border-b border-jet/15 py-3 md:grid-cols-3">
            <p className="kicker">N°07 · Automne-hiver</p>
            <p className="kicker hidden text-center md:block">Coiffure · Couleur · Barbe — {salon.city}</p>
            <p className="justify-self-end"><OpenStatus /></p>
          </div>

          <div className="grid gap-8 py-8 md:py-12 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between gap-10 lg:col-span-7">
              <h1 className="display text-[clamp(3.6rem,14vw,11rem)]">
                <span className="line"><span>La coupe</span></span>
                <span className="line"><span style={{ animationDelay: "90ms" }} className="pl-[8vw] italic">qui vous</span></span>
                <span className="line"><span style={{ animationDelay: "180ms" }}>ressemble<span className="text-vermillon">.</span></span></span>
              </h1>
              <div className="grid gap-8 md:grid-cols-2 md:items-end">
                <p className="fade-in text-lg leading-relaxed text-graphite">
                  Un salon intimiste au centre de {salon.city}. Diagnostic offert, produits responsables, et une coupe pensée pour la façon dont vous vivez.
                </p>
                <div className="fade-in flex flex-col gap-4">
                  <a href="#reserver" className="kicker group inline-flex min-h-14 items-center justify-between gap-6 bg-vermillon px-6 text-white transition-colors hover:bg-vermillon-dark">
                    Réserver en ligne
                    <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-1">→</span>
                  </a>
                  <LastMinute />
                </div>
              </div>
            </div>

            <figure className="relative lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden bg-jet/10 lg:aspect-auto lg:h-full lg:min-h-[640px]">
                <div className="drift absolute inset-0 -bottom-[8%]">
                  <Image src={photos.coupeFemme.src} alt={photos.coupeFemme.alt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                </div>
              </div>
              <figcaption className="mt-2 flex justify-between gap-4 text-xs text-graphite">
                <span><span className="kicker text-jet">Fig. 1</span> — Coupe & brushing, par Clémence.</span>
                <span className="kicker hidden sm:inline">p. 01</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Sommaire */}
        <nav aria-label="Sommaire de la page" className="mx-auto max-w-[1440px] px-4 md:px-8">
          <ol className="grid grid-cols-2 border-t border-l border-jet/15 md:grid-cols-3 lg:grid-cols-6">
            {sommaire.map((s) => (
              <li key={s.href} className="border-r border-b border-jet/15">
                <a href={s.href} className="group flex min-h-24 flex-col justify-between gap-3 p-4 transition-colors hover:bg-jet hover:text-bone">
                  <span className="kicker text-graphite group-hover:text-blush">{s.n}</span>
                  <span className="display text-2xl group-hover:italic">{s.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Manifeste */}
        <section aria-label="Le salon" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-36">
          <p className="reveal display mx-auto max-w-6xl text-center text-[2.4rem] leading-[1.08] md:text-[4.4rem]">
            Depuis {salon.founded}, on coupe{" "}
            <span className="relative inline-block h-[0.8em] w-[1.6em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline">
              <Image src={photos.fauteuil.src} alt="" fill sizes="120px" className="object-cover" />
            </span>{" "}
            pour la façon dont <em>vous vivez</em>, pas pour la photo. Des produits{" "}
            <span className="relative inline-block h-[0.8em] w-[1.6em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline">
              <Image src={photos.soins.src} alt="" fill sizes="120px" className="object-cover" />
            </span>{" "}
            vegan, et le temps de <em className="text-vermillon">vous écouter</em>.
          </p>
          <dl className="mt-20 grid grid-cols-2 border-t border-jet md:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className={`reveal flex flex-col-reverse justify-end gap-2 border-jet/15 py-6 md:px-6 ${i % 2 ? "border-l pl-4" : ""} ${i === 2 ? "md:border-l" : ""}`}>
                <dt className="kicker text-graphite">{s.label}</dt>
                <dd className="display text-5xl md:text-6xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 01 Rituels */}
        <section id="rituels" className="mx-auto max-w-[1440px] px-4 pb-24 md:px-8 md:pb-36">
          <SectionHead n="01" kicker="Rituels & tarifs" title={<>Des prix <em>clairs</em>, sans surprise.</>} aside={<p>Cliquez sur un rituel pour voir ce qui est inclus, puis réservez-le directement.</p>} />
          <RitualIndex />
        </section>

        {/* 02 Diagnostic */}
        <section id="diagnostic" className="bg-jet text-bone">
          <div className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-32">
            <SectionHead dark n="02" kicker="Le diagnostic" title={<>Pas sûr·e de ce qu&apos;il vous <em>faut</em> ?</>} aside={<p>Répondez à trois questions : on vous oriente vers le bon rituel et la bonne personne.</p>} />
            <Diagnostic />
          </div>
        </section>

        {/* 03 Lookbook */}
        <section id="lookbook" className="py-24 md:py-36">
          <div className="mx-auto max-w-[1440px] px-4 md:px-8">
            <SectionHead n="03" kicker="Lookbook" title={<>La <em>saison</em> au salon.</>} aside={<p className="hidden md:block">Faites défiler horizontalement →</p>} />
          </div>
          <ul className="snap-x-strip flex scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 md:scroll-px-8 md:gap-6 md:px-8">
            {lookbook.map((l, i) => (
              <li key={l.src} className={`reveal w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw] ${i % 2 ? "lg:mt-24" : ""}`}>
                <div className="relative aspect-[3/4] overflow-hidden bg-jet/10">
                  <Image src={l.src} alt={l.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 78vw" className="object-cover transition-transform duration-700 hover:scale-[1.04]" />
                </div>
                <p className="mt-3 flex gap-3 text-sm">
                  <span className="kicker shrink-0">Fig. {i + 2}</span>
                  <span className="text-graphite">{l.caption}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* 04 Équipe */}
        <section id="equipe" className="mx-auto max-w-[1440px] px-4 pb-24 md:px-8 md:pb-36">
          <SectionHead n="04" kicker="L'équipe" title={<>Trois mains <em>sûres</em>.</>} aside={<p>Touchez un portrait pour découvrir sa spécialité.</p>} />
          <Team />
        </section>

        {/* Avis */}
        <section aria-label="Avis clients" className="border-y border-jet bg-paper">
          <div className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-32">
            <p className="kicker mb-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-graphite">
              <span className="text-jet">Ils en parlent</span>
              <span aria-hidden="true">·</span>
              <span>4,9 / 5 sur 212 avis</span>
              <span aria-hidden="true">·</span>
              <span>Avis fictifs, rédigés pour la démonstration</span>
            </p>
            <Testimonial />
          </div>
        </section>

        {/* 05 Réserver */}
        <section id="reserver" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-36">
          <SectionHead
            n="05"
            kicker="Réservation en ligne"
            title={<>Votre créneau en <em>quatre</em> temps.</>}
            aside={<p>Une question ? <a href={salon.phoneHref} className="ulink font-semibold text-jet">{salon.phone}</a></p>}
          />
          <Booking />
        </section>

        {/* Carte cadeau */}
        <section aria-labelledby="cadeau-titre" className="bg-blush/40">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-24 md:px-8 md:py-32 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="kicker mb-4 text-graphite">Hors-série</p>
              <h2 id="cadeau-titre" className="display text-[3.2rem] md:text-7xl">Offrir un <em>moment</em>.</h2>
              <p className="mt-5 max-w-sm text-lg text-graphite">Choisissez un montant, on prépare la carte. Vous la récupérez au salon, joliment emballée.</p>
            </div>
            <div className="lg:col-span-8">
              <GiftCard />
            </div>
          </div>
        </section>

        {/* 06 Infos pratiques */}
        <section id="infos" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-36">
          <SectionHead n="06" kicker="Venir au salon" title={<>À deux pas du <em>port</em>.</>} aside={<OpenStatus />} />
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="reveal flex flex-col gap-6 lg:col-span-7">
              <AccessMap label={salon.address} landmarks={["Maison Sève", "Port de Toulon"]} />
              <ul className="grid gap-px bg-jet/15 text-[15px] sm:grid-cols-3">
                <li className="bg-bone py-4 sm:pr-4"><strong className="kicker mb-1 block">En voiture</strong><span className="text-graphite">Parking public à 2 min à pied.</span></li>
                <li className="bg-bone py-4 sm:px-4"><strong className="kicker mb-1 block">En bus</strong><span className="text-graphite">Arrêt « Centre » à 150 m.</span></li>
                <li className="bg-bone py-4 sm:pl-4"><strong className="kicker mb-1 block">Accessibilité</strong><span className="text-graphite">Plain-pied, accessible PMR.</span></li>
              </ul>
            </div>
            <div className="reveal flex flex-col gap-10 lg:col-span-5">
              <table className="w-full text-[15px]">
                <caption className="kicker mb-3 text-left text-graphite">Horaires</caption>
                <tbody>
                  {openingHours.map((o) => (
                    <tr key={o.day} className="border-t border-jet/15">
                      <th scope="row" className="display py-3 text-left text-2xl font-normal">{o.day}</th>
                      <td className={`py-3 text-right tabular-nums ${o.hours ? "font-semibold" : "text-graphite"}`}>
                        {o.hours ? `${fmtTime(o.hours[0])} – ${fmtTime(o.hours[1])}` : "Fermé"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <address className="flex flex-col gap-1 border-t border-jet pt-5 text-lg not-italic">
                <span>{salon.address}</span>
                <a href={salon.phoneHref} className="font-semibold hover:text-vermillon">{salon.phone}</a>
                <a href={`mailto:${salon.email}`} className="hover:text-vermillon">{salon.email}</a>
              </address>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-jet pb-24 text-bone md:pb-0">
        <div className="mx-auto max-w-[1440px] px-4 pt-16 md:px-8">
          <div className="grid gap-10 border-b border-bone/15 pb-12 md:grid-cols-4">
            <p className="max-w-xs text-bone/70 md:col-span-2">Coiffure, couleur et barbe au centre de {salon.city}. Diagnostic offert, produits responsables, zéro attente.</p>
            <ul className="flex flex-col gap-2">
              {sommaire.slice(0, 4).map((s) => (
                <li key={s.href}><a href={s.href} className="hover:text-blush">{s.label}</a></li>
              ))}
            </ul>
            <address className="flex flex-col gap-2 text-bone/80 not-italic">
              <span>{salon.address}</span>
              <a href={salon.phoneHref} className="hover:text-blush">{salon.phone}</a>
              <a href={`mailto:${salon.email}`} className="hover:text-blush">{salon.email}</a>
            </address>
          </div>
          <p aria-hidden="true" className="display overflow-hidden py-6 text-center text-[19vw] leading-[0.8] whitespace-nowrap md:text-[17vw]">
            Maison <em>Sève</em>
          </p>
          <div className="flex flex-col gap-4 border-t border-bone/15 py-8 text-sm text-bone/70 md:flex-row md:items-center md:justify-between">
            <p>
              <strong className="font-semibold text-bone">Site de démonstration réalisé par <a href="https://theo-dev-silk.vercel.app" className="underline underline-offset-4">Théo</a></strong>, développeur web freelance. Maison Sève est une entreprise fictive : adresse, téléphone et avis sont inventés.
            </p>
            <Link href="/mentions-legales" className="shrink-0 underline underline-offset-4 hover:text-bone">Mentions légales</Link>
          </div>
          <p className="pb-10 text-xs leading-relaxed text-bone/60">
            Photos : Unsplash —{" "}
            {Object.values(photos).map((p, i, arr) => (
              <span key={p.page}>
                <a href={p.page} className="underline underline-offset-2 hover:text-bone">{p.credit}</a>
                {i < arr.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </footer>

      {/* Barre d'action mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[auto_1fr] border-t border-jet bg-bone md:hidden">
        <a href={salon.phoneHref} className="kicker flex min-h-14 items-center px-5" aria-label={`Appeler le salon au ${salon.phone}`}>Appeler</a>
        <a href="#reserver" className="kicker flex min-h-14 items-center justify-center bg-vermillon text-white">Réserver un créneau →</a>
      </div>

      {/* Badge démo */}
      <a href="https://theo-dev-silk.vercel.app" className="kicker fixed bottom-4 left-4 z-30 hidden bg-jet px-3 py-2 text-bone md:block hover:underline">
        Démo · site réalisé par Théo
      </a>
    </>
  );
}
