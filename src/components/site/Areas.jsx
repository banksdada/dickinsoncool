import { MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { AREAS } from "@/lib/site-data";

export default function Areas() {
  return (
    <section id="areas" className="border-y border-border bg-secondary/60 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading index="08" eyebrow="Coverage" title="Areas we cover across" accent="Bolton & Greater Manchester"
          intro="Whether you’re based in Manchester city centre, Bury, or Wigan, you can count on us to provide affordable skip hire and waste management services. Here’s where we deliver to:" />
        <div className="mt-16 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((a, i) => (
            <Reveal key={a.name} delay={(i % 4) * 0.04} className="group bg-background p-6 transition-colors hover:bg-card">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <h3 className="text-[18px] font-bold">{a.name}</h3>
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{a.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}