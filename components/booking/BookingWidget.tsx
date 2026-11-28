"use client";

import { useState } from "react";
import { ArrowRight, MapPin, Navigation, Phone } from "lucide-react";
import { site, telLink, whatsappLink } from "@/config/site";
import { placeSuggestions } from "@/data/cities";
import { WhatsAppIcon } from "@/components/shared/Icons";

type Trip = "oneway" | "roundtrip";

/**
 * "Book Cab Anywhere in India" — same flow as the reference site:
 * the customer enters the pickup city (and drop city) and gets fare details on WhatsApp.
 * No prices are shown on the website; the driver/team confirms the fare on WhatsApp.
 *
 * layout="bar"  → wide horizontal bar (home page, under the hero slider)
 * layout="card" → compact card (route, city and service pages)
 */
export default function BookingWidget({
  from: f = "", to: t = "", trip: tr = "oneway", layout = "card",
}: { from?: string; to?: string; trip?: Trip; layout?: "bar" | "card" }) {
  const [trip, setTrip] = useState<Trip>(tr);
  const [from, setFrom] = useState(f);
  const [to, setTo] = useState(t);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!from.trim()) return setError("Please enter your pickup city.");
    setError("");
    const msg = [
      `Hi ${site.name}, I want to book a cab.`,
      `Trip: ${trip === "oneway" ? "One Way" : "Round Trip"}`,
      `Pickup city: ${from}`,
      to.trim() ? `Drop city: ${to}` : "",
      "Please share the fare details.",
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener");
  }

  const toggle = (
    <div className="inline-flex rounded-full bg-soft p-1" role="tablist">
      {(["oneway", "roundtrip"] as const).map((id) => (
        <button key={id} type="button" role="tab" aria-selected={trip === id} onClick={() => setTrip(id)}
          className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition ${trip === id ? "bg-ink text-white" : "text-slate-600 hover:text-ink"}`}>
          {id === "oneway" ? "One Way" : "Round Trip"}
        </button>
      ))}
    </div>
  );

  const fields = (
    <>
      <datalist id="city-list">{placeSuggestions.map((p) => <option key={p} value={p} />)}</datalist>
      <CityInput label="Pickup city" icon={<Navigation className="h-4 w-4 text-emerald-600" />} value={from} onChange={setFrom} placeholder="Enter pickup city" />
      <CityInput label="Drop city" icon={<MapPin className="h-4 w-4 text-rose-500" />} value={to} onChange={setTo} placeholder="Enter drop city (optional)" />
    </>
  );

  const submitBtn = (
    <button type="submit" className="btn-taxi !rounded-xl !px-6 !py-4 text-[15px]">
      Get Started <ArrowRight className="h-4 w-4" />
    </button>
  );

  if (layout === "bar") {
    return (
      <form onSubmit={submit} noValidate className="rounded-2xl bg-white p-5 shadow-[0_30px_70px_-30px_rgba(14,23,38,0.5)] ring-1 ring-black/5 sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-extrabold text-ink sm:text-2xl">Book Cab Anywhere in India</h2>
            <p className="text-sm text-slate-500">Enter pickup city & get fare details instantly on WhatsApp.</p>
          </div>
          {toggle}
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-[1fr_1fr_auto]">
          {fields}
          {submitBtn}
        </div>
        {error && <p role="alert" className="mt-3 text-sm font-medium text-rose-600">{error}</p>}
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span>Service available in {site.stats.cities} cities across India</span>
          <a href={telLink} className="flex items-center gap-1 font-semibold text-ink hover:text-taxi-600"><Phone className="h-3.5 w-3.5" /> {site.phoneDisplay}</a>
        </p>
      </form>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-2xl bg-white p-5 shadow-[0_30px_70px_-30px_rgba(14,23,38,0.5)] ring-1 ring-black/5 sm:p-6">
      <h2 className="text-lg font-extrabold text-ink">Book Cab Anywhere in India</h2>
      <p className="text-sm text-slate-500">Enter pickup city & get fare details instantly on WhatsApp.</p>
      <div className="mt-4">{toggle}</div>
      <div className="mt-4 space-y-3">{fields}</div>
      {error && <p role="alert" className="mt-3 text-sm font-medium text-rose-600">{error}</p>}
      <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
        <button type="submit" className="btn-taxi !py-3.5 text-[15px]">Get Started <ArrowRight className="h-4 w-4" /></button>
        <a href={whatsappLink()} target="_blank" rel="noopener" aria-label="WhatsApp" className="btn-wa !px-4"><WhatsAppIcon className="h-5 w-5" /></a>
      </div>
      <p className="mt-3 text-center text-xs text-slate-500">Or call <a href={telLink} className="font-semibold text-ink">{site.phoneDisplay}</a> — 24x7</p>
    </form>
  );
}

function CityInput({ label, icon, value, onChange, placeholder }:
  { label: string; icon: React.ReactNode; value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="flex items-center gap-3 rounded-xl border border-line bg-white px-3.5 py-2 transition focus-within:border-taxi focus-within:ring-4 focus-within:ring-taxi/25">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-soft">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">{label}</span>
        <input list="city-list" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
          className="w-full bg-transparent text-[15px] font-semibold text-ink outline-none placeholder:font-normal placeholder:text-slate-400" />
      </span>
    </label>
  );
}
