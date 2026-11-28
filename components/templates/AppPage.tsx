import { CircleCheck } from "lucide-react";
import { BookingStrip, PageBanner, SectionTitle } from "@/components/shared/Blocks";
import { PlayStoreIcon, WhatsAppIcon } from "@/components/shared/Icons";
import { apps } from "@/data/content";
import { site, whatsappLink } from "@/config/site";

/** Rider / Driver / Vendor app page */
export default function AppPage({ kind }: { kind: keyof typeof apps }) {
  const a = apps[kind];
  const link = site.apps[kind];
  return (
    <>
      <PageBanner photo={kind === "rider" ? "heroHighway" : kind === "driver" ? "driver" : "city"}
        title={`${site.shortName} ${a.title}`} text={a.lead} crumbs={[{ label: a.title }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          {link ? (
            <a href={link} target="_blank" rel="noopener" className="btn bg-white text-ink hover:bg-white/85"><PlayStoreIcon className="h-5 w-5" /> Get it on Google Play</a>
          ) : (
            <a href={whatsappLink(`Hi, I want the ${a.title} link.`)} target="_blank" rel="noopener" className="btn-wa"><WhatsAppIcon className="h-5 w-5" /> Get the app link on WhatsApp</a>
          )}
        </div>
      </PageBanner>
      <section className="section">
        <div className="wrap">
          <SectionTitle kicker="Get ready for a seamless experience" title={`Why choose the ${site.shortName} ${a.title}?`} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {a.features.map(([t, d]) => (
              <div key={t} className="card p-6">
                <CircleCheck className="h-6 w-6 text-emerald-500" />
                <h3 className="mt-3 text-lg font-bold text-ink">{t}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <BookingStrip />
    </>
  );
}
