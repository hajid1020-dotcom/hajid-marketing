import "./globals.css";
import Script from "next/script";
import { SITE } from "../lib/site";
import { Header, Footer, Ld } from "../lib/ui";
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `Freelance Digital Marketer in ${SITE.city} | ${SITE.name}`, template: `%s | ${SITE.name}` },
  description: `${SITE.name} is a freelance digital marketer in ${SITE.city}, ${SITE.district}. SEO, Local SEO, social media marketing, Google Ads and website development for local businesses.`,
  applicationName: SITE.brand, authors: [{ name: SITE.name, url: SITE.url }], creator: SITE.name,
  robots: { index: true, follow: true },
  openGraph: { siteName: SITE.brand, locale: "en_IN", type: "website" },
  other: { "geo.region": "IN-KL", "geo.placename": SITE.city },
};
export const viewport = { themeColor: "#1f2328", colorScheme: "dark" };
export default function Root({ children }) {
  return (<html lang="en-IN"><body><Header /><main>{children}</main><Footer />
    <Ld data={{ "@context": "https://schema.org", "@type": "ProfessionalService", name: SITE.brand, url: SITE.url, image: "https://hajidt.futurinx.com/hajid.jpg", telephone: "+" + SITE.whatsapp, email: SITE.email, founder: { "@type": "Person", name: SITE.name }, areaServed: [{ "@type": "City", name: "Perinthalmanna" }, { "@type": "AdministrativeArea", name: "Malappuram" }], sameAs: [SITE.instagram], description: "Freelance digital marketing: SEO, Local SEO, social media marketing, Google Ads and website development." }} />
    <Script src="https://www.googletagmanager.com/gtag/js?id=G-3YKVZY3D4Q" strategy="afterInteractive" />
    <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-3YKVZY3D4Q")`}</Script>
  </body></html>);
                                                                                                                                                                                                                                                                                    }
