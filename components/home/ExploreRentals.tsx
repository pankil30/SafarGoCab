"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Photo from "@/components/shared/Photo";

export type CityCard = { name: string; state: string; href: string; src: string; alt: string };

/** "Explore Rentals in" horizontal city carousel */
export default function ExploreRentals({ items }: { items: CityCard[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * (ref.current.clientWidth * 0.8), behavior: "smooth" });

  return (
    <section className="section bg-ink">
      <div className="wrap">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="kicker">Local & outstation</p>
            <h2 className="title mt-3 !text-white">Explore Rentals in</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => scroll(-1)} aria-label="Previous cities" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:bg-taxi hover:text-ink"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={() => scroll(1)} aria-label="Next cities" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:bg-taxi hover:text-ink"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
        <div ref={ref} className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2">
          {items.map((c) => (
            <Link key={c.name} href={c.href} className="group relative w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl sm:w-[46%] lg:w-[calc(25%-15px)]">
              <Photo src={c.src} alt={c.alt} className="aspect-[3/4] w-full transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-taxi">{c.state}</p>
                <p className="mt-1 text-2xl font-extrabold text-white">{c.name}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 group-hover:text-taxi">
                  Cab service in {c.name} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
