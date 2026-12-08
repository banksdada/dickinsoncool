import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { PHONE, PHONE_HREF, EMAIL } from "@/lib/site-data";

export default function ContactInfo() {
  return (
    <div>
      <p className="eyebrow flex items-center gap-3 text-white/60"><span className="text-accent">10</span><span className="h-px w-8 bg-white/30" />Contact</p>
      <h2 className="mt-5 text-[34px] font-bold leading-[1.05] sm:text-[46px]">Got a question? <span className="serif-accent text-accent">Get in touch today</span></h2>
      <p className="mt-5 text-[17px] text-white/70">If you have a question or want to book, call our team or fill in the form. We aim to respond within 24 hours (we’re closed on Sundays and bank holidays).</p>
      <div className="mt-10 space-y-6 border-t border-white/15 pt-8">
        <a href={PHONE_HREF} className="flex items-start gap-4">
          <Phone className="mt-1 h-5 w-5 text-accent" />
          <span><span className="block font-mono text-[11px] uppercase tracking-wider text-white/50">Call us</span><span className="font-heading text-2xl font-bold">{PHONE}</span></span>
        </a>
        <a href={`mailto:${EMAIL}`} className="flex items-start gap-4">
          <Mail className="mt-1 h-5 w-5 text-accent" />
          <span><span className="block font-mono text-[11px] uppercase tracking-wider text-white/50">Email</span><span className="text-lg font-semibold">{EMAIL}</span></span>
        </a>
        <div className="flex items-start gap-4">
          <Clock className="mt-1 h-5 w-5 text-accent" />
          <span><span className="block font-mono text-[11px] uppercase tracking-wider text-white/50">Office hours</span><span className="text-[15px]">Mon – Fri: 7:00am – 5:30pm<br />Sat: 7:00am – 12:00pm</span></span>
        </div>
        <a href="https://www.google.com/maps/search/?api=1&query=Rivington+View+Business+Park+Station+Road+Blackrod+BL6+5BN" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4">
          <MapPin className="mt-1 h-5 w-5 text-accent" />
          <span><span className="block font-mono text-[11px] uppercase tracking-wider text-white/50">Find us</span><span className="text-[15px]">The Materials Recycling Facility, Rivington View Business Park, Station Road, Blackrod, Bolton, BL6 5BN</span><span className="mt-1 block text-[13px] text-accent underline underline-offset-4">View on a map</span></span>
        </a>
      </div>
    </div>
  );
}