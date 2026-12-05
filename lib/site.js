import H from "../content/home.json";
export const SITE = { name: "Muhammed Hajid", brand: "Hajid Digital Marketing", url: process.env.NEXT_PUBLIC_SITE_URL || "https://hajidm.futurinx.com", city: "Perinthalmanna", district: "Malappuram", whatsapp: "917736460793", email: "hajid1020@gmail.com", instagram: "https://www.instagram.com/hajideeeh" };
export const SERVICES = [
  { slug: "seo", short: "SEO" },
  { slug: "local-seo", short: "Local SEO" },
  { slug: "social-media-marketing", short: "Social Media" },
  { slug: "google-ads", short: "Google Ads" },
  { slug: "website-development", short: "Websites" },
  { slug: "video-editing", short: "Video & Content" },
].map((s, i) => ({ ...s, ...H.serv.items[i] }));
export const LOCATIONS = [
  { slug: "perinthalmanna", name: "Perinthalmanna" },
  { slug: "malappuram", name: "Malappuram" },
];
export const HOME = H;
export const wa = (t) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t || "Hi Hajid, I need digital marketing help for my business.")}`;
