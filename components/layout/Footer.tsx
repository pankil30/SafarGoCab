import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site, telLink, whatsappLink } from "@/config/site";
import { footerServices, policies } from "@/data/content";
import { Logo } from "./Header";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, XIcon } from "@/components/shared/Icons";

const company = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/contact-us", label: "Contact Us" },
  { href: "/rider-app", label: "Rider App" },
  { href: "/driver-app", label: "Driver App" },
  { href: "/vendor-app", label: "Vendor App" },
];

export default function Footer() {
  const socials = [
    { href: site.social.facebook, label: "Facebook", I: FacebookIcon },
    { href: site.social.instagram, label: "Instagram", I: InstagramIcon },
    { href: site.social.linkedin, label: "LinkedIn", I: LinkedInIcon },
    { href: site.social.x, label: "X (Twitter)", I: XIcon },
  ].filter((s) => s.href);

  return (
    <footer className="bg-ink text-slate-300">
      <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-white">About Us</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">{site.about}</p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ href, label, I }) => (
              <a key={label} href={href} target="_blank" rel="noopener" aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-white transition hover:bg-taxi hover:text-ink">
                <I className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>
        <Col title="Company" className="lg:col-span-2">
          {company.map((l) => <FLink key={l.href} href={l.href}>{l.label}</FLink>)}
        </Col>
        <Col title="Services" className="lg:col-span-2">
          {footerServices.map((s) => <FLink key={s.href} href={s.href}>{s.label}</FLink>)}
        </Col>
        <Col title="Policy" className="lg:col-span-2">
          {Object.entries(policies).map(([slug, p]) => <FLink key={slug} href={`/${slug}`}>{p.title}</FLink>)}
        </Col>
        <Col title="24x7 Contact" className="lg:col-span-2">
          <p className="text-sm font-semibold text-white">{site.company}</p>
          <a href={telLink} className="flex gap-2 text-sm hover:text-taxi"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-taxi" />{site.phoneDisplay}</a>
          <a href={whatsappLink()} target="_blank" rel="noopener" className="flex gap-2 text-sm hover:text-taxi"><WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-taxi" />WhatsApp Chat</a>
          <a href={`mailto:${site.email}`} className="flex gap-2 break-all text-sm hover:text-taxi"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-taxi" />{site.email}</a>
          <p className="flex gap-2 text-sm"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-taxi" />{site.address}</p>
        </Col>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.company}. All rights reserved.</p>
          <p>Photos: Unsplash</p>
        </div>
      </div>
    </footer>
  );
}

function Col({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">{title}</h3>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}
function FLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="text-sm text-slate-400 transition hover:text-taxi">{children}</Link>;
}
