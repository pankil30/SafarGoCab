import Link from "next/link";
import { ArrowRight, Clock, CreditCard, MapPin, MonitorSmartphone, Route as RouteIcon, UserCheck, CarFront } from "lucide-react";
import BookingWidget from "@/components/booking/BookingWidget";
import {
  AppSteps, BookingStrip, CabTypesTable, FAQ, FleetStrip, howToBookSteps, PageBanner, SectionTitle, Steps, Ticks,
} from "@/components/shared/Blocks";
import { appSteps, whyChoose } from "@/data/content";
import { cityPath, getCity } from "@/data/cities";
import { routes, routesFrom, type CabRoute } from "@/data/routes";
import { site } from "@/config/site";

const highlights = [
  { I: MonitorSmartphone, t: "Online booking system", d: "Book in a minute on web, app or WhatsApp." },
  { I: UserCheck, t: "Experienced drivers", d: "Verified drivers who know the route." },
  { I: CarFront, t: "Large vehicle selection", d: "Hatchback to Tempo Traveller." },
  { I: CreditCard, t: "Secure payment", d: "UPI, cards, wallets or cash." },
];

export function routeFaqs(r: CabRoute) {
  return [
    { q: "How can I reserve a rental car?", a: `Reserve through our app, the website or by calling ${site.phoneDisplay}.` },
    { q: `How do I book a ${r.from} to ${r.to} cab?`, a: `Enter ${r.from} as pickup and ${r.to} as drop in the form on this page and tap "Get Started". You'll get the fare details on WhatsApp.` },
    { q: "Which types of cabs are available?", a: "Hatchbacks, sedans, SUVs, Innova, Innova Crysta, premium sedans and Tempo Travellers." },
    { q: `How much does a ${r.from} to ${r.to} cab cost?`, a: "The fare depends on the vehicle, trip type and date. Send your trip details on WhatsApp and the driver will confirm the fare with you." },
    { q: "Is the trip safe?", a: "Yes. Drivers are verified, cabs are GPS-tracked and our support team is available 24/7 during your trip." },
    { q: "What if the cab breaks down on the way?", a: "We send a replacement vehicle as quickly as possible so your trip continues with minimum delay." },
    { q: "What types of trips do you offer?", a: "Outstation round trips (1 to 15 days), one-way rentals and airport transfers." },
    { q: `Do you have cabs from ${r.from} to other destinations?`, a: `Yes — see the list of routes from ${r.from} at the bottom of this page.` },
  ];
}

