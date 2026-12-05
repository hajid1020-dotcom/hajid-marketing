import Link from "next/link";
import { SITE, SERVICES, LOCATIONS, HOME, wa } from "./site";
export const abs = (p) => SITE.url + p;
export function Ld({ data }) { return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />; }
export function Crumbs({ items }) {
  const all = [{ n: "Home", p: "/" }, ...items];
  return (<><nav className="wrap crumbs" aria-label="Breadcrumb">{all.map((c, i) => (<span key={c.p}>{i > 0 && " / "}{i < all.length - 1 ? <Link href={c.p}>{c.n}</Link> : c.n}</span>))}</nav>
    <Ld data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.n, item: abs(c.p) })) }} /></>);
}
export function Header() {
  return (<header className="top"><div className="wrap"><Link href="/" className="brand">{SITE.brand}</Link>
    <nav aria-label="Main"><Link href="/services">Services</Link><Link href="/locations/perinthalmanna">Perinthalmanna</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav></div></header>);
}
export function Footer() {
  return (<footer><div className="wrap"><p><strong>{HOME.foot.brand}</strong><br />{HOME.foot.line}</p><p>{HOME.foot.tag}</p>
    <p>Areas: {LOCATIONS.map((l, i) => (<span key={l.slug}>{i > 0 && " | "}<Link href={`/locations/${l.slug}`}>{l.name}</Link></span>))} | Pattikkad | Chungam</p>
    <p><a href={wa()}>WhatsApp</a> | <a href={`mailto:${SITE.email}`}>{SITE.email}</a> | <a href={SITE.instagram} rel="me noopener">Instagram</a> | <Link href="/privacy">Privacy</Link></p>
    <p>{HOME.foot.copy}</p></div></footer>);
}
export function Cta({ h, ps, label }) {
  return (<section><div className="wrap"><h2>{h || HOME.cta.h}</h2>{(ps || HOME.cta.ps).map((p, i) => <p key={i}>{p}</p>)}
    <a className="btn" href={wa(label)}>Chat on WhatsApp</a><a className="btn alt" href={`mailto:${SITE.email}`}>Send an email</a></div></section>);
}
export function ServiceCards() {
  return (<div className="grid">{SERVICES.map((s) => (<div className="card" key={s.slug}><h3><Link className="t" href={`/services/${s.slug}`}>{s.t}</Link></h3><p className="muted">{s.lead}</p><Link href={`/services/${s.slug}`}>Read more</Link></div>))}</div>);
}
export const pageMeta = (title, description, path) => ({ title, description, alternates: { canonical: path }, openGraph: { title, description, url: abs(path), type: "website", locale: "en_IN" } });
