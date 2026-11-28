import Link from "next/link";
import { ExternalLink, Newspaper, Phone, Users } from "lucide-react";
import { site, telLink, whatsappLink } from "@/config/site";
import { homeCars } from "@/data/cars";
import { cities, cityPath } from "@/data/cities";
import { features, press, whyGrid } from "@/data/content";
import { img, type PhotoKey } from "@/data/images";
import Photo from "@/components/shared/Photo";
import { SectionTitle } from "@/components/shared/Blocks";
import { Icon, PlayStoreIcon, WhatsAppIcon } from "@/components/shared/Icons";
import { CarIcon } from "@/components/shared/CarIcons";

/* Fleet: MINI / SEDAN / SUV cards + icon row (no prices) */
export function FleetCards() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionTitle center kicker={site.company} title={site.tagline} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {homeCars.map((c) => (
            <article key={c.id} className="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(14,23,38,0.45)]">
              <div className="relative aspect-[16/10] overflow-hidden bg-soft">
                <Photo src={img(c.photo, 900)} alt={`${c.name} — ${c.model}`} className="h-full w-full transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl font-extrabold uppercase tracking-wide text-ink">{c.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{c.model}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-700">{c.blurb}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600"><Users className="h-4 w-4" /> {c.capacity} seats · AC</p>
                <a href={whatsappLink(`Hi, I want to book a ${c.name} cab. Please share the fare.`)} target="_blank" rel="noopener" className="btn-ink mt-5 w-full">
                  <WhatsAppIcon className="h-4 w-4" /> Book {c.name}
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-10 grid max-w-xl grid-cols-3 gap-4">
          {homeCars.map((c) => (
            <div key={c.id} className="flex flex-col items-center gap-2 rounded-2xl bg-soft py-4">
              <CarIcon kind={c.id as "mini" | "sedan" | "suv"} className="h-9 w-20 text-ink" />
              <span className="text-sm font-extrabold uppercase tracking-wider text-ink">{c.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3 features */
export function FeatureTrio() {
  return (
    <section className="bg-ink py-14">
      <div className="wrap grid gap-8 md:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="flex gap-5">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-taxi text-ink"><Icon name={f.icon} className="h-7 w-7" /></span>
            <div>
              <h3 className="text-lg font-bold text-white">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* Affordable & On-Time Cabs: 3 rows of [photo box, icon, icon] like the reference */
const boxPhotos: Record<string, PhotoKey> = { "Roundtrip Cabs": "heroGhat", "Oneway Drops": "heroHighway", "Local Rentals": "city" };

export function WhyGrid() {
  const rows = [whyGrid.slice(0, 3), whyGrid.slice(3, 6), whyGrid.slice(6, 9)];
  return (
    <section className="section">
      <div className="wrap">
        <SectionTitle center kicker="Why choose us" title="Affordable & On-Time Cabs" />
        <div className="mt-12 space-y-5">
          {rows.map(([big, ...small]) => (
            <div key={big.title} className="grid gap-5 md:grid-cols-[1.4fr_1fr_1fr]">
              <div className="relative overflow-hidden rounded-2xl">
                <Photo src={img(boxPhotos[big.title] ?? "road", 900)} alt={big.title} className="absolute inset-0 h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-r from-ink/85 to-ink/20" />
                <div className="relative flex min-h-[170px] flex-col justify-end p-6">
                  <h3 className="text-2xl font-extrabold text-white">{big.title}</h3>
                  <p className="mt-1 text-slate-200">{big.text}</p>
                </div>
              </div>
              {small.map((w) => (
                <div key={w.title} className="card flex flex-col justify-center p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-taxi-50 text-taxi-600"><Icon name={w.icon} className="h-6 w-6" /></span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{w.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{w.text}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Taxi & Car Rental Service in Most Popular Cities (link list) */
export function PopularCities() {
  return (
    <section className="section bg-soft">
      <div className="wrap">
        <SectionTitle center title="Taxi & Car Rental Service in Most Popular Cities" />
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3 lg:grid-cols-5">
          {cities.map((c) => (
            <Link key={c.slug} href={cityPath(c.name)} className="truncate rounded-lg px-2 py-2 text-[15px] text-slate-700 transition hover:bg-white hover:text-ink">
              <span className="mr-2 text-taxi-600">›</span>Cab Service in {c.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Featured In News — hidden until you add items in data/content.ts */
export function PressSection() {
  if (press.length === 0) return null;
  return (
    <section className="section">
      <div className="wrap">
        <SectionTitle center title="Featured In News" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {press.map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noopener" className="card p-6 transition hover:border-taxi">
              <Newspaper className="h-6 w-6 text-taxi-600" />
              <p className="mt-4 text-sm font-bold uppercase tracking-wider text-slate-500">{p.outlet}</p>
              <p className="mt-2 font-semibold text-ink">{p.title}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ink">Read more <ExternalLink className="h-4 w-4" /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Get The Booking App Now! */
export function AppDownload() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[2rem] bg-taxi px-6 py-12 sm:px-12">
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="title">Get The Booking App Now!</h2>
              <p className="mt-4 max-w-lg text-ink/75">Book your ride anytime, choose your vehicle and track your trip live. The driver confirms your fare on WhatsApp.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={site.apps.rider || whatsappLink()} target="_blank" rel="noopener" className="btn-ink !py-3.5">
                  <PlayStoreIcon className="h-5 w-5" /> <span className="text-left leading-tight"><span className="block text-[10px] font-medium opacity-75">GET IT ON</span>Google Play</span>
                </a>
                <a href={telLink} className="btn bg-white text-ink hover:bg-white/85"><Phone className="h-4 w-4" /> {site.phoneDisplay}</a>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="w-64 rounded-[2.2rem] border-[7px] border-ink bg-white p-3 shadow-2xl">
                <div className="flex items-center justify-between rounded-xl bg-ink px-3 py-2.5 text-white">
                  <span className="text-sm font-bold">{site.shortName} Cab</span>
                  <span className="h-2 w-2 rounded-full bg-taxi" />
                </div>
                <div className="relative mt-2 h-28 overflow-hidden rounded-xl">
                  <Photo src={img("city", 500)} alt="" className="h-full w-full" />
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="rounded-lg border border-line px-3 py-2 text-xs text-slate-500">📍 Pickup city</div>
                  <div className="rounded-lg border border-line px-3 py-2 text-xs text-slate-500">🏁 Drop city</div>
                  <div className="rounded-lg bg-taxi px-3 py-2 text-center text-xs font-bold text-ink">Book Now</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
