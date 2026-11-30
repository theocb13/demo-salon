import Image from "next/image";
import Header from "@/components/Header";
import Booking from "@/components/Booking";
import OpenStatus from "@/components/OpenStatus";
import { categories, openingHours, photos, salon } from "@/lib/data";
import { fmtTime } from "@/lib/format";

function Duration({ min }: { min: number }) {
  if (min < 60) return <>{min} min</>;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return <>{m ? `${h} h ${m}` : `${h} h`}</>;
}

const promises = [
  { title: "Diagnostic offert", text: "On prend le temps d'écouter vos envies et d'analyser vos cheveux avant chaque prestation." },
  { title: "Produits responsables", text: "Soins vegan et sans sulfates, sélectionnés pour respecter la fibre et le cuir chevelu." },
  { title: "Réservation 24 h/24", text: "Choisissez votre créneau en ligne en moins d'une minute, même le dimanche soir." },
];

const gallery = [photos.coiffage, photos.espace, photos.rasoir, photos.fauteuil];

export default function Home() {
  return (
    <>
      <div className="bg-ink px-5 py-2.5 text-center text-sm text-cream">
        Site de démonstration réalisé par <a href="https://exemple.fr" className="font-semibold underline underline-offset-2">Théo.dev</a> · entreprise fictive
      </div>

      <Header />

      <main id="top">
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <Image src={photos.interieur.src} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-ink/55" aria-hidden="true" />
          <div className="mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end gap-7 px-5 pt-32 pb-16 text-cream md:px-8 md:pb-24">
            <OpenStatus tone="dark" />
            <p className="text-sm font-semibold tracking-[0.16em] uppercase">{salon.tagline} · {salon.city}</p>
            <h1 className="max-w-3xl font-display text-5xl leading-[1.04] font-semibold tracking-tight md:text-7xl">
              Des coupes qui vous ressemblent.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-cream/90 md:text-xl">
              Coupe, couleur et soins dans un salon calme du centre-ville. Réservez votre créneau en ligne en moins d&apos;une minute.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#reserver" className="rounded-full bg-clay px-7 py-4 font-semibold text-white transition-colors hover:bg-clay-dark">
                Réserver en ligne
              </a>
              <a href={salon.phoneHref} className="rounded-full bg-cream px-7 py-4 font-semibold text-ink hover:bg-sand">
                Appeler le salon
              </a>
            </div>
          </div>
        </section>

        {/* Engagements */}
        <section aria-label="Nos engagements" className="border-b border-ink/10 bg-sand/60">
          <ul className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3 md:px-8">
            {promises.map((p) => (
              <li key={p.title} className="flex flex-col gap-2">
                <p className="font-display text-2xl font-semibold">{p.title}</p>
                <p className="leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Prestations */}
        <section id="prestations" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="mb-12 flex max-w-2xl flex-col gap-3">
            <p className="text-sm font-semibold tracking-[0.14em] text-clay uppercase">Prestations & tarifs</p>
            <h2 className="font-display text-4xl font-semibold tracking-tight md:text-6xl">Des prix clairs, sans surprise.</h2>
            <p className="text-lg text-muted">Tous nos tarifs incluent shampoing et diagnostic. Cheveux longs : +8 €.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {categories.map((cat) => {
              const ph = photos[cat.photo];
              return (
                <article key={cat.id} className="flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white">
                  <div className="relative aspect-[16/9] bg-sand">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
                    <h3 className="font-display text-3xl font-semibold">{cat.label}</h3>
                    <p className="text-[15px] leading-relaxed text-muted">{cat.intro}</p>
                    <ul className="mt-auto divide-y divide-ink/10 border-t border-ink/10">
                      {cat.services.map((s) => (
                        <li key={s.id} className="flex items-baseline justify-between gap-6 py-3">
                          <span>
                            <span className="block font-medium">{s.name}</span>
                            <span className="text-sm text-muted">
                              <Duration min={s.duration} />
                              {s.note && <> · {s.note}</>}
                            </span>
                          </span>
                          <span className="font-display text-xl font-semibold whitespace-nowrap">{s.price} €</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* L'esprit du salon */}
        <section id="salon" className="bg-ink text-cream">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted">
              <Image src={photos.coiffage.src} alt={photos.coiffage.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-6">
              <p className="text-sm font-semibold tracking-[0.14em] text-sand uppercase">L&apos;esprit du salon</p>
              <h2 className="font-display text-4xl font-semibold tracking-tight md:text-6xl">Prendre le temps, pour un résultat qui dure.</h2>
              <p className="text-lg leading-relaxed text-cream/85">
                Chez nous, pas de rendez-vous à la chaîne. Chaque prestation commence par un vrai échange : votre style de vie, le temps que vous voulez consacrer à vos cheveux, l&apos;effet recherché.
              </p>
              <p className="text-lg leading-relaxed text-cream/85">
                Vous repartez avec une coupe facile à vivre et les conseils pour la garder belle jusqu&apos;à la prochaine visite.
              </p>
              <a href="#reserver" className="mt-2 self-start rounded-full border border-cream/40 px-6 py-3 font-semibold hover:bg-cream hover:text-ink">
                Prendre rendez-vous
              </a>
            </div>
          </div>
        </section>

        {/* Réservation */}
        <section id="reserver" className="bg-sand/60">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <div className="mb-10 flex max-w-2xl flex-col gap-3">
              <p className="text-sm font-semibold tracking-[0.14em] text-clay uppercase">Réservation</p>
              <h2 className="font-display text-4xl font-semibold tracking-tight md:text-6xl">Votre créneau en 4 clics.</h2>
              <p className="text-lg text-muted">Choisissez votre prestation, le jour et l&apos;heure. Vous recevez une confirmation par SMS.</p>
            </div>
            <Booking />
          </div>
        </section>

        {/* Galerie */}
        <section id="galerie" aria-labelledby="galerie-titre" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <h2 id="galerie-titre" className="mb-10 font-display text-4xl font-semibold tracking-tight md:text-6xl">Bienvenue au salon.</h2>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((g, i) => (
              <li key={g.src} className={`relative overflow-hidden rounded-3xl bg-sand ${i === 0 ? "col-span-2 row-span-2 aspect-square" : i === 3 ? "col-span-2 aspect-[2/1]" : "aspect-square"}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 hover:scale-105" />
              </li>
            ))}
          </ul>
        </section>

        {/* Infos pratiques */}
        <section id="infos" className="border-t border-ink/10 bg-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
            <div className="flex flex-col gap-6">
              <p className="text-sm font-semibold tracking-[0.14em] text-clay uppercase">Infos pratiques</p>
              <h2 className="font-display text-4xl font-semibold tracking-tight md:text-6xl">Venir au salon.</h2>
              <div><OpenStatus /></div>
              <address className="flex flex-col gap-2 text-lg not-italic">
                <span>{salon.address}</span>
                <a href={salon.phoneHref} className="font-semibold hover:text-clay">{salon.phone}</a>
                <a href={`mailto:${salon.email}`} className="hover:text-clay">{salon.email}</a>
              </address>
              <p className="text-muted">Parking public à 2 minutes à pied. Salon accessible aux personnes à mobilité réduite.</p>
            </div>
            <div className="rounded-3xl bg-cream p-6 md:p-8">
              <h3 className="mb-4 font-display text-3xl font-semibold">Horaires</h3>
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
          </div>
        </section>
      </main>

      <footer className="bg-ink text-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-2">
              <p className="font-display text-3xl font-semibold">{salon.name}</p>
              <p className="text-sm text-cream/70">Entreprise fictive · site de démonstration</p>
            </div>
            <p className="text-sm text-cream/70">
              Conception et développement : <a href="https://exemple.fr" className="font-semibold text-cream underline underline-offset-2">Théo.dev</a>
            </p>
          </div>
          <p className="border-t border-cream/15 pt-6 text-xs leading-relaxed text-cream/60">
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
    </>
  );
}
