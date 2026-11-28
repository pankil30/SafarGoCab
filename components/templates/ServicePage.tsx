import { Phone } from "lucide-react";
import BookingWidget from "@/components/booking/BookingWidget";
import { BookingStrip, PageBanner, SectionTitle, Steps, Ticks } from "@/components/shared/Blocks";
import { WhatsAppIcon } from "@/components/shared/Icons";
import type { Service } from "@/data/content";
import { site, telLink, whatsappLink } from "@/config/site";

export default function ServicePage({ s }: { s: Service }) {
  return (
    <>
      <PageBanner photo={s.photo} title={s.title} text={s.short} crumbs={[{ label: s.title }]} />
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionTitle kicker={`Why book with ${site.name}?`} title={s.title} />
            <div className="prose-cab mt-5">{s.intro.map((p) => <p key={p}>{p}</p>)}</div>
            <div className="card mt-8 p-6"><Ticks items={s.points} /></div>
            <p className="mt-8 text-xl font-bold text-ink">Book your {site.name} today and travel assured.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={telLink} className="btn-ink"><Phone className="h-4 w-4" /> {site.phoneDisplay}</a>
              <a href={whatsappLink(`Hi, I want to book: ${s.title}`)} target="_blank" rel="noopener" className="btn-wa"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
            </div>
          </div>
          <div className="lg:col-span-5"><div className="lg:sticky lg:top-24"><BookingWidget trip={s.trip === "roundtrip" ? "roundtrip" : "oneway"} /></div></div>
        </div>
      </section>
      <section className="section bg-soft">
        <div className="wrap">
          <SectionTitle title="How to book with us?" />
          <div className="mt-8">
            <Steps items={[
              { title: "Book on the website", text: "Enter your pickup and drop city and get the fare details on WhatsApp." },
              { title: "Use the app", text: "Book, track your driver in real time and get arrival alerts." },
              { title: "Call or WhatsApp", text: `Our team is available 24/7 on ${site.phoneDisplay}.` },
              { title: "Enjoy the ride", text: "Driver details reach you before pickup. Pay the way you like." },
            ]} />
          </div>
        </div>
      </section>
      <BookingStrip />
    </>
  );
}
