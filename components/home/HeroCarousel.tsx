"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Photo from "@/components/shared/Photo";

export type Slide = { src: string; alt: string };

/** Full-width 3-photo slider with the "Ride With Confidence" heading (as on the reference site) */
export default function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides.length]);
  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);

  return (
    <section className="relative h-[460px] overflow-hidden bg-ink sm:h-[540px] lg:h-[600px]">
      {slides.map((s, n) => (
        <div key={s.src} aria-hidden={n !== i} className={`absolute inset-0 transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`}>
          <Photo src={s.src} alt={s.alt} priority={n === 0} className="h-full w-full" />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/45 to-ink/80" />

      <div className="wrap relative flex h-full flex-col items-center justify-center pb-16 text-center">
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl">
          Ride With Confidence, <span className="text-taxi">Anywhere Anytime</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-100 sm:text-xl">
          Easy and comfortable taxi service to travel to any destination — local, outstation, one-way and round trips.
        </p>
      </div>

      <button onClick={() => go(-1)} aria-label="Previous slide" className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-ink sm:grid"><ChevronLeft className="h-5 w-5" /></button>
      <button onClick={() => go(1)} aria-label="Next slide" className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-ink sm:grid"><ChevronRight className="h-5 w-5" /></button>
      <div className="absolute bottom-24 left-1/2 flex -translate-x-1/2 gap-2 sm:bottom-28">
        {slides.map((_, n) => (
          <button key={n} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} className={`h-2 rounded-full transition-all ${n === i ? "w-8 bg-taxi" : "w-2 bg-white/60"}`} />
        ))}
      </div>
    </section>
  );
}
