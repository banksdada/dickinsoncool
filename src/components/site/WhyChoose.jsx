import { Truck, MessageCircle, BadgePoundSterling, Zap, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { WHY } from "@/lib/site-data";

const ICONS = [Truck, MessageCircle, BadgePoundSterling, Zap];

export default function WhyChoose() {
  return (
    <section className="border-y border-border bg-secondary/60 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading index="02" eyebrow="Why J Dickinson" title="Why choose J Dickinson for" accent="skip hire in Bolton?"
          intro="Skip hire should be simple, reliable, and affordable – that’s exactly what we deliver. With decades of experience under our belt, we make waste removal easy for homes and businesses across Bolton and Greater Manchester.">
          <a href="#commitment" className="mt-6 inline-flex items-center gap-1.5 border-b border-foreground pb-1 text-[14px] font-semibold text-foreground hover:border-primary hover:text-primary">
            Learn more about us <ArrowUpRight className="h-4 w-4" />
          </a>
        </SectionHeading>
        <div className="mt-16 grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={w.title} delay={i * 0.08} className="border-b border-border py-10 sm:pr-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
                <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                <h3 className="mt-6 text-[19px] font-bold leading-snug">{w.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{w.body}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}