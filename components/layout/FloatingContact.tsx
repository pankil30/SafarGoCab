import { Phone } from "lucide-react";
import { telLink, whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/shared/Icons";

/** Fixed Call + WhatsApp buttons (bottom-right on every page) */
export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-4 z-30 flex flex-col gap-3 sm:right-6">
      <a href={telLink} aria-label="Call us" className="hidden h-12 w-12 place-items-center rounded-full bg-ink sm:grid text-white shadow-xl transition hover:scale-105">
        <Phone className="h-5 w-5" />
      </a>
      <a href={whatsappLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
        className="relative grid h-14 w-14 place-items-center rounded-full bg-wa text-white shadow-xl transition hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-wa opacity-25" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </div>
  );
}
