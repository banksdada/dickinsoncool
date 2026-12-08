import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { SERVICES } from "@/lib/site-data";

export default function Services({ onEnquire }) {
  return (
    <section id="services" className="bg-ink py-24 text-white sm:py-32">
      <div className="container-x">
        <SectionHeading light index="04" eyebrow="Services" title="Affordable waste management" accent="services in Bolton"
          intro="From skips to bin collections, we handle all types of waste quickly, cleanly, and responsibly. Whether it’s your home, business, or building site, we’ve got Bolton and Greater Manchester covered with cost-effective waste management solutions." />
        <div className="mt-16 border-t border-white/10">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.05}>
              <button onClick={() => onEnquire({ service: s.service })}
                className="group grid w-full gap-4 border-b border-white/10 py-9 text-left transition-colors hover:bg-white/[0.03] md:grid-cols-12 md:items-start md:gap-8 md:px-4">
                <span className="font-mono text-[13px] text-accent md:col-span-1">0{i + 1}</span>
                <h3 className="text-[24px] font-bold leading-tight md:col-span-4 sm:text-[28px]">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-white/65 md:col-span-6">{s.body}</p>
                <span className="flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-wide text-accent md:col-span-1 md:justify-end">
                  <span className="md:hidden">Enquire</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}