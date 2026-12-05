import Link from "next/link";
import { SITE, HOME, wa } from "../lib/site";
import { Cta, ServiceCards, pageMeta, Ld } from "../lib/ui";
import { SERVICES } from "../lib/site";
import SVC from "../content/services.json";
export const metadata = { ...pageMeta(`Freelance Digital Marketer in ${SITE.city} | SEO, Social Media, Websites`, `Muhammed Hajid, freelance digital marketer in ${SITE.city}, ${SITE.district}. SEO, Local SEO, social media marketing, Google Ads and websites for local businesses.`, "/"), title: { absolute: `Freelance Digital Marketer in ${SITE.city} | ${SITE.name}` } };
export default function Home() {
  return (<>
    <section><div className="wrap hero"><div><p className="eyebrow">Freelance digital marketer, {SITE.city}</p><h1>{HOME.hero.h1}</h1><p className="lead">{HOME.hero.sub}</p><p>{HOME.hero.p1}</p><p>{HOME.hero.p2}</p>
      <a className="btn" href={wa()}>Chat on WhatsApp</a><Link className="btn alt" href="/services">See services</Link></div>
      <img src="https://hajidt.futurinx.com/hajid.jpg" width="480" height="480" alt={`Muhammed Hajid, freelance digital marketer in ${SITE.city}`} fetchPriority="high" /></div></section>
    <section><div className="wrap"><h2>{HOME.intro.h}</h2>{HOME.intro.ps.map((p, i) => <p key={i}>{p}</p>)}</div></section>
    <section><div className="wrap"><h2>{HOME.serv.h}</h2><p className="muted">{HOME.serv.p}</p><ServiceCards /></div></section>
    <section><div className="wrap"><p className="eyebrow">{HOME.why.k}</p><h2>{HOME.why.h}</h2>{HOME.why.ps.map((p, i) => <p key={i}>{p}</p>)}<div className="grid">{HOME.why.items.map((w) => (<div className="card" key={w.t}><h3>{w.t}</h3><p className="muted">{w.d}</p></div>))}</div></div></section>
    <section><div className="wrap"><p className="eyebrow">{HOME.process.k}</p><h2>{HOME.process.h}</h2><ol>{HOME.process.steps.map((s) => (<li key={s.t}><strong>{s.t}.</strong> {s.d}</li>))}</ol></div></section>
    <section><div className="wrap"><p className="eyebrow">{HOME.who.k}</p><h2>{HOME.who.h}</h2><p>{HOME.who.p}</p><p><strong>{HOME.who.lh}</strong></p><ul className="tick">{HOME.who.li.map((l) => <li key={l}>{l}</li>)}</ul><p>{HOME.who.end}</p></div></section>
    <section><div className="wrap"><h2>{HOME.local.h}</h2>{HOME.local.ps.map((p, i) => <p key={i}>{p}</p>)}<p><Link href="/locations/perinthalmanna">Digital marketing in Perinthalmanna</Link> | <Link href="/locations/malappuram">Digital marketing in Malappuram</Link></p></div></section>
    <section><div className="wrap"><h2>Common questions</h2>{SVC.faq.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}</div>
      <Ld data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: SVC.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} /></section>
    <Cta />
  </>);
}
