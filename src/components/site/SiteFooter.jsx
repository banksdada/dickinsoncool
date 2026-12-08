import Logo from "./Logo";
import { PHONE, PHONE_HREF, EMAIL } from "@/lib/site-data";

const BASE = "https://www.jdickinson.co.uk";
const COLS = [
  { title: "Quick links", links: [["Home", "#top"], ["Skip sizes", "#skips"], ["RoRo skip hire", "#services"], ["Bin collection service", "#services"], ["Recycling", "#commitment"], ["Careers", `${BASE}/careers/`]] },
  { title: "Support", links: [["About us", "#about"], ["Get in touch", "#contact"], ["Privacy Policy", `${BASE}/privacy-policy/`], ["Website Terms and Conditions", `${BASE}/website-terms-and-conditions/`], ["Refunds & Cancellations", `${BASE}/refunds-cancellations/`], ["Sitemap", `${BASE}/sitemap/`]] },
  { title: "Areas we cover", links: ["Adlington", "Ashton in Makerfield", "Atherton", "Bolton", "Farnworth", "Standish", "Tyldesley", "Walkden", "Westhoughton", "Wigan"].map((a) => [`${a} Skip Hire`, "#areas"]) },
];

export default function SiteFooter() {
  return (
    <footer className="bg-ink pb-28 pt-20 text-white lg:pb-12">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <address className="mt-8 not-italic text-[14px] leading-relaxed text-white/60">
              J.Dickinson &amp; Sons (Horwich) Ltd<br />The Materials Recycling Facility<br />Rivington View Business Park<br />Station Road, Blackrod<br />Bolton, BL6 5BN
            </address>
            <a href={PHONE_HREF} className="mt-6 block font-heading text-2xl font-bold">{PHONE}</a>
            <a href={`mailto:${EMAIL}`} className="mt-1 block text-[14px] text-white/60 hover:text-white">{EMAIL}</a>
          </div>
          {COLS.map((c) => (
            <div key={c.title} className="lg:col-span-2 lg:col-start-auto [&:nth-child(2)]:lg:col-start-6">
              <p className="eyebrow text-white/40">{c.title}</p>
              <ul className="mt-5 space-y-3">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-[14px] text-white/70 transition-colors hover:text-accent">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 pt-8 font-mono text-[11px] uppercase tracking-wider text-white/40 sm:flex-row">
          <span>© {"2026"} J Dickinson &amp; Sons · Est. 1939</span>
          <span>Fully licensed · ISO accredited · Aiming for 0% to landfill</span>
        </div>
      </div>
    </footer>
  );
}