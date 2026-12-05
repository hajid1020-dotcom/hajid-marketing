import { SITE, SERVICES, LOCATIONS } from "../lib/site";
export default function sitemap() {
  const paths = ["/", "/services", ...SERVICES.map((s) => `/services/${s.slug}`), ...LOCATIONS.map((l) => `/locations/${l.slug}`), "/about", "/contact", "/privacy"];
  return paths.map((p) => ({ url: SITE.url + p, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
