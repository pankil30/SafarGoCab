import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BookingStrip, PageBanner } from "@/components/shared/Blocks";
import { originCities, routesFrom } from "@/data/routes";
import { cityPath } from "@/data/cities";

export const metadata: Metadata = { title: "Most Popular Routes", description: "All popular one-way and round-trip taxi routes grouped by city." };

export default function MostPopularRoutes() {
  return (
    <>
      <PageBanner photo="heroHighway" title="Most Popular Routes" text="Pick a route to see distance and travel time, and book your cab." crumbs={[{ label: "Most popular routes" }]} />
      <section className="section">
        <div className="wrap">
          {/* quick jump */}
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
            {originCities.map((c) => (
              <a key={c} href={`#${c.toLowerCase()}`} className="shrink-0 rounded-full border border-line px-4 py-2 text-sm font-semibold text-slate-600 hover:border-ink hover:text-ink">{c}</a>
            ))}
          </div>
          <div className="mt-10 space-y-12">
            {originCities.map((city) => (
              <div key={city} id={city.toLowerCase()} className="scroll-mt-28">
                <div className="flex items-end justify-between gap-4 border-b border-line pb-3">
                  <h2 className="text-2xl font-extrabold text-ink">Taxi in {city}</h2>
                  <Link href={cityPath(city)} className="text-sm font-semibold text-ink underline decoration-taxi decoration-2 underline-offset-4">Cab service in {city}</Link>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {routesFrom(city).map((r) => (
                    <Link key={r.slug} href={`/${r.slug}`} className="group flex items-center justify-between rounded-xl border border-line px-4 py-3.5 transition hover:border-taxi hover:bg-taxi-50">
                      <span><span className="block text-[15px] font-semibold text-ink">{r.from} To {r.to} Taxi</span><span className="text-xs text-slate-500">{r.km} km · {r.hours}</span></span>
                      <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-ink" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <BookingStrip />
    </>
  );
}
