import { notFound } from "next/navigation";
import Link from "next/link";
import { SITE, SERVICES } from "../../../lib/site";
import { Crumbs, Cta, pageMeta, Ld, abs } from "../../../lib/ui";
export const dynamicParams = false;
export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug); if (!s) return {}; return pageMeta(`${s.t} in ${SITE.city}`, `${s.lead} ${s.ps[0]}`.slice(0, 158), `/services/${s.slug}`); }
export default async function Service({ params }) {
  const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug); if (!s) notFound();
  return (<><Crumbs items={[{ n: "Services", p: "/services" }, { n: s.t, p: `/services/${s.slug}` }]} />
    <section><div className="wrap"><p className="eyebrow">{SITE.city}, {SITE.district}</p><h1>{s.t} in {SITE.city}</h1><p className="lead">{s.lead}</p>{s.ps.map((p, i) => <p key={i}>{p}</p>)}
      {s.li && s.li.length > 0 && (<><p><strong>{s.lh || "Service includes:"}</strong></p><ul className="tick">{s.li.map((l) => <li key={l}>{l}</li>)}</ul></>)}
      <p className="muted">No one can guarantee a specific Google ranking. I focus on practical work and clear updates.</p></div>
      <Ld data={{ "@context": "https://schema.org", "@type": "Service", name: s.t, serviceType: s.t, provider: { "@type": "ProfessionalService", name: SITE.brand, url: SITE.url }, areaServed: [{ "@type": "City", name: SITE.city }, { "@type": "AdministrativeArea", name: SITE.district }], url: abs(`/services/${s.slug}`) }} /></section>
    <section><div className="wrap"><h2>Other services</h2><p>{SERVICES.filter((x) => x.slug !== s.slug).map((x, i) => (<span key={x.slug}>{i > 0 && " | "}<Link href={`/services/${x.slug}`}>{x.short}</Link></span>))}</p></div></section>
    <Cta label={`Hi Hajid, I need help with ${s.t}.`} /></>);
}
