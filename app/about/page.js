import { SITE } from "../../lib/site";
import P from "../../content/pages.json";
import { Crumbs, Cta, pageMeta } from "../../lib/ui";
export const metadata = pageMeta(`About Muhammed Hajid | Freelance Digital Marketer in ${SITE.city}`, `Muhammed Hajid is a freelance digital marketer in ${SITE.city}, ${SITE.district} with 6 months of experience in SEO, video editing, social media and website development.`, "/about");
export default function About() {
  return (<><Crumbs items={[{ n: "About", p: "/about" }]} /><section><div className="wrap hero"><div><h1>{P.about.h}</h1>{P.about.ps.map((p, i) => <p key={i}>{p}</p>)}<p>I'm also a digital marketing student, and I design and build websites.</p></div><img src="https://hajidt.futurinx.com/hajid.jpg" width="420" height="420" alt={`Muhammed Hajid, ${SITE.city}`} /></div></section><Cta /></>);
}
