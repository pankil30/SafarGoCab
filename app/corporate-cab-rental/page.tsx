import type { Metadata } from "next";
import { Mail, ShieldCheck, Clock, IndianRupee, Armchair } from "lucide-react";
import EnquiryForm from "@/components/booking/EnquiryForm";
import { BookingStrip, PageBanner, SectionTitle, Steps } from "@/components/shared/Blocks";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Corporate Cab Rental",
  description: "Airport transfers, client meetings and employee transport for businesses, with monthly billing.",
};

const why = [
  { I: Clock, t: "Reliability", d: "Regularly serviced cabs and experienced drivers who arrive on time, every time." },
  { I: ShieldCheck, t: "Safety", d: "Background-checked drivers, GPS-tracked cabs and sanitized vehicles." },
  { I: IndianRupee, t: "Price", d: "Competitive corporate rates with online payment or monthly invoicing." },
  { I: Armchair, t: "Comfort", d: "Clean AC cabs with comfortable seating for your team and guests." },
];

export default function Corporate() {
  return (
    <>
      <PageBanner photo="city" title="Corporate Cab Rental" text="Leave the commute stress to us — reliable cabs for airport transfers, client meetings and employee transport."
        crumbs={[{ label: "Corporate cab rental" }]} />
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionTitle kicker="For businesses" title={`Why choose ${site.name}?`} />
            <div className="prose-cab mt-5">
              <p>Corporate cab rental makes business travel simple — airport pickups for executives, transfers for visiting clients and daily employee transport. Our well-maintained fleet and professional drivers mean you never worry about traffic, parking or maintenance.</p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {why.map(({ I, t, d }) => (
                <div key={t} className="card p-5">
                  <I className="h-6 w-6 text-taxi-600" />
                  <h3 className="mt-3 font-bold text-ink">{t}</h3>
                  <p className="mt-1 text-sm text-slate-600">{d}</p>
                </div>
              ))}
            </div>
            <a href={`mailto:${site.corporateEmail}`} className="card mt-6 flex items-center gap-4 p-5 transition hover:border-taxi">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-taxi"><Mail className="h-5 w-5" /></span>
              <span><span className="block text-sm text-slate-500">Corporate contracts & custom bookings</span><span className="font-bold text-ink">{site.corporateEmail}</span></span>
            </a>
          </div>
          <div className="lg:col-span-6">
            <h2 className="mb-4 text-xl font-bold text-ink">Corporate enquiry form</h2>
            <EnquiryForm heading="Corporate enquiry" submit="Send enquiry" fields={[
              { name: "company", label: "Company name", required: true },
              { name: "name", label: "Contact person", required: true },
              { name: "mobile", label: "Mobile", type: "tel", required: true },
              { name: "email", label: "Work email", type: "email" },
              { name: "city", label: "City", required: true },
              { name: "service", label: "Service needed", type: "select", options: ["Airport transfer", "Employee transport", "Client meetings", "Outstation travel", "Event transport"] },
              { name: "notes", label: "Requirements", type: "textarea", placeholder: "Number of rides per month, timings, car type…" },
            ]} />
          </div>
        </div>
      </section>
      <section className="section bg-soft">
        <div className="wrap">
          <SectionTitle title="How do you book with us?" />
          <div className="mt-8">
            <Steps items={[
              { title: "Choose a service", text: "Airport transfer, corporate transport, client pickup or outstation trip." },
              { title: "Share trip details", text: "Pickup, destination, date, time and any special requests." },
              { title: "Pick vehicle & payment", text: "Online payment or cash to the driver, or monthly billing." },
              { title: "Get confirmation", text: "Driver details before pickup and live trip tracking." },
            ]} />
          </div>
        </div>
      </section>
      <BookingStrip />
    </>
  );
}
