import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import EnquiryForm from "@/components/booking/EnquiryForm";
import { PageBanner } from "@/components/shared/Blocks";
import { WhatsAppIcon } from "@/components/shared/Icons";
import { site, telLink, whatsappLink } from "@/config/site";

export const metadata: Metadata = { title: "Contact Us", description: `Call or WhatsApp ${site.phoneDisplay} — 24x7 support.` };

export default function Contact() {
  const items = [
    { I: Phone, l: "Call us", v: site.phoneDisplay, href: telLink },
    { I: WhatsAppIcon, l: "WhatsApp", v: "Chat with customer support", href: whatsappLink() },
    { I: Mail, l: "Email", v: site.email, href: `mailto:${site.email}` },
    { I: MapPin, l: "Office", v: site.address },
    { I: Clock, l: "Support hours", v: "24 hours, 7 days a week" },
  ];
  return (
    <>
      <PageBanner photo="city" title="Contact Us" text="We're available 24x7 for bookings, questions and feedback." crumbs={[{ label: "Contact us" }]} />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <p className="mb-2 text-lg font-bold text-ink">{site.company}</p>
            {items.map(({ I, l, v, href }) => {
              const body = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ink text-taxi"><I className="h-5 w-5" /></span>
                  <span><span className="block text-xs font-bold uppercase tracking-wider text-slate-500">{l}</span><span className="block break-all font-semibold text-ink">{v}</span></span>
                </>
              );
              return href
                ? <a key={l} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="card flex items-center gap-4 p-4 transition hover:border-taxi">{body}</a>
                : <div key={l} className="card flex items-center gap-4 p-4">{body}</div>;
            })}
          </div>
          <div className="lg:col-span-7">
            <h2 className="mb-4 text-xl font-bold text-ink">Send us a message</h2>
            <EnquiryForm heading="Website enquiry" fields={[
              { name: "name", label: "Name", required: true },
              { name: "mobile", label: "Mobile", type: "tel", required: true },
              { name: "email", label: "Email", type: "email", full: true },
              { name: "topic", label: "Topic", type: "select", full: true, options: ["New booking", "Existing booking", "Complaint", "Suggestion", "Other"] },
              { name: "message", label: "Message", type: "textarea", required: true },
            ]} />
          </div>
        </div>
      </section>
    </>
  );
}
