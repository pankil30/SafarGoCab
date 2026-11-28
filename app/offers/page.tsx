import type { Metadata } from "next";
import { BadgePercent } from "lucide-react";
import { BookingStrip, PageBanner } from "@/components/shared/Blocks";
import { WhatsAppIcon } from "@/components/shared/Icons";
import { offers } from "@/data/content";
import { whatsappLink } from "@/config/site";

export const metadata: Metadata = { title: "Offers", description: "Latest taxi offers and discounts." };

export default function Offers() {
  return (
    <>
      <PageBanner photo="heroGhat" title="Offers" text="Save more on your next ride." crumbs={[{ label: "Offers" }]} />
      <section className="section">
        <div className="wrap grid gap-5 md:grid-cols-3">
          {offers.map((o) => (
            <div key={o.title} className="card flex flex-col p-6">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-taxi text-ink"><BadgePercent className="h-6 w-6" /></span>
              <h2 className="mt-4 text-xl font-extrabold text-ink">{o.title}</h2>
              <p className="mt-2 flex-1 text-slate-600">{o.text}</p>
              <a href={whatsappLink(`Hi, I want to use the offer: ${o.title}`)} target="_blank" rel="noopener" className="btn-wa mt-6"><WhatsAppIcon className="h-4 w-4" /> Claim on WhatsApp</a>
            </div>
          ))}
        </div>
      </section>
      <BookingStrip />
    </>
  );
}
