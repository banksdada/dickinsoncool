import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "./Reveal";
import { IMAGES } from "@/lib/site-data";

const ITEMS = [
  { title: "Our commitment", body: "When you dispose of your waste with us, you are doing your bit for the planet. We are committed to reducing environmental damage by recycling as much of your waste as we can, whilst also constantly working towards our goal of 0% ending up in landfill." },
  { title: "About us", body: "Founded back in 1939, we come from humble beginnings. As we’ve grown and expanded, our values, ethics, and beliefs have remained the same. We continue to invest in our staff and technology, aiming to provide the best service to our customers." },
  { title: "Careers", body: "We are proud to be a family-owned business who provide a professional and accessible service to our customers. If you want to be part of our friendly team, check out our current vacancies here.", link: { label: "View current vacancies", href: "https://www.jdickinson.co.uk/careers/" } },
];

export default function Commitment() {
  return (
    <section id="commitment" className="relative isolate overflow-hidden bg-ink py-24 text-white sm:py-32">
      <Image src={IMAGES.facility} alt="J Dickinson 17-acre recycling facility" className="absolute inset-0 -z-10 h-full w-full opacity-25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/80 to-ink" />
      <div className="container-x grid gap-12 md:grid-cols-3">
        {ITEMS.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.1} className="border-t border-white/20 pt-8">
            <p className="font-mono text-[11px] text-accent">0{i + 1}</p>
            <h3 className="mt-4 text-[26px] font-bold">{it.title}</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70">{it.body}</p>
            {it.link && (
              <a href={it.link.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 border-b border-accent pb-1 text-[14px] font-semibold text-accent">
                {it.link.label} <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}