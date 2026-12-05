import { SITE, wa } from "../../lib/site";
import P from "../../content/pages.json";
import SVC from "../../content/services.json";
import { Crumbs, pageMeta } from "../../lib/ui";
export const metadata = pageMeta(`Contact | Freelance Digital Marketer in ${SITE.city}`, `Contact Muhammed Hajid on WhatsApp or email to discuss digital marketing for your business in ${SITE.city} or ${SITE.district}.`, "/contact");
export default function Contact() {
  return (<><Crumbs items={[{ n: "Contact", p: "/contact" }]} /><section><div className="wrap"><h1>{P.contact.h}</h1>
    <div className="grid"><div className="card"><h3>{P.contact.wa_title}</h3><p>+{SITE.whatsapp.slice(0, 2)} {SITE.whatsapp.slice(2)}</p><a className="btn" href={wa()}>{P.contact.wa_btn}</a></div>
    <div className="card"><h3>{P.contact.mail_title}</h3><p>{SITE.email}</p><a className="btn alt" href={`mailto:${SITE.email}`}>{P.contact.mail_btn}</a></div>
    <div className="card"><h3>Instagram</h3><p>@hajideeeh</p><a className="btn alt" href={SITE.instagram}>Open Instagram</a></div></div></div></section>
    <section><div className="wrap"><h2>{P.contact.faq_h}</h2>{SVC.faq.slice(2, 6).map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}</div></section></>);
}
