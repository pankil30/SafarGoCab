import type { Metadata } from "next";
import { HeartHandshake, ShieldCheck, Target } from "lucide-react";
import { FeatureTrio, WhyGrid } from "@/components/home/Sections";
import { BookingStrip, PageBanner } from "@/components/shared/Blocks";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "About Us", description: site.about };

export default function About() {
  return (
    <>
      <PageBanner photo="family" title={`About ${site.name}`} text={site.tagline} crumbs={[{ label: "About us" }]} />
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div className="prose-cab !text-[17px]">
            <p>{site.about}</p>
            <p>Every booking is handled by a real person in our support team, from the first WhatsApp message to the final drop — so you always know who to call.</p>
            <p>Our network covers {site.stats.cities} cities and {site.stats.villages} villages, and keeps growing with new driver-partners and vendors every month.</p>
          </div>
          <div className="grid gap-4">
            {[
              { I: Target, t: "Our mission", d: "Make every road trip in India safe, punctual and fairly priced." },
              { I: ShieldCheck, t: "Safety first", d: "Verified drivers, GPS-tracked cabs and 24/7 monitoring." },
              { I: HeartHandshake, t: "Customer care", d: "Real people on call and WhatsApp, day and night." },
            ].map(({ I, t, d }) => (
              <div key={t} className="card flex gap-4 p-6">
                <I className="h-7 w-7 shrink-0 text-taxi-600" />
                <div><h2 className="text-lg font-bold text-ink">{t}</h2><p className="mt-1 text-slate-600">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FeatureTrio />
      <WhyGrid />
      <BookingStrip />
    </>
  );
}