export default function RoutePage({ r }: { r: CabRoute }) {
  const dest = getCity(r.to);
  const related = routesFrom(r.from).filter((x) => x.slug !== r.slug);
  const back = routes.find((x) => x.from === r.to && x.to === r.from);

  return (
    <>
      <PageBanner
        photo={dest?.photo ?? "heroHighway"}
        title={`Book ${r.from} To ${r.to} Cab for One way & Round-Trip Rides`}
        crumbs={[{ href: "/most-popular-routes", label: "Routes" }, { label: `${r.from} to ${r.to}` }]}
      >
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="grid max-w-md grid-cols-2 gap-3">
              {[{ I: RouteIcon, l: "Distance", v: `~${r.km} km` }, { I: Clock, l: "Travel time", v: r.hours }].map(({ I, l, v }) => (
                <div key={l} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <I className="h-5 w-5 text-taxi" />
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-slate-300">{l}</p>
                  <p className="text-lg font-extrabold text-white">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 hidden sm:block">
              <Ticks light items={[`Doorstep pickup in ${r.from}`, "Fare confirmed by the driver on WhatsApp", "Verified drivers & GPS-tracked cabs", "24x7 support on call and WhatsApp"]} />
            </div>
          </div>
          <div className="lg:col-span-6 xl:col-span-5 xl:col-start-8">
            <BookingWidget from={r.from} to={r.to} />
          </div>
        </div>
      </PageBanner>

      <section className="section">
        <div className="wrap">
          <SectionTitle center kicker={site.company} title={site.tagline} />
          <div className="mt-10"><FleetStrip /></div>
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-10 lg:grid-cols-4">
            {highlights.map(({ I, t, d }) => (
              <div key={t} className="flex gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-taxi-50 text-taxi-600"><I className="h-5 w-5" /></span>
                <div><p className="font-bold text-ink">{t}</p><p className="text-sm text-slate-500">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionTitle title={`About ${r.from} to ${r.to} Trip`} />
            <div className="prose-cab mt-5">
              <p>{dest?.about ?? `${r.to} is a popular destination for travellers from ${r.from}.`}</p>
              <p>
                {site.name} provides one-way drops, round trips and airport taxi service between {r.from} and {r.to}, with doorstep pickup,
                clean AC cabs and experienced drivers — available 24x7.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="card p-6">
              <h3 className="text-lg font-bold text-ink">Why book with us?</h3>
              <div className="mt-4"><Ticks items={["Convenience — doorstep pickup and drop", "Affordability — honest fares, no hidden charges", "Professional, verified drivers", "Flexibility in stops and timings", "Available 24x7"]} /></div>
            </div>
          </div>
        </div>
      </section>

      {dest?.places && (
        <section className="section">
          <div className="wrap">
            <SectionTitle title={`Best places to visit in ${r.to}`} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {dest.places.map((p, i) => (
                <div key={p.name} className="card flex gap-4 p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-taxi">{i + 1}</span>
                  <div><p className="font-bold text-ink">{p.name}</p><p className="mt-1 text-sm text-slate-600">{p.text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section bg-soft">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7"><CabTypesTable /></div>
          <div className="lg:col-span-5">
            <div className="card p-6">
              <h3 className="text-lg font-bold text-ink">Distance from {r.from} to {r.to}</h3>
              <p className="mt-3 text-slate-700">The distance between {r.from} and {r.to} is about <b>{r.km} km</b>. By car it usually takes <b>{r.hours}</b>, depending on traffic and stops.</p>
              <div className="mt-5 flex items-center gap-3 rounded-xl bg-soft p-4">
                <MapPin className="h-5 w-5 text-emerald-600" /><span className="font-semibold text-ink">{r.from}</span>
                <span className="h-px flex-1 border-t-2 border-dashed border-slate-300" />
                <span className="font-semibold text-ink">{r.to}</span><MapPin className="h-5 w-5 text-rose-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap space-y-12">
          <div>
            <SectionTitle title={`How to book ${r.from} to ${r.to} cab`} />
            <div className="mt-8"><Steps items={howToBookSteps} /></div>
          </div>
          <AppSteps steps={appSteps} />
          <div className="card p-6 sm:p-8">
            <h3 className="text-xl font-bold text-ink">Why choose {site.name}?</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2"><Ticks items={whyChoose} /></div>
          </div>
        </div>
      </section>

      <FAQ items={routeFaqs(r)} title={`${r.from} to ${r.to} Cab FAQs`} />

      <section className="section">
        <div className="wrap">
          <SectionTitle title={`Cabs from ${r.from} to other destinations`} />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[...(back ? [back] : []), ...related].map((x) => (
              <Link key={x.slug} href={`/${x.slug}`} className="group flex items-center justify-between rounded-xl border border-line px-4 py-3.5 transition hover:border-taxi hover:bg-taxi-50">
                <span><span className="block text-[15px] font-semibold text-ink">{x.from} To {x.to} Taxi</span><span className="text-xs text-slate-500">{x.km} km</span></span>
                <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-ink" />
              </Link>
            ))}
          </div>
          {dest && <Link href={cityPath(r.to)} className="btn-line mt-6">Cab service in {r.to} <ArrowRight className="h-4 w-4" /></Link>}
        </div>
      </section>

      <BookingStrip />
    </>
  );
}
