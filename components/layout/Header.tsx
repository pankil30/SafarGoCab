"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CarTaxiFront, ChevronDown, Menu, Phone, X } from "lucide-react";
import { site, telLink, whatsappLink } from "@/config/site";
import { menuCities, routesFrom } from "@/data/routes";
import { WhatsAppIcon } from "@/components/shared/Icons";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-taxi text-ink">
        <CarTaxiFront className="h-5 w-5" strokeWidth={2.4} />
      </span>
      <span className={`text-[22px] font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        {site.shortName}<span className="text-taxi-600"> Cab</span>
      </span>
    </Link>
  );
}

// Same menu as the reference site: Home, Corporate, Agent (+ Offers) in the bar,
// About Us / Routes / Contact Us in the side menu.
const topLinks = [
  { href: "/", label: "Home" },
  { href: "/corporate-cab-rental", label: "Corporate" },
  { href: "/agent", label: "Agent" },
  { href: "/offers", label: "Offers" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [routesOpen, setRoutesOpen] = useState<string | null>(null);
  const path = usePathname();

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <>
      {/* Discount banner */}
      <div className="bg-taxi">
        <p className="wrap py-2 text-center text-[13px] font-bold text-ink sm:text-sm">{site.offer}</p>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="wrap flex h-[72px] items-center justify-between gap-4">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {topLinks.map((l) => (
              <Link key={l.href} href={l.href}
                className={`relative rounded-lg px-3.5 py-2 text-[15px] font-semibold transition hover:text-ink ${path === l.href ? "text-ink" : "text-slate-600"}`}>
                {l.label}
                {path === l.href && <span className="absolute inset-x-3.5 -bottom-[17px] h-[3px] rounded-t bg-taxi" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={telLink} className="btn-ink hidden !px-4 lg:inline-flex"><Phone className="h-4 w-4" /> {site.phoneDisplay}</a>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn-wa hidden !px-4 sm:inline-flex"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
            <a href={telLink} aria-label="Call" className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-white lg:hidden"><Phone className="h-5 w-5" /></a>
            <button onClick={() => setOpen(true)} aria-label="Open menu" className="grid h-11 w-11 place-items-center rounded-xl border border-line hover:bg-soft">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Side menu */}
      <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-ink/50 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
        <aside className={`absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex h-[72px] items-center justify-between border-b border-line px-5">
            <Logo />
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-xl border border-line"><X className="h-5 w-5" /></button>
          </div>
          <nav className="flex-1 overflow-y-auto px-3 py-3">
            <div className="md:hidden">
              {topLinks.map((l) => <SideLink key={l.href} {...l} />)}
            </div>
            <SideLink href="/about-us" label="About Us" />
            <p className="px-3 pb-1 pt-4 text-xs font-extrabold uppercase tracking-wider text-slate-400">Routes</p>
            {menuCities.map((city) => (
              <div key={city}>
                <button onClick={() => setRoutesOpen(routesOpen === city ? null : city)} aria-expanded={routesOpen === city}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-semibold text-ink hover:bg-soft">
                  {city} <ChevronDown className={`h-4 w-4 transition ${routesOpen === city ? "rotate-180" : ""}`} />
                </button>
                {routesOpen === city && (
                  <div className="mb-2 ml-4 border-l-2 border-taxi pl-3">
                    {routesFrom(city).slice(0, 9).map((r) => (
                      <Link key={r.slug} href={`/${r.slug}`} className="block py-1.5 text-[14px] text-slate-600 hover:text-ink">{r.from} To {r.to} Taxi</Link>
                    ))}
                    <Link href="/most-popular-routes" className="block py-1.5 text-[14px] font-semibold text-ink">View More</Link>
                  </div>
                )}
              </div>
            ))}
            <div className="mt-3 border-t border-line pt-3"><SideLink href="/contact-us" label="Contact Us" /></div>
          </nav>
          <div className="grid grid-cols-2 gap-2 border-t border-line p-4">
            <a href={telLink} className="btn-ink"><Phone className="h-4 w-4" /> Call</a>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn-wa"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
          </div>
        </aside>
      </div>
    </>
  );
}

function SideLink({ href, label }: { href: string; label: string }) {
  return <Link href={href} className="block rounded-xl px-3 py-3 text-base font-semibold text-ink hover:bg-soft">{label}</Link>;
}
