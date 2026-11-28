import Link from "next/link";
import { ChevronDown, ChevronRight, CircleCheck, Phone } from "lucide-react";
import { site, telLink, whatsappLink } from "@/config/site";
import { img, alt as altOf, type PhotoKey } from "@/data/images";
import { cars, homeCars } from "@/data/cars";
import Photo from "./Photo";
import { PlayStoreIcon, WhatsAppIcon } from "./Icons";

/* Section heading */
export function SectionTitle({
  kicker, title, text, center = false, light = false,
}: { kicker?: string; title: string; text?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 className={`title ${kicker ? "mt-3" : ""} ${light ? "!text-white" : ""}`}>{title}</h2>
      {text && <p className={`mt-4 text-[17px] leading-relaxed ${light ? "text-slate-300" : "text-slate-600"}`}>{text}</p>}
    </div>
  );
}

/* Photo banner at the top of inner pages */
export function PageBanner({
  title, text, photo, crumbs = [], children,
}: { title: string; text?: string; photo: PhotoKey; crumbs?: { href?: string; label: string }[]; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <Photo src={img(photo, 1800)} alt={altOf(photo)} priority className="absolute inset-0 h-full w-full opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      <div className="wrap relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-slate-300">
          <Link href="/" className="hover:text-white">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5" />
              {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lg text-slate-200">{text}</p>}
        {children}
      </div>
    </section>
  );
}

/* Green tick list */
export function Ticks({ items, light = false }: { items: readonly string[]; light?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className={`flex gap-3 text-[15px] ${light ? "text-slate-200" : "text-slate-700"}`}>
          <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" /> {t}
        </li>
      ))}
    </ul>
  );
}

/* FAQ accordion + FAQ schema */
export function FAQ({ items, title = "Frequently Asked Questions" }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="section bg-soft" id="faq">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionTitle kicker="FAQ" title={title} text="Still have a question? Our team replies on WhatsApp within minutes." />
          <a href={whatsappLink("Hi, I have a question.")} target="_blank" rel="noopener" className="btn-wa mt-6">
            <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
          </a>
        </div>
        <div className="space-y-3 lg:col-span-8">
          {items.map((f, i) => (
            <details key={f.q} className="card group" open={i === 0}>
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-[16px] font-semibold text-ink">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />
    </section>
  );
}

/* "Visit our website, download the app or call" strip */
export function BookingStrip() {
  return (
    <section className="bg-taxi">
      <div className="wrap flex flex-col items-center justify-between gap-5 py-8 text-center md:flex-row md:text-left">
        <div>
          <p className="text-xl font-extrabold text-ink sm:text-2xl">Book your cab in under a minute</p>
          <p className="mt-1 text-ink/75">Book on our website, WhatsApp us, or call {site.phoneDisplay} — 24x7.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={telLink} className="btn-ink"><Phone className="h-4 w-4" /> Call now</a>
          <a href={whatsappLink()} target="_blank" rel="noopener" className="btn bg-white text-ink hover:bg-white/80">
            <WhatsAppIcon className="h-4 w-4 text-wa" /> WhatsApp
          </a>
          {site.apps.rider && (
            <a href={site.apps.rider} target="_blank" rel="noopener" className="btn bg-white text-ink hover:bg-white/80">
              <PlayStoreIcon className="h-4 w-4" /> Get the app
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

/* Numbered steps */
export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <li key={s.title} className="card p-6">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-taxi text-lg font-extrabold text-ink">{i + 1}</span>
          <h3 className="mt-4 font-bold text-ink">{s.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export const howToBookSteps = [
  { title: "Enter your city", text: "Choose one way or round trip and enter your pickup and drop city." },
  { title: "Choose your cab", text: "Pick Mini, Sedan, SUV, Innova, Crysta or Tempo Traveller." },
  { title: "Get fare on WhatsApp", text: "The driver shares and confirms the fare with you on WhatsApp." },
  { title: "Ride with confidence", text: "Driver details reach you before pickup. Pay by cash, UPI or card." },
];

/* Cab types table — capacity only, no prices */
export function CabTypesTable({ title = "Outstation cab types & capacity" }: { title?: string }) {
  return (
    <div className="card overflow-hidden">
      <div className="border-b border-line bg-soft px-5 py-4 font-bold text-ink">{title}</div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left">
          <thead className="border-b border-line">
            <tr className="text-xs font-bold uppercase tracking-wider text-slate-500">
              <th className="px-5 py-3">Cab</th><th className="px-5 py-3">Capacity</th><th className="px-5 py-3">Ideal for</th><th className="w-36 px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {cars.map((c) => (
              <tr key={c.id} className="border-b border-line text-[15px] last:border-0">
                <td className="px-5 py-3.5 font-semibold text-ink">{c.model}</td>
                <td className="px-5 py-3.5 text-slate-700">{c.capacity}</td>
                <td className="px-5 py-3.5 text-slate-700">{c.idealFor}</td>
                <td className="px-5 py-3">
                  <a href={whatsappLink(`Hi, I want to book a ${c.model}. Please share the fare.`)} target="_blank" rel="noopener" className="btn-wa w-full !px-3 !py-2 text-[13px]">
                    <WhatsAppIcon className="h-4 w-4" /> Get fare
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-line bg-soft px-5 py-3 text-xs text-slate-500">The fare for your trip is shared and confirmed by the driver on WhatsApp.</p>
    </div>
  );
}

/* Small fleet strip used on route and city pages */
export function FleetStrip() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {homeCars.map((c) => (
        <div key={c.id} className="card flex items-center gap-4 overflow-hidden p-3">
          <Photo src={img(c.photo, 400)} alt={c.model} className="h-20 w-28 shrink-0 rounded-xl" />
          <div>
            <p className="font-extrabold uppercase tracking-wide text-ink">{c.name}</p>
            <p className="text-sm leading-snug text-slate-600">{c.blurb}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* App download steps + benefits */
export function AppSteps({ steps }: { steps: string[] }) {
  return (
    <div className="grid items-center gap-10 rounded-3xl bg-ink p-8 sm:p-10 lg:grid-cols-2">
      <div>
        <p className="kicker">Download the app</p>
        <h2 className="title mt-3 !text-white">Book with the {site.shortName} app</h2>
        <ol className="mt-6 space-y-3">
          {steps.map((s, i) => (
            <li key={s} className="flex gap-3 text-slate-200">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-taxi text-sm font-bold text-ink">{i + 1}</span>{s}
            </li>
          ))}
        </ol>
      </div>
      <div className="space-y-3">
        {["Book anytime, anywhere", "Choose the vehicle you like", "Fare confirmed on WhatsApp — no surprises", "Safe rides with verified drivers", "Real-time trip tracking"].map((b) => (
          <div key={b} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 text-white"><CircleCheck className="h-5 w-5 text-taxi" /> {b}</div>
        ))}
        <a href={site.apps.rider || whatsappLink()} target="_blank" rel="noopener" className="btn-taxi mt-2"><PlayStoreIcon className="h-4 w-4" /> {site.apps.rider ? "Get it on Google Play" : "Book on WhatsApp"}</a>
      </div>
    </div>
  );
}
