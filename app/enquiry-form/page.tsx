import type { Metadata } from "next";
import EnquiryForm from "@/components/booking/EnquiryForm";
import { PageBanner } from "@/components/shared/Blocks";

export const metadata: Metadata = { title: "Enquiry Form", description: "Travel agent, vendor and corporate enquiry form." };

export default function Enquiry() {
  return (
    <>
      <PageBanner photo="road" title="Enquiry Form" text="Travel agents, vendors and businesses — tell us about yourself and our team will contact you." crumbs={[{ label: "Enquiry form" }]} />
      <section className="section">
        <div className="wrap max-w-3xl">
          <EnquiryForm heading="Partner enquiry" submit="Submit enquiry" fields={[
            { name: "type", label: "I am a", type: "select", required: true, options: ["Travel agent", "Car owner / vendor", "Driver", "Company (corporate)"] },
            { name: "name", label: "Full name", required: true },
            { name: "mobile", label: "Mobile", type: "tel", required: true },
            { name: "email", label: "Email", type: "email" },
            { name: "city", label: "City", required: true },
            { name: "business", label: "Business / agency name" },
            { name: "message", label: "Message", type: "textarea" },
          ]} />
        </div>
      </section>
    </>
  );
}
