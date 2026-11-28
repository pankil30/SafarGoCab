/**
 * One dynamic page that generates every SEO page from the data files:
 *   /surat-to-mumbai-cab-service   → route page   (data/routes.ts)
 *   /cab-service-in-surat          → city page    (data/cities.ts)
 *   /round-trip, /oneway-drops …   → service page (data/content.ts → services)
 *   /privacy-policy, /disclaimer … → policy page  (data/content.ts → policies)
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RoutePage from "@/components/templates/RoutePage";
import CityPage from "@/components/templates/CityPage";
import ServicePage from "@/components/templates/ServicePage";
import { PageBanner } from "@/components/shared/Blocks";
import { routes, getRoute } from "@/data/routes";
import { cities, getCityBySlug } from "@/data/cities";
import { policies, services } from "@/data/content";
import { site } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...routes.map((r) => ({ slug: r.slug })),
    ...cities.map((c) => ({ slug: `cab-service-in-${c.slug}` })),
    ...services.map((s) => ({ slug: s.slug })),
    ...Object.keys(policies).map((slug) => ({ slug })),
  ];
}

function resolve(slug: string) {
  const route = getRoute(slug);
  if (route) return { kind: "route" as const, route };
  if (slug.startsWith("cab-service-in-")) {
    const city = getCityBySlug(slug.replace("cab-service-in-", ""));
    if (city) return { kind: "city" as const, city };
  }
  const service = services.find((s) => s.slug === slug);
  if (service) return { kind: "service" as const, service };
  if (policies[slug]) return { kind: "policy" as const, policy: policies[slug] };
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = resolve(slug);
  if (!p) return {};
  const canonical = { alternates: { canonical: `/${slug}` } };
  switch (p.kind) {
    case "route":
      return { ...canonical, title: `Book ${p.route.from} to ${p.route.to} Cab for One way & Round-Trip Rides`,
        description: `${p.route.from} to ${p.route.to} taxi: ${p.route.km} km, one-way & round trip cabs, no hidden charges, verified drivers and 24/7 support.` };
    case "city":
      return { ...canonical, title: `Cab Service in ${p.city.name} at Affordable Rates`,
        description: `Reliable, affordable and safe taxi & car rental service in ${p.city.name} with 24/7 support. Local, airport and outstation cabs.` };
    case "service":
      return { ...canonical, title: p.service.title, description: p.service.intro[0] };
    case "policy":
      return { ...canonical, title: p.policy.title, description: `${p.policy.title} of ${site.company}.` };
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = resolve(slug);
  if (!p) notFound();
  switch (p.kind) {
    case "route": return <RoutePage r={p.route} />;
    case "city": return <CityPage c={p.city} />;
    case "service": return <ServicePage s={p.service} />;
    case "policy":
      return (
        <>
          <PageBanner photo="road" title={p.policy.title} crumbs={[{ label: p.policy.title }]} />
          <section className="section">
            <div className="wrap max-w-3xl space-y-5 text-[17px] leading-relaxed text-slate-700">
              {p.policy.body.map((para) => <p key={para}>{para}</p>)}
            </div>
          </section>
        </>
      );
  }
}
