import { notFound } from "next/navigation";
import Link from "next/link";
import { SITE, LOCATIONS, SERVICES, HOME } from "../../../lib/site";
import { Crumbs, Cta, pageMeta } from "../../../lib/ui";
export const dynamicParams = false;
export function generateStaticParams() { return LOCATIONS.map((l) => ({ slug: l.slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; const l = LOCATIONS.find((x) => x.slug === slug); if (!l) return {}; return pageMeta(`Freelance Digital Marketer in ${l.name}`, `Freelance digital marketing in ${l.name}: SEO, Local SEO, social media marketing, Google Ads and websites for local businesses, by Muhammed Hajid.`, `/locations/${l.slug}`); }
const COPY = {
  perinthalmanna: { h: "Freelance Digital Marketer in Perinthalmanna", ps: ["I'm based in Perinthalmanna, so I work with businesses in the town and nearby areas such as Pattikkad and Chungam.", "Most customers check Google or Instagram before they visit a shop, clinic or service provider. If your business is hard to find or looks unfinished online, those customers move on.", "My work for Perinthalmanna businesses starts with the basics: a correct Google Business Profile, a clear website with your WhatsApp contact, and content that matches what people in the area actually search for."] },
  malappuram: { h: "Freelance Digital Marketer in Malappuram", ps: ["I work with businesses across Malappuram district, from my base in Perinthalmanna.", "Each town has its own customers and its own search terms. I look at who you serve and where they are before choosing channels, instead of using one plan for every business.", "Depending on your location and needs, I can help with Local SEO, social media, Google Ads and a mobile-friendly website."] },
};
export default async function Loc({ params }) {
  const { slug } = await params; const l = LOCATIONS.find((x) => x.slug === slug); if (!l) notFound(); const c = COPY[slug];
  return (<><Crumbs items={[{ n: l.name, p: `/locations/${l.slug}` }]} />
    <section><div className="wrap"><h1>{c.h}</h1>{c.ps.map((p, i) => <p key={i}>{p}</p>)}<p className="muted">Results depend on your business, competition and budget. I don't promise rankings.</p></div></section>
    <section><div className="wrap"><h2>Services for businesses in {l.name}</h2><ul className="tick">{SERVICES.map((s) => (<li key={s.slug}><Link href={`/services/${s.slug}`}>{s.t}</Link></li>))}</ul></div></section>
    <section><div className="wrap"><h2>Who I work with</h2><ul className="tick">{HOME.who.li.map((x) => <li key={x}>{x}</li>)}</ul><p>{LOCATIONS.filter((x) => x.slug !== slug).map((x) => (<Link key={x.slug} href={`/locations/${x.slug}`}>Digital marketing in {x.name}</Link>))}</p></div></section>
    <Cta label={`Hi Hajid, I run a business in ${l.name} and need digital marketing help.`} /></>);
}
