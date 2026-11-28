import type { Metadata } from "next";
import Link from "next/link";
import { BadgeIndianRupee, Handshake, LogIn, Network, Search, Users } from "lucide-react";
import { BookingStrip, PageBanner, SectionTitle, Ticks } from "@/components/shared/Blocks";
import { agentAudience } from "@/data/content";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "B2B Taxi Service for Travel Agents",
  description: "Partner with us as a travel agent: book cabs for your customers across India and earn commission on every booking.",
};

export default function Agent() {
  const portal = site.agentPortal || "/enquiry-form";
  return (
    <>
      <PageBanner photo="driver" title="Are You a Travel Agent?" text="Earn extra income every month by booking cabs for your customers — commission on every trip."
        crumbs={[{ label: "Agent" }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/enquiry-form" className="btn-taxi">Join Us — Travel Agent Form</Link>
          <a href={portal} className="btn bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20"><LogIn className="h-4 w-4" /> Agent login / sign up</a>
        </div>
      </PageBanner>

      <section className="section">
        <div className="wrap">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="card flex items-center gap-5 p-6">
              <Network className="h-10 w-10 shrink-0 text-taxi-600" />
              <p className="text-lg text-slate-700">A chauffeur-driven network of vendors covering <b className="text-ink">{site.stats.cities} cities</b> and <b className="text-ink">{site.stats.routes} routes</b>.</p>
            </div>
            <div className="card flex items-center gap-5 p-6">
              <BadgeIndianRupee className="h-10 w-10 shrink-0 text-taxi-600" />
              <p className="text-lg text-slate-700">Earn <b className="text-ink">commission on every booking</b> you make for your customers.</p>
            </div>
          </div>

          <div className="mt-16"><SectionTitle center kicker="3 simple steps" title="How it works" /></div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { I: LogIn, t: "Log in or sign up", d: "Go to the agent portal and create your free account." },
              { I: Search, t: "Match the requirement", d: "Find the right cab or taxi for your customer's trip." },
              { I: BadgeIndianRupee, t: "Book & earn commission", d: "Book for your customer and earn on every trip." },
            ].map(({ I, t, d }, i) => (
              <div key={t} className="card relative p-6 text-center">
                <span className="absolute right-5 top-4 text-5xl font-black text-soft">{i + 1}</span>
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-taxi text-ink"><I className="h-7 w-7" /></span>
                <h3 className="mt-4 text-lg font-bold text-ink">{t}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle kicker="There's room for everyone" title="Whether you're an…" />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {agentAudience.map((a) => (
                <div key={a} className="card flex items-center gap-3 px-4 py-3.5"><Users className="h-5 w-5 text-taxi-600" /><span className="font-semibold text-ink">{a}</span></div>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle kicker="Partnership" title={`Grow your travel business with ${site.shortName}`} />
            <p className="mt-5 text-[16px] leading-relaxed text-slate-700">We are your partner for growth — offering B2B cab bookings for all your clients&apos; transport needs, from airport transfers and city tours to one-way and outstation round trips.</p>
            <h3 className="mt-8 flex items-center gap-2 font-bold text-ink"><Handshake className="h-5 w-5 text-taxi-600" /> Why partner with us?</h3>
            <div className="mt-4"><Ticks items={["Competitive B2B rates", "Dedicated customer service", "Large transport network across India", "Happier customers, more repeat business"]} /></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={portal} className="btn-ink">Sign up or log in</a>
              <Link href="/enquiry-form" className="btn-line">Travel agent form</Link>
            </div>
          </div>
        </div>
      </section>
      <BookingStrip />
    </>
  );
}
