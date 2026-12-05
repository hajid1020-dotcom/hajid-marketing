import { SITE } from "../../lib/site";
import { Crumbs, pageMeta } from "../../lib/ui";
export const metadata = pageMeta("Privacy", "How this website handles visitor data.", "/privacy");
export default function Privacy() {
  return (<><Crumbs items={[{ n: "Privacy", p: "/privacy" }]} /><section><div className="wrap"><h1>Privacy</h1>
    <p>This website does not have a sign-up or a contact form that stores your details. If you message me on WhatsApp or email, I only use what you send to reply and discuss your enquiry.</p>
    <p>The site uses Google Analytics to count visits and see which pages are read. This uses cookies and anonymous usage data. You can block it with your browser settings or an extension.</p>
    <p>Questions: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p></div></section></>);
}
