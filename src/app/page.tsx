import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Booking from "@/components/Booking";
import OpenStatus from "@/components/OpenStatus";
import ServiceMenu from "@/components/ServiceMenu";
import AccessMap from "@/components/AccessMap";
import { openingHours, photos, reviews, salon, team } from "@/lib/data";
import { fmtTime } from "@/lib/format";

const keywords = ["Coupe femme", "Balayage", "Coupe homme", "Barbe au rasoir", "Couleur végétale", "Soins profonds", "Chignons"];

const stats = [
  { value: `${salon.founded}`, label: "Ouverture du salon" },
  { value: "3", label: "Experts passionnés" },
  { value: "100 %", label: "Soins vegan & sans sulfates" },
  { value: "24 h/24", label: "Réservation en ligne" },
];

const gallery = [
  { ...photos.coiffage, cls: "col-span-2 row-span-2" },
  { ...photos.miroirs, cls: "" },
  { ...photos.brushing, cls: "" },
  { ...photos.espace, cls: "" },
  { ...photos.rasoir, cls: "" },
];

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

function Stars() {
  return (
    <span role="img" className="flex gap-0.5 text-clay" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
        </svg>
      ))}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <Header />

      <main id="top">
        {/* Héros */}
        <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-cream">
          <Image src={photos.interieur.src} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/25" aria-hidden="true" />
          <div className="mx-auto w-full max-w-7xl px-5 pt-28 pb-12 md:px-8 md:pt-36 md:pb-14">
            <div className="flex max-w-4xl flex-col gap-7">
              <div>
                <OpenStatus tone="dark" />
              </div>
              <h1 className="font-display text-[2.9rem] leading-[1.02] font-medium tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                L&apos;art de la coupe, <em className="font-normal text-[#f0c9a8]">le temps</em> de vous écouter.
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-cream/90 md:text-xl">
                Coupe, couleur et soins dans un salon intimiste du centre de Toulon. Un diagnostic offert à chaque visite, des produits respectueux, et votre créneau en moins d&apos;une minute.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#reserver" className="group inline-flex items-center gap-2 rounded-full bg-clay px-7 py-4 font-semibold text-white transition-colors hover:bg-clay-dark">
                  Réserver en ligne
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </a>
                <a href="#prestations" className="rounded-full border border-cream/40 px-7 py-4 font-semibold backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink">
                  Voir les tarifs
                </a>
              </div>
            </div>
            <dl className="mt-14 hidden grid-cols-4 gap-6 border-t border-cream/20 pt-6 text-sm md:grid">
              <div><dt className="text-cream/70">Diagnostic</dt><dd className="mt-1 font-semibold">Offert à chaque visite</dd></div>
              <div><dt className="text-cream/70">Produits</dt><dd className="mt-1 font-semibold">Vegan, sans sulfates</dd></div>
              <div><dt className="text-cream/70">Adresse</dt><dd className="mt-1 font-semibold">Centre-ville, {salon.city}</dd></div>
              <div><dt className="text-cream/70">Téléphone</dt><dd className="mt-1 font-semibold"><a href={salon.phoneHref} className="hover:underline">{salon.phone}</a></dd></div>
            </dl>
          </div>
        </section>

        {/* Bandeau défilant */}
        <div className="overflow-hidden border-y border-ink/10 bg-cream py-5" aria-hidden="true">
          <div className="marquee flex w-max gap-10 font-display text-2xl italic md:text-3xl">
            {[...keywords, ...keywords].map((k, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                {k}
                <span className="text-base text-clay not-italic">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Le salon */}
        <section id="salon" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="reveal flex flex-col gap-6">
              <p className="eyebrow text-clay">Le salon</p>
              <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">
                Pas de rendez-vous à la chaîne. <em className="text-clay">Juste vous.</em>
              </h2>
              <p className="text-lg leading-relaxed text-muted">
                Depuis {salon.founded}, Maison Sève reçoit dans un ancien atelier baigné de lumière, à deux pas du port. Chaque prestation commence par un vrai échange : votre style de vie, le temps que vous voulez consacrer à vos cheveux, l&apos;effet recherché.
              </p>
              <p className="text-lg leading-relaxed text-muted">
                Vous repartez avec une coupe facile à vivre, et les conseils pour la garder belle jusqu&apos;à la prochaine visite.
              </p>
              <a href="#equipe" className="mt-2 inline-flex items-center gap-2 self-start border-b border-ink pb-1 font-semibold hover:text-clay">
                Rencontrer l&apos;équipe <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="reveal relative pb-16 lg:pb-0">
              <div className="relative ml-auto aspect-[4/5] w-[78%] overflow-hidden rounded-[2rem] bg-sand">
                <Image src={photos.coiffage.src} alt={photos.coiffage.alt} fill sizes="(min-width: 1024px) 38vw, 78vw" className="object-cover" />
              </div>
              <div className="absolute bottom-0 left-0 aspect-square w-[46%] overflow-hidden rounded-[1.5rem] border-[6px] border-cream bg-sand shadow-xl lg:-bottom-10">
                <Image src={photos.fauteuil.src} alt={photos.fauteuil.alt} fill sizes="(min-width: 1024px) 22vw, 46vw" className="object-cover" />
              </div>
            </div>
          </div>

          <dl className="mt-24 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-ink/10 pt-12 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="reveal flex flex-col-reverse justify-end">
                <dt className="mt-2 text-muted">{s.label}</dt>
                <dd className="font-display text-4xl font-medium md:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Prestations */}
        <section id="prestations" className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
            <div className="reveal mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="flex max-w-2xl flex-col gap-4">
                <p className="eyebrow text-clay">Prestations & tarifs</p>
                <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">Des prix clairs, sans surprise.</h2>
              </div>
              <p className="max-w-sm text-lg text-muted">Le prix affiché est le prix payé. Paiement sur place, carte ou espèces.</p>
            </div>
            <ServiceMenu />
          </div>
        </section>

        {/* Équipe */}
        <section id="equipe" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="reveal mb-14 flex max-w-2xl flex-col gap-4">
            <p className="eyebrow text-clay">L&apos;équipe</p>
            <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">Trois passionnés, un même souci du détail.</h2>
          </div>
          <ul className="grid gap-10 md:grid-cols-3 md:gap-6">
            {team.map((m, i) => {
              const p = photos[m.photo];
              return (
                <li key={m.name} className={`reveal group ${i === 1 ? "md:mt-16" : ""}`}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-sand">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-3xl font-medium">{m.name}</h3>
                    <p className="text-sm font-semibold tracking-wide text-clay uppercase">{m.role}</p>
                  </div>
                  <p className="mt-2 leading-relaxed text-muted">{m.text}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Avis */}
        <section id="avis" className="bg-ink text-cream">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
            <div className="reveal mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="flex max-w-2xl flex-col gap-4">
                <p className="eyebrow text-[#f0c9a8]">Ils en parlent</p>
                <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">Ce que nos clients retiennent.</h2>
              </div>
              <p className="text-sm text-cream/60">Avis fictifs, rédigés pour la démonstration.</p>
            </div>
            <ul className="grid gap-6 md:grid-cols-3">
              {reviews.map((r) => (
                <li key={r.name} className="reveal flex flex-col gap-6 rounded-[2rem] border border-cream/15 bg-cream/[0.04] p-8">
                  <Stars />
                  <blockquote className="font-display text-xl leading-relaxed md:text-[1.35rem]">« {r.text} »</blockquote>
                  <p className="mt-auto flex items-center gap-3 border-t border-cream/15 pt-5">
                    <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-clay font-semibold">{r.name[0]}</span>
                    <span>
                      <span className="block font-semibold">{r.name}</span>
                      <span className="text-sm text-cream/60">{r.service}</span>
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Réservation */}
        <section id="reserver" className="bg-sand/70">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
            <div className="reveal mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="flex max-w-2xl flex-col gap-4">
                <p className="eyebrow text-clay">Réservation en ligne</p>
                <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">Votre créneau en 4 clics.</h2>
              </div>
              <p className="max-w-sm text-lg text-muted">
                Une question ? Appelez-nous au <a href={salon.phoneHref} className="font-semibold text-ink underline underline-offset-4">{salon.phone}</a>.
              </p>
            </div>
            <Booking />
          </div>
        </section>

        {/* Galerie */}
        <section aria-labelledby="galerie-titre" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="reveal mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 id="galerie-titre" className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">Bienvenue au salon.</h2>
            <p className="text-muted">Un lieu calme, lumineux, pensé pour prendre soin de vous.</p>
          </div>
          <ul className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[240px] md:grid-cols-4 md:gap-4">
            {gallery.map((g) => (
              <li key={g.src} className={`reveal relative overflow-hidden rounded-3xl bg-sand ${g.cls}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-105" />
              </li>
            ))}
          </ul>
        </section>

        {/* Infos pratiques */}
        <section id="infos" className="border-t border-ink/10 bg-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
            <div className="reveal flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <p className="eyebrow text-clay">Accès & horaires</p>
                <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">Venir au salon.</h2>
              </div>
              <AccessMap label={salon.address} landmarks={["Maison Sève", "Port de Toulon"]} />
              <ul className="grid gap-4 text-[15px] text-muted sm:grid-cols-3">
                <li><strong className="block text-ink">En voiture</strong>Parking public à 2 min à pied.</li>
                <li><strong className="block text-ink">En bus</strong>Arrêt « Centre » à 150 m.</li>
                <li><strong className="block text-ink">Accessibilité</strong>Salon de plain-pied, accessible PMR.</li>
              </ul>
            </div>
            <div className="reveal flex flex-col gap-6 lg:pt-28">
              <OpenStatus />
              <div className="rounded-[2rem] bg-cream p-6 md:p-8">
                <h3 className="mb-4 font-display text-3xl font-medium">Horaires</h3>
                <table className="w-full text-[15px]">
                  <caption className="sr-only">Horaires d&apos;ouverture</caption>
                  <tbody className="divide-y divide-ink/10">
                    {openingHours.map((o) => (
                      <tr key={o.day}>
                        <th scope="row" className="py-3 text-left font-medium">{o.day}</th>
                        <td className={`py-3 text-right ${o.hours ? "" : "text-muted"}`}>
                          {o.hours ? `${fmtTime(o.hours[0])} – ${fmtTime(o.hours[1])}` : "Fermé"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <address className="flex flex-col gap-1 text-lg not-italic">
                <span>{salon.address}</span>
                <a href={salon.phoneHref} className="font-semibold hover:text-clay">{salon.phone}</a>
                <a href={`mailto:${salon.email}`} className="hover:text-clay">{salon.email}</a>
              </address>
            </div>
          </div>
        </section>

        {/* Appel final */}
        <section className="relative isolate overflow-hidden bg-clay text-white">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-center md:px-8">
            <div className="flex max-w-2xl flex-col gap-3">
              <h2 className="font-display text-4xl leading-tight font-medium md:text-5xl">Envie de changement ?</h2>
              <p className="text-lg text-white/85">Offrez-vous un moment au salon, ou offrez-le : cartes cadeaux disponibles sur place.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#reserver" className="rounded-full bg-white px-7 py-4 font-semibold text-ink transition-colors hover:bg-cream">Réserver maintenant</a>
              <a href={salon.phoneHref} className="rounded-full border border-white/50 px-7 py-4 font-semibold hover:bg-white/10">{salon.phone}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-cream">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 pb-10 md:grid-cols-2 md:px-8 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <p className="font-display text-3xl font-medium">{salon.name}</p>
            <p className="max-w-xs text-cream/70">Coiffure, couleur et soins dans le centre de {salon.city}. Diagnostic offert, produits responsables.</p>
            <div role="group" className="flex gap-3" aria-label="Réseaux sociaux (démo)">
              {[
                { n: "Instagram", d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01" },
                { n: "Facebook", d: "M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v3.5H9V21h3.5v-8.5h2.7l.5-3.5h-3.2V6.8c0-.5.4-.8.8-.8H15Z" },
              ].map((s) => (
                <span key={s.n} title={`${s.n} (démo)`} className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/80">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={s.d} /></svg>
                  <span className="sr-only">{s.n} (démo)</span>
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-cream/60 uppercase">Le salon</p>
            <ul className="flex flex-col gap-2.5">
              <li><a href="#prestations" className="hover:text-[#f0c9a8]">Prestations & tarifs</a></li>
              <li><a href="#equipe" className="hover:text-[#f0c9a8]">L&apos;équipe</a></li>
              <li><a href="#avis" className="hover:text-[#f0c9a8]">Avis clients</a></li>
              <li><a href="#reserver" className="hover:text-[#f0c9a8]">Réserver</a></li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-cream/60 uppercase">Horaires</p>
            <ul className="flex flex-col gap-2.5 text-cream/85">
              <li>Mar – mer : 9 h – 19 h</li>
              <li>Jeu – ven : 9 h – 20 h</li>
              <li>Samedi : 8 h 30 – 17 h</li>
              <li className="text-cream/60">Dim – lun : fermé</li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-cream/60 uppercase">Contact</p>
            <address className="flex flex-col gap-2.5 text-cream/85 not-italic">
              <span>{salon.address}</span>
              <a href={salon.phoneHref} className="hover:text-[#f0c9a8]">{salon.phone}</a>
              <a href={`mailto:${salon.email}`} className="hover:text-[#f0c9a8]">{salon.email}</a>
            </address>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-4 border-t border-cream/15 py-8 text-sm text-cream/70 md:flex-row md:items-center md:justify-between">
            <p>
              <strong className="font-semibold text-cream">Site de démonstration réalisé par Théo</strong>, développeur web freelance. Maison Sève est une entreprise fictive : adresse, téléphone et avis sont inventés.
            </p>
            <Link href="/mentions-legales" className="shrink-0 underline underline-offset-4 hover:text-cream">Mentions légales</Link>
          </div>
          <p className="pb-10 text-xs leading-relaxed text-cream/60">
            Photos : Unsplash —{" "}
            {Object.values(photos).map((p, i, arr) => (
              <span key={p.page}>
                <a href={p.page} className="underline underline-offset-2 hover:text-cream">{p.credit}</a>
                {i < arr.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </footer>

      {/* Badge démo */}
      <p className="fixed bottom-4 left-4 z-30 rounded-full bg-ink/90 px-3.5 py-2 text-xs font-medium text-cream shadow-lg backdrop-blur">
        Démo · site réalisé par <strong>Théo</strong>
      </p>
    </>
  );
}
