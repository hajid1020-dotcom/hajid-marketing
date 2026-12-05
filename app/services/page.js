import { SITE, HOME } from "../../lib/site";
import { Crumbs, Cta, ServiceCards, pageMeta } from "../../lib/ui";
export const metadata = pageMeta(`Digital Marketing Services in ${SITE.city}`, `SEO, Local SEO, social media marketing, Google Ads, website development and video editing for businesses in ${SITE.city} and ${SITE.district}.`, "/services");
export default function Services() {
  return (<><Crumbs items={[{ n: "Services", p: "/services" }]} /><section><div className="wrap"><h1>{HOME.serv.h}</h1><p className="lead">{HOME.serv.p}</p><ServiceCards /></div></section><Cta /></>);
}
