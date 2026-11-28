import Link from "next/link";
import { ArrowRight, CarFront, CreditCard, MonitorSmartphone, UserCheck, MapPin } from "lucide-react";
import BookingWidget from "@/components/booking/BookingWidget";
import {
  AppSteps, BookingStrip, CabTypesTable, FAQ, FleetStrip, PageBanner, SectionTitle, Ticks,
} from "@/components/shared/Blocks";
import { appSteps, needs, rentalPerks, whyChoose } from "@/data/content";
import type { City } from "@/data/cities";
import { routes } from "@/data/routes";
import { site } from "@/config/site";

const riding = [
  { I: MonitorSmartphone, t: "Online booking", d: "Book anytime on web, app or WhatsApp." },
  { I: UserCheck, t: "Professional drivers", d: "Experienced, verified and courteous." },
  { I: CarFront, t: "Large vehicle selection", d: "Mini, Sedan, SUV, Innova, Crysta, Tempo." },
  { I: CreditCard, t: "Secure payments", d: "UPI, cards, net banking, wallets or cash." },
];

export default function CityPage({ c }: { c: City }) {
  const from = routes.filter((r) => r.from === c.name);
  const to = routes.filter((r) => r.to === c.name);
  const faqs = [
    { q: `Why book a cab in ${c.name} with ${site.name}?`, a: "Safety, comfort, experienced drivers and honest fares with 24x7 support." },
    { q: `How do I book a taxi in ${c.name}?`, a: `Use the form on this page, our app, WhatsApp, or call ${site.phoneDisplay}.` },
    { q: "Which vehicle types are available?", a: "Hatchbacks, sedans, SUVs, Innova, Innova Crysta, premium sedans and Tempo Travellers." },
    { q: "How is the fare decided?", a: "Share your trip on WhatsApp and the driver confirms the fare with you before the ride." },
    { q: "Is ID proof required?", a: "It is not mandatory, but we recommend carrying a valid ID while travelling." },
    { q: "What payment options do you accept?", a: "Debit/credit cards, net banking, mobile wallets, UPI and cash." },
  ];

  return (
    <>
      <PageBanner photo={c.photo ?? "city"} title={`Cab Service In ${c.name}`}
        text={`Reliable, affordable and safe taxi & car rental service in ${c.name}, ${c.state} — 24x7.`}
        crumbs={[{ label: `Cab service in ${c.name}` }]}>
        <div className="mt-8 max-w-md"><BookingWidget from={c.name} /></div>
      </PageBanner>

      <section className="section">
        <div className="wrap">
          <SectionTitle center kicker={site.company} title={site.tagline} />
          <div className="mt-10"><FleetStrip /></div>
          <p className="kicker mt-12">Riding with {site.name}</p>
          <div className="mt-5 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {riding.map(({ I, t, d }) => (
              <div key={t} className="flex gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-taxi-50 text-taxi-600"><I className="h-5 w-5" /></span>
                <div><p className="font-bold text-ink">{t}</p><p className="text-sm text-slate-500">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="wrap">
          <SectionTitle title={`Cab Service in ${c.name} at Affordable Rates`} />
          <div className="prose-cab mt-5 max-w-4xl">
            <p>{c.about ?? `${c.name} in ${c.state} is well connected by road, and ${site.name} offers reliable local and outstation cabs here round the clock.`}</p>
            <p>Whether you need a quick airport drop, a day of local sightseeing or a long outstation trip, {site.name} gets you a clean AC car with a verified driver.</p>
          </div>
        </div>
      </section>

      {c.places && (
        <section className="section">
          <div className="wrap">
            <SectionTitle title={`Best places to visit near ${c.name}`} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.places.map((p) => (
                <div key={p.name} className="card p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-bold text-ink">{p.name}</p>
                    {p.km !== undefined && p.km > 0 && <span className="shrink-0 rounded-md bg-taxi-50 px-2 py-0.5 text-xs font-bold text-taxi-600">{p.km} km</span>}
                  </div>
                  <p className="mt-1.5 text-sm text-slate-600">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section bg-soft">
        <div className="wrap">
          <AppSteps steps={appSteps} />
        </div>
      </section>

      <section className="section">
        <div className="wrap space-y-12">
          <div>
            <SectionTitle title={`Best cab services in ${c.name} for your needs`} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {needs.map((n) => (
                <div key={n.title} className="card p-5"><p className="font-bold text-ink">{n.title}</p><p className="mt-1.5 text-sm text-slate-600">{n.text}</p></div>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle title={`Car rental with driver in ${c.name}`} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rentalPerks.map((n) => (
                <div key={n.title} className="card flex gap-3 p-5">
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-taxi" />
                  <div><p className="font-bold text-ink">{n.title}</p><p className="mt-1 text-sm text-slate-600">{n.text}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7"><CabTypesTable title={`Cabs available in ${c.name}`} /></div>
            <div className="lg:col-span-5">
              <div className="card p-6">
                <h3 className="text-lg font-bold text-ink">Why choose us?</h3>
                <div className="mt-4"><Ticks items={whyChoose} /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQ items={faqs} />

      {(from.length > 0 || to.length > 0) && (
        <section className="section">
          <div className="wrap">
            <SectionTitle title={from.length ? `Destinations from ${c.name}` : `Cabs to ${c.name}`} />
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {(from.length ? from : to).map((x) => (
                <Link key={x.slug} href={`/${x.slug}`} className="group flex items-center justify-between rounded-xl border border-line px-4 py-3.5 transition hover:border-taxi hover:bg-taxi-50">
                  <span className="flex items-center gap-2 text-[15px] font-semibold text-ink"><MapPin className="h-4 w-4 text-taxi-600" />{x.from} To {x.to}</span>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-ink" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <BookingStrip />
    </>
  );
}
