"use client";

import { useState } from "react";
import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/shared/Icons";

export type Field = {
  name: string; label: string; required?: boolean; full?: boolean; placeholder?: string;
  type?: "text" | "tel" | "email" | "number" | "textarea" | "select"; options?: string[];
};

/** Generic enquiry form (corporate, agent, contact) — sends the details on WhatsApp */
export default function EnquiryForm({ heading, fields, submit = "Send on WhatsApp" }: { heading: string; fields: Field[]; submit?: string }) {
  const [v, setV] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const set = (k: string, val: string) => setV((o) => ({ ...o, [k]: val }));

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const miss = fields.find((f) => f.required && !v[f.name]?.trim());
    if (miss) return setError(`Please fill in “${miss.label}”.`);
    setError("");
    const msg = [`*${heading}*`, "", ...fields.filter((f) => v[f.name]).map((f) => `${f.label}: ${v[f.name]}`)].join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card p-6 shadow-[0_30px_70px_-40px_rgba(14,23,38,0.45)] sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className={`block ${f.full || f.type === "textarea" ? "sm:col-span-2" : ""}`}>
            <span className="label">{f.label} {f.required && <span className="text-rose-500">*</span>}</span>
            {f.type === "textarea" ? (
              <textarea className="input min-h-28" placeholder={f.placeholder} value={v[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)} />
            ) : f.type === "select" ? (
              <select className="input" value={v[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)}>
                <option value="">Select…</option>
                {f.options?.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input className="input" type={f.type ?? "text"} placeholder={f.placeholder} value={v[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)} />
            )}
          </label>
        ))}
      </div>
      {error && <p role="alert" className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-600">{error}</p>}
      <button type="submit" className="btn-wa mt-6 w-full !py-3.5 text-base"><WhatsAppIcon className="h-5 w-5" /> {submit}</button>
    </form>
  );
}
